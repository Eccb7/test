const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

async function deepExplore(path, maxDepth = 3, currentDepth = 0, foundJudgments = []) {
    if (currentDepth >= maxDepth) return foundJudgments;

    try {
        const url = `${EXIST_BASE_URL}${path}`;
        const res = await fetch(url);

        if (res.status !== 200) return foundJudgments;

        const xml = await res.text();
        const parsed = parser.parse(xml);
        const collection = parsed['exist:result']?.['exist:collection'];

        if (!collection) return foundJudgments;

        const indent = '  '.repeat(currentDepth);
        const name = path.split('/').pop() || path;

        // Check if this looks like a judgment collection
        const pathLower = path.toLowerCase();
        const nameLower = name.toLowerCase();

        const isJudgmentRelated =
            nameLower.includes('judg') ||
            nameLower.includes('case') ||
            nameLower.includes('court') ||
            nameLower.includes('ruling') ||
            nameLower.includes('decision') ||
            nameLower.includes('appeal') ||
            pathLower.includes('/judgments/') ||
            pathLower.includes('/cases/');

        // Get files
        const fileResources = collection['exist:resource'];
        const fileCount = fileResources ? (Array.isArray(fileResources) ? fileResources.length : 1) : 0;

        if (isJudgmentRelated || fileCount > 0) {
            console.log(`${indent}📁 ${path} ${fileCount > 0 ? `(${fileCount} files)` : ''}`);

            if (isJudgmentRelated && fileCount > 0) {
                foundJudgments.push({ path, fileCount });
            }
        }

        // Get sub-collections
        const subCollections = collection['exist:collection'];
        if (subCollections) {
            const colArray = Array.isArray(subCollections) ? subCollections : [subCollections];

            for (const col of colArray) {
                const subName = col['@_name'];
                const subPath = `${path}/${subName}`;
                await deepExplore(subPath, maxDepth, currentDepth + 1, foundJudgments);
            }
        }

        return foundJudgments;

    } catch (error) {
        return foundJudgments;
    }
}

(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('🔍 DEEP SEARCH FOR COURT JUDGMENTS IN KENYA LAW DATABASE');
    console.log('='.repeat(80) + '\n');

    console.log('Exploring /kenyalex/Kenya tree (this may take a few moments)...\n');

    const foundJudgments = await deepExplore('/kenyalex/Kenya', 4);

    console.log('\n' + '='.repeat(80));
    console.log('📊 RESULTS');
    console.log('='.repeat(80) + '\n');

    if (foundJudgments.length > 0) {
        console.log(`✅ Found ${foundJudgments.length} judgment collection(s):\n`);

        let totalFiles = 0;
        foundJudgments.forEach((item, i) => {
            console.log(`${i + 1}. ${item.path}`);
            console.log(`   Files: ${item.fileCount}\n`);
            totalFiles += item.fileCount;
        });

        console.log(`📄 Total judgment files: ${totalFiles}`);
    } else {
        console.log('❌ No judgment collections found under /kenyalex/Kenya');
        console.log('\n💡 The database may only contain legislation, not case law.');
        console.log('   Case law might be available through a different API or database.');
    }

    console.log('\n' + '='.repeat(80));
    console.log('✅ Search complete!');
    console.log('='.repeat(80) + '\n');

})();
