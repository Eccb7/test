const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

// Statistics tracking
const stats = {
    totalCollections: 0,
    totalResources: 0,
    filesByExtension: {},
    allCollections: [],
    sampleFiles: {}
};

async function exploreCollection(path, depth = 0) {
    const indent = '  '.repeat(depth);

    const url = `${EXIST_BASE_URL}${path}`;
    const res = await fetch(url);

    if (res.status !== 200) {
        console.log(`${indent}❌ ${path} - Error ${res.status}`);
        return { collections: [], resources: [] };
    }

    const xml = await res.text();
    const parsed = parser.parse(xml);

    const collection = parsed['exist:result']?.['exist:collection'];
    if (!collection) {
        return { collections: [], resources: [] };
    }

    stats.totalCollections++;
    stats.allCollections.push(path);

    // Get sub-collections
    const subCollections = collection['exist:collection'];
    const collections = [];
    if (subCollections) {
        const colArray = Array.isArray(subCollections) ? subCollections : [subCollections];
        for (const col of colArray) {
            const name = col['@_name'];
            collections.push(`${path}/${name}`);
        }
        console.log(`${indent}📁 ${path} → ${colArray.length} sub-collection(s)`);
    }

    // Get resources (actual files)
    const fileResources = collection['exist:resource'];
    const resources = [];
    if (fileResources) {
        const resArray = Array.isArray(fileResources) ? fileResources : [fileResources];

        for (const res of resArray) {
            const name = res['@_name'];
            const fullPath = `${path}/${name}`;
            resources.push(fullPath);

            // Track file types
            const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : 'no-extension';
            stats.filesByExtension[ext] = (stats.filesByExtension[ext] || 0) + 1;
            stats.totalResources++;

            // Save sample files for each extension
            if (!stats.sampleFiles[ext]) {
                stats.sampleFiles[ext] = [];
            }
            if (stats.sampleFiles[ext].length < 3) {
                stats.sampleFiles[ext].push(fullPath);
            }
        }

        console.log(`${indent}📄 ${path} → ${resArray.length} file(s)`);
    }

    return { collections, resources };
}

async function exploreRecursively(path, maxDepth = 10, currentDepth = 0) {
    if (currentDepth >= maxDepth) {
        console.log(`${'  '.repeat(currentDepth)}⚠️  Max depth reached at ${path}`);
        return [];
    }

    const { collections, resources } = await exploreCollection(path, currentDepth);

    let allResources = [...resources];

    // Recursively explore sub-collections
    for (const subCol of collections) {
        const subResources = await exploreRecursively(subCol, maxDepth, currentDepth + 1);
        allResources = [...allResources, ...subResources];
    }

    return allResources;
}

async function fetchSample(path) {
    try {
        const res = await fetch(`${EXIST_BASE_URL}${path}?_xsl=no`);
        const contentType = res.headers.get('content-type');
        const text = await res.text();
        return { path, contentType, preview: text.slice(0, 500) };
    } catch (e) {
        return { path, error: e.message };
    }
}

(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('🗄️  COMPLETE KENYA LAW DATABASE EXPLORATION');
    console.log('='.repeat(80) + '\n');

    // First, let's see what's at the root
    console.log('📍 Starting from root: /kenyalex\n');

    const startTime = Date.now();

    // Explore the entire database
    await exploreRecursively('/kenyalex', 10);

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    // Display comprehensive statistics
    console.log('\n' + '='.repeat(80));
    console.log('📊 DATABASE STATISTICS');
    console.log('='.repeat(80) + '\n');

    console.log(`⏱️  Exploration time: ${duration} seconds`);
    console.log(`📁 Total collections: ${stats.totalCollections}`);
    console.log(`📄 Total files: ${stats.totalResources}\n`);

    console.log('📋 Files by type:');
    console.log('-'.repeat(80));
    const sortedExtensions = Object.entries(stats.filesByExtension)
        .sort((a, b) => b[1] - a[1]);

    for (const [ext, count] of sortedExtensions) {
        const percentage = ((count / stats.totalResources) * 100).toFixed(1);
        console.log(`  .${ext.padEnd(20)} ${count.toString().padStart(6)} files (${percentage}%)`);
    }

    // Show full collection hierarchy
    console.log('\n' + '='.repeat(80));
    console.log('🗂️  COMPLETE COLLECTION HIERARCHY');
    console.log('='.repeat(80) + '\n');

    const sortedCollections = stats.allCollections.sort();
    for (const col of sortedCollections) {
        const depth = (col.match(/\//g) || []).length - 1;
        const indent = '  '.repeat(depth);
        const name = col.split('/').pop();
        console.log(`${indent}└─ ${name || '(root)'}`);
    }

    // Show sample files for each type
    console.log('\n' + '='.repeat(80));
    console.log('📄 SAMPLE FILES BY TYPE');
    console.log('='.repeat(80) + '\n');

    for (const [ext, files] of Object.entries(stats.sampleFiles)) {
        console.log(`\n📌 .${ext} files (showing ${files.length} samples):`);
        for (const file of files) {
            console.log(`   → ${file}`);
        }
    }

    // Fetch and display sample content
    console.log('\n' + '='.repeat(80));
    console.log('🔍 SAMPLE FILE CONTENT & FORMAT ANALYSIS');
    console.log('='.repeat(80) + '\n');

    for (const [ext, files] of Object.entries(stats.sampleFiles)) {
        if (files.length > 0) {
            console.log(`\n${'─'.repeat(80)}`);
            console.log(`📄 Sample .${ext} file: ${files[0]}`);
            console.log('─'.repeat(80));

            const sample = await fetchSample(files[0]);

            if (sample.error) {
                console.log(`❌ Error: ${sample.error}`);
            } else {
                console.log(`Content-Type: ${sample.contentType}`);
                console.log(`\nPreview (first 500 characters):`);
                console.log(sample.preview);

                // Determine format
                if (sample.preview.startsWith('<?xml') || sample.preview.includes('<')) {
                    console.log('\n✓ Format: XML');
                } else if (sample.preview.startsWith('%PDF')) {
                    console.log('\n✓ Format: PDF (Binary)');
                } else if (sample.preview.startsWith('{') || sample.preview.startsWith('[')) {
                    console.log('\n✓ Format: JSON');
                } else {
                    console.log('\n✓ Format: Text/Other');
                }
            }
        }
    }

    // HOW TO FETCH guide
    console.log('\n' + '='.repeat(80));
    console.log('📖 HOW TO FETCH DATA');
    console.log('='.repeat(80) + '\n');

    console.log('🔹 Fetch a specific file:');
    console.log('   const response = await fetch(');
    console.log('     `http://www.kenyalaw.org:8181/exist/rest/db/YOUR_FILE_PATH?_xsl=no`');
    console.log('   );');
    console.log('   const content = await response.text(); // or .arrayBuffer() for binary\n');

    console.log('🔹 List files in a collection:');
    console.log('   const response = await fetch(');
    console.log('     `http://www.kenyalaw.org:8181/exist/rest/db/YOUR_COLLECTION_PATH`');
    console.log('   );');
    console.log('   const xml = await response.text();');
    console.log('   // Parse XML to get list of files\n');

    console.log('🔹 File formats found:');
    for (const ext of sortedExtensions.map(e => e[0])) {
        console.log(`   • .${ext}`);
    }

    console.log('\n' + '='.repeat(80));
    console.log('✅ EXPLORATION COMPLETE');
    console.log('='.repeat(80) + '\n');

})();
