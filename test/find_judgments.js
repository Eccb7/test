const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

const stats = {
    totalJudgments: 0,
    judgmentsByType: {},
    judgmentsByFormat: {},
    samplePaths: []
};

async function exploreCollection(path, depth = 0) {
    const indent = '  '.repeat(depth);

    try {
        const url = `${EXIST_BASE_URL}${path}`;
        const res = await fetch(url);

        if (res.status !== 200) {
            return { collections: [], resources: [] };
        }

        const xml = await res.text();
        const parsed = parser.parse(xml);

        const collection = parsed['exist:result']?.['exist:collection'];
        if (!collection) {
            return { collections: [], resources: [] };
        }

        console.log(`${indent}📁 ${path}`);

        // Get sub-collections
        const subCollections = collection['exist:collection'];
        const collections = [];
        if (subCollections) {
            const colArray = Array.isArray(subCollections) ? subCollections : [subCollections];
            for (const col of colArray) {
                const name = col['@_name'];
                collections.push(`${path}/${name}`);
            }
        }

        // Get resources (files)
        const fileResources = collection['exist:resource'];
        const resources = [];
        if (fileResources) {
            const resArray = Array.isArray(fileResources) ? fileResources : [fileResources];

            for (const res of resArray) {
                const name = res['@_name'];
                const fullPath = `${path}/${name}`;
                resources.push(fullPath);

                // Track statistics
                stats.totalJudgments++;

                const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : 'no-extension';
                stats.judgmentsByFormat[ext] = (stats.judgmentsByFormat[ext] || 0) + 1;

                // Save sample paths
                if (stats.samplePaths.length < 10) {
                    stats.samplePaths.push(fullPath);
                }
            }

            console.log(`${indent}  📄 ${resArray.length} file(s)`);
        }

        return { collections, resources };
    } catch (error) {
        return { collections: [], resources: [] };
    }
}

async function exploreRecursively(path, maxDepth = 5, currentDepth = 0) {
    if (currentDepth >= maxDepth) {
        return 0;
    }

    const { collections, resources } = await exploreCollection(path, currentDepth);

    let count = resources.length;

    // Track by type based on path
    if (resources.length > 0) {
        const pathParts = path.toLowerCase();
        if (pathParts.includes('highcourt')) {
            stats.judgmentsByType['High Court'] = (stats.judgmentsByType['High Court'] || 0) + resources.length;
        } else if (pathParts.includes('supreme')) {
            stats.judgmentsByType['Supreme Court'] = (stats.judgmentsByType['Supreme Court'] || 0) + resources.length;
        } else if (pathParts.includes('appeal')) {
            stats.judgmentsByType['Court of Appeal'] = (stats.judgmentsByType['Court of Appeal'] || 0) + resources.length;
        } else if (pathParts.includes('magistrate')) {
            stats.judgmentsByType['Magistrate Court'] = (stats.judgmentsByType['Magistrate Court'] || 0) + resources.length;
        } else if (pathParts.includes('tribunal')) {
            stats.judgmentsByType['Tribunal'] = (stats.judgmentsByType['Tribunal'] || 0) + resources.length;
        } else if (pathParts.includes('employment')) {
            stats.judgmentsByType['Employment & Labour'] = (stats.judgmentsByType['Employment & Labour'] || 0) + resources.length;
        } else {
            stats.judgmentsByType['Other Courts'] = (stats.judgmentsByType['Other Courts'] || 0) + resources.length;
        }
    }

    // Recursively explore sub-collections
    for (const subCol of collections) {
        const subCount = await exploreRecursively(subCol, maxDepth, currentDepth + 1);
        count += subCount;
    }

    return count;
}

(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('⚖️  SEARCHING FOR COURT CASES, JUDGMENTS & RULINGS');
    console.log('='.repeat(80) + '\n');

    // Possible paths for judgments
    const searchPaths = [
        '/kenyalex/Kenya/Judgments',
        '/kenyalex/Judgments',
        '/kenyalex/Kenya/Cases',
        '/kenyalex/Cases',
        '/kenyalex/Kenya/Rulings',
        '/kenyalex/CourtCases',
        '/kenyalex/Kenya/HighCourt',
        '/kenyalex/Kenya/SupremeCourt',
        '/kenyalex/Kenya/CourtOfAppeal',
        '/Kenya/Judgments',
        '/Kenya/Cases'
    ];

    console.log('🔍 Checking possible judgment paths...\n');

    let foundPaths = [];

    for (const path of searchPaths) {
        try {
            const url = `${EXIST_BASE_URL}${path}`;
            const res = await fetch(url);

            if (res.status === 200) {
                console.log(`✅ Found: ${path}`);
                foundPaths.push(path);
            } else {
                console.log(`❌ Not found: ${path}`);
            }
        } catch (e) {
            console.log(`❌ Error checking: ${path}`);
        }
    }

    if (foundPaths.length === 0) {
        console.log('\n⚠️  No judgment paths found at expected locations.');
        console.log('🔍 Let me explore the root to find what collections exist...\n');

        // Explore root level
        const rootPaths = ['/kenyalex', '/Kenya', '/'];

        for (const root of rootPaths) {
            try {
                console.log(`\n📂 Exploring: ${root}`);
                const { collections } = await exploreCollection(root);

                if (collections.length > 0) {
                    console.log(`\n  Found ${collections.length} collection(s):`);
                    collections.forEach(c => {
                        const name = c.split('/').pop();
                        console.log(`    → ${name}`);
                    });

                    // Check each collection for judgment-related content
                    for (const col of collections) {
                        const name = col.toLowerCase();
                        if (name.includes('judg') || name.includes('case') ||
                            name.includes('court') || name.includes('ruling') ||
                            name.includes('decision')) {
                            console.log(`\n  🎯 Potentially relevant: ${col}`);
                            foundPaths.push(col);
                        }
                    }
                }
            } catch (e) {
                // Continue searching
            }
        }
    }

    // Explore found paths
    if (foundPaths.length > 0) {
        console.log('\n' + '='.repeat(80));
        console.log('📊 EXPLORING JUDGMENT COLLECTIONS');
        console.log('='.repeat(80) + '\n');

        for (const path of foundPaths) {
            console.log(`\n🔍 Exploring: ${path}\n`);
            await exploreRecursively(path, 5);
        }

        // Display statistics
        console.log('\n' + '='.repeat(80));
        console.log('📊 JUDGMENT STATISTICS');
        console.log('='.repeat(80) + '\n');

        console.log(`📄 Total judgment files found: ${stats.totalJudgments}\n`);

        if (Object.keys(stats.judgmentsByType).length > 0) {
            console.log('⚖️  Judgments by Court Type:');
            console.log('─'.repeat(80));
            for (const [type, count] of Object.entries(stats.judgmentsByType).sort((a, b) => b[1] - a[1])) {
                console.log(`  ${type.padEnd(30)} ${count.toString().padStart(8)} judgments`);
            }
            console.log();
        }

        if (Object.keys(stats.judgmentsByFormat).length > 0) {
            console.log('📋 Judgments by File Format:');
            console.log('─'.repeat(80));
            const sortedFormats = Object.entries(stats.judgmentsByFormat).sort((a, b) => b[1] - a[1]);
            for (const [format, count] of sortedFormats) {
                const percentage = ((count / stats.totalJudgments) * 100).toFixed(1);
                console.log(`  .${format.padEnd(20)} ${count.toString().padStart(8)} files (${percentage}%)`);
            }
            console.log();
        }

        if (stats.samplePaths.length > 0) {
            console.log('📌 Sample Judgment Paths:');
            console.log('─'.repeat(80));
            stats.samplePaths.slice(0, 5).forEach((path, i) => {
                console.log(`  ${i + 1}. ${path}`);
            });
            console.log();
        }

    } else {
        console.log('\n❌ No judgment collections found in the database.');
        console.log('💡 Judgments might be in a different database or unavailable via REST API.');
    }

    console.log('='.repeat(80));
    console.log('✅ Search complete!');
    console.log('='.repeat(80) + '\n');

})();
