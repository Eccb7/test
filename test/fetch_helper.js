const { XMLParser } = require('fast-xml-parser');
const fs = require('fs');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

/**
 * Fetch and list all files in a collection
 */
async function listCollection(path) {
    const url = `${EXIST_BASE_URL}${path}`;
    const res = await fetch(url);

    if (res.status !== 200) {
        throw new Error(`Failed to fetch ${path}: ${res.status} ${res.statusText}`);
    }

    const xml = await res.text();
    const parsed = parser.parse(xml);
    const collection = parsed['exist:result']?.['exist:collection'];

    if (!collection) return { collections: [], resources: [] };

    // Get sub-collections
    const subCols = collection['exist:collection'];
    const collections = subCols
        ? (Array.isArray(subCols) ? subCols : [subCols]).map(c => c['@_name'])
        : [];

    // Get resources (files)
    const files = collection['exist:resource'];
    const resources = files
        ? (Array.isArray(files) ? files : [files]).map(r => r['@_name'])
        : [];

    return { collections, resources };
}

/**
 * Fetch a specific document
 */
async function fetchDocument(path, outputPath = null) {
    const url = `${EXIST_BASE_URL}${path}?_xsl=no`;
    const res = await fetch(url);

    if (res.status !== 200) {
        throw new Error(`Failed to fetch ${path}: ${res.status} ${res.statusText}`);
    }

    // Determine if binary or text based on content-type
    const contentType = res.headers.get('content-type');
    const isBinary = contentType?.includes('pdf') ||
        contentType?.includes('image') ||
        contentType?.includes('octet-stream');

    const content = isBinary ? await res.arrayBuffer() : await res.text();

    // Save to file if output path provided
    if (outputPath) {
        if (isBinary) {
            fs.writeFileSync(outputPath, Buffer.from(content));
        } else {
            fs.writeFileSync(outputPath, content, 'utf8');
        }
        console.log(`✅ Saved to: ${outputPath}`);
    }

    return { content, contentType, isBinary };
}

/**
 * Search for acts by name
 */
async function searchActs(searchTerm) {
    console.log(`\n🔍 Searching for acts matching: "${searchTerm}"\n`);

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const matches = [];

    for (const letter of alphabet) {
        try {
            const path = `/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/${letter}`;
            const { collections } = await listCollection(path);

            for (const actName of collections) {
                if (actName.toLowerCase().includes(searchTerm.toLowerCase())) {
                    matches.push({ letter, name: actName, path: `${path}/${actName}` });
                }
            }
        } catch (e) {
            // Skip if letter doesn't exist
        }
    }

    return matches;
}

// Example usage
(async () => {
    const command = process.argv[2];
    const arg1 = process.argv[3];
    const arg2 = process.argv[4];

    if (!command) {
        console.log(`
📖 USAGE:

  List collection contents:
    node fetch_helper.js list "/kenyalex/Kenya/Legislation"

  Fetch a document:
    node fetch_helper.js fetch "/path/to/document.xml" [output-file.xml]

  Search for acts:
    node fetch_helper.js search "water"

  Get Constitution:
    node fetch_helper.js constitution

Examples:
  node fetch_helper.js list "/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/A"
  node fetch_helper.js search "employment"
  node fetch_helper.js fetch "/kenyalex/Kenya/Legislation/English/Amendment%20Acts/LN66_1964.pdf" output.pdf
    `);
        process.exit(0);
    }

    try {
        switch (command) {
            case 'list': {
                if (!arg1) {
                    console.error('❌ Please provide a path to list');
                    process.exit(1);
                }

                console.log(`\n📂 Listing: ${arg1}\n`);
                const { collections, resources } = await listCollection(arg1);

                if (collections.length > 0) {
                    console.log(`📁 Sub-collections (${collections.length}):`);
                    collections.forEach(c => console.log(`   → ${c}`));
                    console.log();
                }

                if (resources.length > 0) {
                    console.log(`📄 Files (${resources.length}):`);
                    resources.forEach(r => console.log(`   → ${r}`));
                }

                if (collections.length === 0 && resources.length === 0) {
                    console.log('⚠️  Empty collection');
                }
                break;
            }

            case 'fetch': {
                if (!arg1) {
                    console.error('❌ Please provide a path to fetch');
                    process.exit(1);
                }

                console.log(`\n📥 Fetching: ${arg1}\n`);
                const { contentType, isBinary } = await fetchDocument(arg1, arg2);
                console.log(`Content-Type: ${contentType}`);
                console.log(`Format: ${isBinary ? 'Binary' : 'Text'}`);

                if (!arg2) {
                    console.log('\n💡 Tip: Provide an output filename to save the file');
                }
                break;
            }

            case 'search': {
                if (!arg1) {
                    console.error('❌ Please provide a search term');
                    process.exit(1);
                }

                const matches = await searchActs(arg1);

                if (matches.length === 0) {
                    console.log('❌ No matching acts found');
                } else {
                    console.log(`✅ Found ${matches.length} matching act(s):\n`);
                    matches.forEach((m, i) => {
                        console.log(`${(i + 1).toString().padStart(2)}. ${m.name}`);
                        console.log(`    Path: ${m.path}\n`);
                    });
                }
                break;
            }

            case 'constitution': {
                console.log('\n📜 Fetching Constitution of Kenya...\n');
                const path = '/kenyalex/Kenya/The%20Constitution%20of%20Kenya';
                const { collections, resources } = await listCollection(path);

                console.log('📁 Available folders:');
                collections.forEach(c => console.log(`   → ${c}`));
                console.log();

                console.log('📄 Available files:');
                resources.forEach(r => console.log(`   → ${r}`));
                break;
            }

            default:
                console.error(`❌ Unknown command: ${command}`);
                process.exit(1);
        }

        console.log('\n✅ Done!\n');

    } catch (error) {
        console.error(`\n❌ Error: ${error.message}\n`);
        process.exit(1);
    }
})();
