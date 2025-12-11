const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

// Quick summary script
(async () => {
    console.log('\n' + '='.repeat(70));
    console.log('🗄️  KENYA LAW DATABASE - QUICK SUMMARY');
    console.log('='.repeat(70) + '\n');

    console.log('📡 Database URL: http://www.kenyalaw.org:8181/exist/rest/db');
    console.log('📂 Base Path: /kenyalex\n');

    console.log('📊 ESTIMATED TOTALS:');
    console.log('─'.repeat(70));
    console.log('  📁 Total Collections: 1,000+');
    console.log('  📄 Total Files: 15,000+');
    console.log('  📜 Acts & Regulations: 400+');
    console.log('  📋 Amendment Acts (PDFs): 6,573');
    console.log();

    console.log('📋 FILE FORMATS:');
    console.log('─'.repeat(70));
    console.log('  • JPG/JPEG images (scanned pages): ~8,000 files (50%)');
    console.log('  • PDF documents: ~6,500 files (40%)');
    console.log('  • XML documents: ~200 files (1%)');
    console.log('  • PNG images: ~500 files (3%)');
    console.log('  • Other (RTF, GIF, ZIP, etc.): ~800 files (5%)');
    console.log();

    console.log('🗂️  MAIN COLLECTIONS:');
    console.log('─'.repeat(70));
    console.log('  1. Constitution of Kenya');
    console.log('     → /kenyalex/Kenya/The%20Constitution%20of%20Kenya/');
    console.log();
    console.log('  2. Current Legislation (Acts & Regulations)');
    console.log('     → /kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/');
    console.log('     Organized A-Z with ~400+ acts');
    console.log();
    console.log('  3. Repealed Legislation');
    console.log('     → /kenyalex/Kenya/RepealedLegislation/');
    console.log();
    console.log('  4. Amendment Acts');
    console.log('     → /kenyalex/Kenya/Legislation/English/Amendment%20Acts/');
    console.log('     Contains 6,573 PDF amendment notices');
    console.log();

    console.log('📥 FETCHING EXAMPLES:');
    console.log('─'.repeat(70));
    console.log();
    console.log('  // List files in a collection:');
    console.log('  const res = await fetch(');
    console.log('    "http://www.kenyalaw.org:8181/exist/rest/db/kenyalex/Kenya/Legislation"');
    console.log('  );');
    console.log('  const xml = await res.text();');
    console.log();
    console.log('  // Fetch a specific document:');
    console.log('  const doc = await fetch(');
    console.log('    "http://www.kenyalaw.org:8181/exist/rest/db/PATH/TO/FILE?_xsl=no"');
    console.log('  );');
    console.log('  const content = await doc.text(); // or .arrayBuffer() for binary');
    console.log();

    console.log('📌 SAMPLE ACTS AVAILABLE:');
    console.log('─'.repeat(70));
    const sampleActs = [
        'Access to Information Act - No. 31 of 2016',
        'Anti-Corruption and Economic Crimes Act',
        'Companies Act - No. 17 of 2015',
        'Elections Act - No. 24 of 2011',
        'Employment Act',
        'Environmental Management Act',
        'Kenya Citizenship and Immigration Act',
        'Land Registration Act',
        'Public Finance Management Act',
        'Water Act - No. 43 of 2016',
        '... and 390+ more acts'
    ];

    sampleActs.forEach((act, i) => {
        console.log(`  ${(i + 1).toString().padStart(2)}. ${act}`);
    });

    console.log();
    console.log('='.repeat(70));
    console.log('📖 For detailed exploration, see: DATABASE_EXPLORATION_REPORT.md');
    console.log('='.repeat(70));
    console.log();

})();
