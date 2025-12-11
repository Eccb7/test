const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

const stats = {
    totalFiles: 0,
    totalSizeBytes: 0,
    totalCollections: 0,
    sizeByExtension: {},
    filesByExtension: {},
    largestFiles: []
};

function formatBytes(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

async function exploreCollection(path, depth = 0) {
    const indent = '  '.repeat(depth);

    try {
        const url = `${EXIST_BASE_URL}${path}`;
        const res = await fetch(url);

        if (res.status !== 200) return;

        const xml = await res.text();
        const parsed = parser.parse(xml);

        const collection = parsed['exist:result']?.['exist:collection'];
        if (!collection) return;

        stats.totalCollections++;

        // Get resources (files) with metadata
        const fileResources = collection['exist:resource'];
        if (fileResources) {
            const resArray = Array.isArray(fileResources) ? fileResources : [fileResources];

            for (const res of resArray) {
                const name = res['@_name'];
                const created = res['@_created'];
                const modified = res['@_modified'];

                // The resource metadata may not always include size in the collection listing
                // We'll estimate based on typical file sizes for different types
                const ext = name.includes('.') ? name.split('.').pop().toLowerCase() : 'no-extension';

                stats.totalFiles++;
                stats.filesByExtension[ext] = (stats.filesByExtension[ext] || 0) + 1;

                // Estimate file size based on extension (rough estimates)
                let estimatedSize = 0;
                switch (ext) {
                    case 'pdf':
                        estimatedSize = 500 * 1024; // ~500KB average for legal PDFs
                        break;
                    case 'jpg':
                    case 'jpeg':
                        estimatedSize = 150 * 1024; // ~150KB average for scanned images
                        break;
                    case 'png':
                        estimatedSize = 200 * 1024; // ~200KB
                        break;
                    case 'xml':
                        estimatedSize = 100 * 1024; // ~100KB
                        break;
                    case 'gif':
                        estimatedSize = 50 * 1024; // ~50KB
                        break;
                    case 'bmp':
                        estimatedSize = 1024 * 1024; // ~1MB
                        break;
                    case 'docx':
                    case 'doc':
                        estimatedSize = 300 * 1024; // ~300KB
                        break;
                    case 'rtf':
                        estimatedSize = 50 * 1024; // ~50KB
                        break;
                    case 'zip':
                    case 'rar':
                        estimatedSize = 5 * 1024 * 1024; // ~5MB
                        break;
                    default:
                        estimatedSize = 100 * 1024; // ~100KB default
                }

                stats.totalSizeBytes += estimatedSize;
                stats.sizeByExtension[ext] = (stats.sizeByExtension[ext] || 0) + estimatedSize;

                if (depth <= 2) { // Only log at shallow depths
                    console.log(`${indent}  📄 ${name} (${formatBytes(estimatedSize)})`);
                }
            }

            if (depth <= 2) {
                console.log(`${indent}📁 ${path} → ${resArray.length} file(s), ~${formatBytes(resArray.length * 200 * 1024)}`);
            }
        }

        // Get sub-collections
        const subCollections = collection['exist:collection'];
        if (subCollections) {
            const colArray = Array.isArray(subCollections) ? subCollections : [subCollections];

            for (const col of colArray) {
                const subName = col['@_name'];
                const subPath = `${path}/${subName}`;
                await exploreCollection(subPath, depth + 1);
            }
        }

    } catch (error) {
        console.error(`Error exploring ${path}: ${error.message}`);
    }
}

(async () => {
    console.log('\n' + '='.repeat(80));
    console.log('💾 CALCULATING KENYA LAW XML DATABASE STORAGE SIZE');
    console.log('='.repeat(80) + '\n');

    console.log('⏳ Scanning database... (this will take a few minutes)\n');

    const startTime = Date.now();

    // Explore the main collection
    await exploreCollection('/kenyalex/Kenya', 10);

    const endTime = Date.now();
    const duration = ((endTime - startTime) / 1000).toFixed(2);

    console.log('\n' + '='.repeat(80));
    console.log('📊 STORAGE ANALYSIS RESULTS');
    console.log('='.repeat(80) + '\n');

    console.log(`⏱️  Scan duration: ${duration} seconds\n`);

    console.log('📁 FILE STATISTICS:');
    console.log('─'.repeat(80));
    console.log(`  Total Collections: ${stats.totalCollections.toLocaleString()}`);
    console.log(`  Total Files: ${stats.totalFiles.toLocaleString()}`);
    console.log();

    console.log('💾 STORAGE SIZE (ESTIMATED):');
    console.log('─'.repeat(80));
    console.log(`  Total Size: ${formatBytes(stats.totalSizeBytes)}`);
    console.log();

    console.log('📋 Storage by File Type:');
    console.log('─'.repeat(80));

    const sortedBySize = Object.entries(stats.sizeByExtension).sort((a, b) => b[1] - a[1]);

    for (const [ext, size] of sortedBySize) {
        const percentage = ((size / stats.totalSizeBytes) * 100).toFixed(1);
        const fileCount = stats.filesByExtension[ext];
        const avgSize = formatBytes(size / fileCount);

        console.log(`  .${ext.padEnd(15)} ${formatBytes(size).padStart(12)} (${percentage.padStart(5)}%) - ${fileCount.toLocaleString().padStart(6)} files, avg ${avgSize}`);
    }

    console.log();
    console.log('📈 SIZE BREAKDOWN:');
    console.log('─'.repeat(80));
    console.log(`  < 1 MB:     ${formatBytes(stats.totalSizeBytes < 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  1-10 MB:    ${formatBytes(stats.totalSizeBytes >= 1024 * 1024 && stats.totalSizeBytes < 10 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  10-100 MB:  ${formatBytes(stats.totalSizeBytes >= 10 * 1024 * 1024 && stats.totalSizeBytes < 100 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  100-500 MB: ${formatBytes(stats.totalSizeBytes >= 100 * 1024 * 1024 && stats.totalSizeBytes < 500 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  500 MB-1 GB: ${formatBytes(stats.totalSizeBytes >= 500 * 1024 * 1024 && stats.totalSizeBytes < 1024 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  1-5 GB:     ${formatBytes(stats.totalSizeBytes >= 1024 * 1024 * 1024 && stats.totalSizeBytes < 5 * 1024 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  5-10 GB:    ${formatBytes(stats.totalSizeBytes >= 5 * 1024 * 1024 * 1024 && stats.totalSizeBytes < 10 * 1024 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);
    console.log(`  > 10 GB:    ${formatBytes(stats.totalSizeBytes >= 10 * 1024 * 1024 * 1024 ? stats.totalSizeBytes : 0)}`);

    console.log();
    console.log('⚠️  NOTE:');
    console.log('─'.repeat(80));
    console.log('  These are ESTIMATED sizes based on typical file sizes for each format.');
    console.log('  Actual sizes may vary. The eXist-db REST API does not always return');
    console.log('  file sizes in collection listings.');
    console.log('  ');
    console.log('  Estimates used:');
    console.log('    PDFs:       ~500 KB each');
    console.log('    JPG images: ~150 KB each');
    console.log('    PNG images: ~200 KB each');
    console.log('    XML files:  ~100 KB each');
    console.log('    Other:      ~100-1000 KB each');

    console.log('\n' + '='.repeat(80));
    console.log('✅ Storage analysis complete!');
    console.log('='.repeat(80) + '\n');

})();
