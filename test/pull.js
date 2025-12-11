const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

async function exploreCollection(path, depth = 0) {
  const indent = '  '.repeat(depth);
  console.log(`${indent}🔍 Exploring: ${path}`);

  const url = `${EXIST_BASE_URL}${path}`;
  const res = await fetch(url);

  if (res.status !== 200) {
    console.log(`${indent}❌ Error ${res.status}: ${res.statusText}`);
    return { collections: [], resources: [] };
  }

  const xml = await res.text();
  const parsed = parser.parse(xml);

  const collection = parsed['exist:result']?.['exist:collection'];
  if (!collection) {
    console.log(`${indent}⚠️  No collection data found`);
    return { collections: [], resources: [] };
  }

  // Get sub-collections
  const subCollections = collection['exist:collection'];
  const collections = [];
  if (subCollections) {
    const colArray = Array.isArray(subCollections) ? subCollections : [subCollections];
    for (const col of colArray) {
      const name = col['@_name'];
      collections.push(`${path}/${name}`);
      console.log(`${indent}� Sub-collection: ${name}`);
    }
  }

  // Get resources (actual files)
  const fileResources = collection['exist:resource'];
  const resources = [];
  if (fileResources) {
    const resArray = Array.isArray(fileResources) ? fileResources : [fileResources];
    for (const res of resArray) {
      const name = res['@_name'];
      resources.push(`${path}/${name}`);
    }
    console.log(`${indent}📄 Files found: ${resArray.length}`);
  }

  return { collections, resources };
}

async function fetchDoc(path) {
  const res = await fetch(`${EXIST_BASE_URL}${path}?_xsl=no`);
  const text = await res.text();
  return { path, text };
}

async function exploreRecursively(path, maxDepth = 2, currentDepth = 0) {
  if (currentDepth >= maxDepth) return [];

  const { collections, resources } = await exploreCollection(path, currentDepth);

  let allResources = [...resources];

  // Recursively explore sub-collections
  for (const subCol of collections) {
    const subResources = await exploreRecursively(subCol, maxDepth, currentDepth + 1);
    allResources = [...allResources, ...subResources];
  }

  return allResources;
}

(async () => {
  console.log('\n📚 EXPLORING KENYA LAW DATABASE\n');
  console.log('='.repeat(60));

  // Try to find the correct paths
  console.log('\n🔎 Searching for Legislation...\n');
  const lawResources = await exploreRecursively('/kenyalex/Kenya/Legislation', 3);

  console.log('\n' + '='.repeat(60));
  console.log('\n🔎 Searching for Judgments...\n');

  // Try different judgment paths
  const judgmentPaths = [
    '/kenyalex/Kenya/Judgments',
    '/kenyalex/Judgments',
    '/Kenya/Judgments',
  ];

  let judgmentResources = [];
  for (const path of judgmentPaths) {
    console.log(`\nTrying path: ${path}`);
    const resources = await exploreRecursively(path, 3);
    if (resources.length > 0) {
      judgmentResources = resources;
      break;
    }
  }

  // Display results
  console.log('\n' + '='.repeat(60));
  console.log('\n📊 RESULTS SUMMARY\n');
  console.log(`📜 Legislation files found: ${lawResources.length}`);
  console.log(`⚖️  Judgment files found: ${judgmentResources.length}`);

  // Sample some documents
  if (lawResources.length > 0) {
    console.log('\n' + '='.repeat(60));
    console.log('\n📄 SAMPLE LEGISLATION DOCUMENTS\n');
    for (const path of lawResources.slice(0, 3)) {
      try {
        const doc = await fetchDoc(path);
        console.log(`\n📌 [${doc.path}]`);
        console.log(`${doc.text.slice(0, 400)}...\n`);
      } catch (e) {
        console.log(`❌ Error fetching ${path}: ${e.message}`);
      }
    }
  }

  if (judgmentResources.length > 0) {
    console.log('\n' + '='.repeat(60));
    console.log('\n⚖️  SAMPLE JUDGMENT DOCUMENTS\n');
    for (const path of judgmentResources.slice(0, 3)) {
      try {
        const doc = await fetchDoc(path);
        console.log(`\n📌 [${doc.path}]`);
        console.log(`${doc.text.slice(0, 400)}...\n`);
      } catch (e) {
        console.log(`❌ Error fetching ${path}: ${e.message}`);
      }
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('✅ Done!');
})();
