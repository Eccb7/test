# Kenya Law XML Database Tools

A collection of Node.js tools for exploring and fetching data from the Kenya Law eXist-db XML database.

## 📚 Quick Overview

The Kenya Law database contains **15,000+ legal documents** including:
- **400+ Acts and Regulations** (current legislation)
- **6,573 Amendment Acts** (PDF notices)
- **Constitution of Kenya** and subsidiary legislation
- **Repealed legislation** (historical acts)

## 🚀 Quick Start

### 1. View Database Summary
```bash
node database_summary.js
```
Shows quick statistics and overview of the database.

### 2. Search for Acts
```bash
node fetch_helper.js search "employment"
node fetch_helper.js search "water"
node fetch_helper.js search "land"
```

### 3. List Collection Contents
```bash
# List all acts starting with 'C'
node fetch_helper.js list "/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/C"

# View Constitution files
node fetch_helper.js constitution
```

### 4. Fetch a Specific Document
```bash
# Fetch and save a PDF
node fetch_helper.js fetch "/kenyalex/Kenya/Legislation/English/Amendment%20Acts/LN66_1964.pdf" output.pdf

# Fetch an XML document
node fetch_helper.js fetch "/path/to/document.xml" output.xml
```

## 📁 Files in This Project

### Scripts
- **`pull.js`** - Original script (fixed to use native fetch)
- **`explore_database.js`** - Full database exploration (takes ~5 minutes)
- **`database_summary.js`** - Quick statistics display
- **`fetch_helper.js`** - Command-line utility for fetching data

### Documentation
- **`DATABASE_EXPLORATION_REPORT.md`** - Comprehensive exploration report with:
  - Complete database structure
  - File format breakdown
  - Sample acts list
  - Usage examples and best practices
  - ~15,000+ files catalogued

## 📊 Database Statistics

| Metric | Count |
|--------|-------|
| Total Collections | 1,000+ |
| Total Files | 15,000+ |
| Acts & Regulations | 400+ |
| Amendment Acts (PDF) | 6,573 |
| Image Files (JPG/PNG) | 8,000+ |
| PDF Documents | 6,500+ |
| XML Documents | 200+ |

## 🗂️ Database Structure

```
/kenyalex/Kenya/
├── The Constitution of Kenya/
│   ├── docs/
│   ├── images/
│   └── subsidiary_legislation/
├── Legislation/English/
│   ├── Acts and Regulations/
│   │   ├── A/ through Z/ (organized alphabetically)
│   │   │   └── [Act Name]/
│   │   │       ├── docs/ (XML, PDF documents)
│   │   │       ├── images/ (scanned pages)
│   │   │       └── subsidiary_legislation/
│   ├── RepealedLegislation/
│   └── Amendment Acts/ (6,573 PDFs)
└── RepealedLegislation/
```

## 📥 Fetching Data - Code Examples

### List Files in a Collection
```javascript
const { XMLParser } = require('fast-xml-parser');

const EXIST_BASE_URL = 'http://www.kenyalaw.org:8181/exist/rest/db';
const parser = new XMLParser({ ignoreAttributes: false });

async function listFiles(path) {
  const res = await fetch(`${EXIST_BASE_URL}${path}`);
  const xml = await res.text();
  const parsed = parser.parse(xml);
  
  const collection = parsed['exist:result']?.['exist:collection'];
  const resources = collection?.['exist:resource'];
  const subCollections = collection?.['exist:collection'];
  
  return { resources, subCollections };
}

// Example
const result = await listFiles('/kenyalex/Kenya/Legislation');
```

### Fetch a Specific Document
```javascript
async function fetchDocument(path) {
  const url = `${EXIST_BASE_URL}${path}?_xsl=no`;
  const res = await fetch(url);
  
  // For text/XML files
  const text = await res.text();
  
  // For binary files (PDF, images)
  const buffer = await res.arrayBuffer();
  
  return { text, buffer };
}

// Example - Fetch XML
const xml = await fetchDocument('/path/to/act.xml');

// Example - Fetch PDF
const pdf = await fetchDocument('/path/to/amendment.pdf');
```

## 🎯 Common Use Cases

### 1. Download All Acts in a Category
```bash
# First, list all acts in category 'E'
node fetch_helper.js list "/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/E"

# Then fetch each one individually
```

### 2. Search and Retrieve
```bash
# Find acts related to "employment"
node fetch_helper.js search "employment"

# Then list the specific act's contents
node fetch_helper.js list "/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations/E/Employment%20Act..."
```

### 3. Build Your Own Database
Use `explore_database.js` to recursively scan all documents, then:
- Extract metadata (title, date, number)
- Parse XML content
- Store in your own database (MongoDB, PostgreSQL, etc.)
- Build search and indexing

## 📋 File Formats

| Extension | Description | Count | Fetch Method |
|-----------|-------------|-------|--------------|
| `.jpg`, `.png`, `.gif` | Scanned page images | 8,000+ | `.arrayBuffer()` |
| `.pdf` | PDF documents | 6,500+ | `.arrayBuffer()` |
| `.xml` | XML structured data | 200+ | `.text()` |
| `.rtf` | Rich text format | 100+ | `.text()` |
| `.zip`, `.rar` | Archives | 20+ | `.arrayBuffer()` |

## ⚠️ Important Notes

1. **URL Encoding**: Paths with spaces must be URL-encoded
   - `"Acts and Regulations"` → `"Acts%20and%20Regulations"`

2. **No Judgments Available**: The judgments section returns 404 errors

3. **Rate Limiting**: Add delays between requests to avoid overwhelming the server

4. **Mixed Formats**: Check file extensions to determine if binary or text

5. **Large Collections**: Some acts have 500+ image files

## 🔧 Dependencies

```json
{
  "dependencies": {
    "fast-xml-parser": "^5.3.2",
    "node-fetch": "^3.3.2"
  }
}
```

Note: Node.js v18+ includes native `fetch()`, so `node-fetch` dependency is optional.

## 📖 Documentation

For detailed information, see:
- **`DATABASE_EXPLORATION_REPORT.md`** - Complete database documentation

## 🤝 Contributing

To extend these tools:
1. Add new commands to `fetch_helper.js`
2. Modify `explore_database.js` for different analysis
3. Create specialized fetching scripts for specific use cases

## 📝 License

These tools are for educational and research purposes. Please respect the Kenya Law database terms of service.

## 🙋 Support

For issues or questions:
1. Check `DATABASE_EXPLORATION_REPORT.md` for detailed info
2. Run `node fetch_helper.js` for usage help
3. Review the sample code in this README

---

**Database URL:** http://www.kenyalaw.org:8181/exist/rest/db  
**Last Updated:** December 11, 2025
