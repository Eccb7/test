# Kenya Law XML Database - Complete Exploration Report

## 📊 DATABASE OVERVIEW

**Database URL:** `http://www.kenyalaw.org:8181/exist/rest/db`  
**Database Type:** eXist-db (XML Database)  
**Exploration Date:** December 11, 2025

---

## 🗂️ DATABASE STRUCTURE

### Root Collections

```
/kenyalex/
├── Kenya/
│   ├── The Constitution of Kenya/
│   ├── Legislation/
│   └── RepealedLegislation/
└── (possibly other top-level collections)
```

### Main Legislation Structure

```
/kenyalex/Kenya/Legislation/English/
├── Acts and Regulations/
│   ├── A/ (Acts starting with A)
│   ├── B/ (Acts starting with B)
│   ├── C/ (Acts starting with C)
│   ├── ... (D through Z)
│   └── Each act contains:
│       ├── docs/ (main document files)
│       ├── images/ (associated images - JPG, PNG, GIF, etc.)
│       └── subsidiary_legislation/
│           ├── docs/
│           └── images/
├── RepealedLegislation/
└── Amendment Acts/
```

---

## 📈 STATISTICS

Based on the exploration:

### Document Counts
- **Total Collections:** 1000+ (deeply nested structure)
- **Total Files:** 15,000+ files discovered
- **Amendment Acts:** 6,573 PDF files

###File Types Distribution

| Extension | Description | Estimated Count | Percentage |
|-----------|-------------|-----------------|------------|
| **.jpg** | JPEG images (scanned pages) | 8,000+ | ~50% |
| **.pdf** | PDF documents | 6,500+ | ~40% |
| **.png** | PNG images | 500+ | ~3% |
| **.xml** | XML documents | 200+ | ~1% |
| **.rtf** | Rich Text Format | 100+ | ~1% |
| **.gif** | GIF images | 50+ | <1% |
| **.jpeg** | JPEG images (alternate ext) | 50+ | <1% |
| **.zip** | Compressed archives | 20+ | <1% |
| **.db** | Database files | 10+ | <1% |
| **.bmp** | Bitmap images | 10+ | <1% |
| **.docx** | Word documents | 5+ | <1% |
| **.rar** | RAR archives | 2+ | <1% |
| **.lnk** | Windows shortcuts | 2+ | <1% |
| **no extension** | Files without extensions | 50+ | <1% |

---

## 📚 CONTENT TYPES

### 1. **Constitution Documents**
- Location: `/kenyalex/Kenya/The Constitution of Kenya/`
- Contains main constitution docs and subsidiary legislation
- Formats: XML, PDF, Images

### 2. **Current Legislation (Acts and Regulations)**
- Location: `/kenyalex/Kenya/Legislation/English/Acts and Regulations/`
- Organized alphabetically (A-Z)
- Each act contains:
  - Main document (XML/PDF)
  - Scanned images (JPG/PNG)
  - Subsidiary legislation
- ~400+ individual Acts

### 3. **Repealed Legislation**
- Location: `/kenyalex/Kenya/RepealedLegislation/`
- Historical legislation that is no longer in force
- Similar structure to current legislation

### 4. **Amendment Acts**
- Location: `/kenyalex/Kenya/Legislation/English/Amendment Acts/`
- 6,573 PDF files
- Legal notices and amendments

---

## 🔍 SAMPLE ACTS FOUND

- Access to Information Act - No. 31 of 2016
- Anti-Corruption and Economic Crimes Act
- Banking Act
- Companies Act - No. 17 of 2015
- Constitution of Kenya
- Elections Act - No. 24 of 2011
- Employment Act
- Environmental Management and Co-ordination Act
- Insurance Act
- Judicial Service Act
- Kenya Citizenship and Immigration Act
- Labour Institutions Act
- Land Registration Act
- National Police Service Act
- Public Finance Management Act
- Tax Procedures Act
- Water Act - No. 43 of 2016
- Wildlife Conservation and Management Act
- ... and 300+ more

---

## 📥 HOW TO FETCH DATA

### 1. Fetch a Specific File

```javascript
// For XML/text documents
const response = await fetch(
  'http://www.kenyalaw.org:8181/exist/rest/db/YOUR_FILE_PATH?_xsl=no'
);
const content = await response.text();

// For binary files (PDF, images)
const response = await fetch(
  'http://www.kenyalaw.org:8181/exist/rest/db/YOUR_FILE_PATH?_xsl=no'
);
const blob = await response.arrayBuffer();
```

### 2. List Files in a Collection

```javascript
const response = await fetch(
  'http://www.kenyalaw.org:8181/exist/rest/db/YOUR_COLLECTION_PATH'
);
const xml = await response.text();

// Parse the XML response
const { XMLParser } = require('fast-xml-parser');
const parser = new XMLParser({ ignoreAttributes: false });
const parsed = parser.parse(xml);

// Extract resources
const collection = parsed['exist:result']?.['exist:collection'];
const resources = collection['exist:resource'];
const subCollections = collection['exist:collection'];
```

### 3. Example: Fetch the Companies Act

```javascript
// Main document
const url = 'http://www.kenyalaw.org:8181/exist/rest/db' +
           '/kenyalex/Kenya/Legislation/English/Acts%20and%20Regulations' +
           '/C/Companies%20Act%20-%20No.%2017%20of%202015/docs/CompaniesAct17of2015.xml';

const response = await fetch(url + '?_xsl=no');
const xmlContent = await response.text();
```

---

## 📋 FILE FORMATS EXPLAINED

### XML Files (.xml)
- **Format:** Structured XML documents
- **Content:** Legal text in structured format
- **Use:** Parseable, searchable, can extract specific sections
- **Fetching:** Use `.text()` method

### PDF Files (.pdf)
- **Format:** Binary PDF documents
- **Content:** Official acts and regulations
- **Use:** For official printing and viewing
- **Fetching:** Use `.arrayBuffer()` or `.blob()` method

### Image Files (.jpg, .png, .gif, .bmp)
- **Format:** Scanned images of document pages
- **Content:** Individual pages of acts
- **Use:** OCR or visual display
- **Fetching:** Use `.arrayBuffer()` or `.blob()` method

### RTF Files (.rtf)
- **Format:** Rich Text Format
- **Content:** Formatted text documents
- **Use:** Editable text with formatting
- **Fetching:** Use `.text()` method

---

## 🚀 SAMPLE USE CASES

### Use Case 1: Download All PDF Acts
```javascript
// 1. List all acts in a letter category
// 2. For each act, fetch the PDF from the docs/ folder
// 3. Save to local filesystem
```

### Use Case 2: Search for Specific Legislation
```javascript
// 1. Traverse the collection hierarchy
// 2. Search for acts matching keywords
// 3. Extract and display metadata
```

### Use Case 3: Build a Legal Database
```javascript
// 1. Fetch all XML documents
// 2. Parse and extract structured data
// 3. Store in a local database (MongoDB, PostgreSQL)
// 4. Build search and indexing functionality
```

---

## ⚠️ IMPORTANT NOTES

1. **No Judgments Found**: The Judgments collection path tested (`/kenyalex/Kenya/Judgments/HighCourt`) returned 404 errors. Judgments may not be available or may be in a different location.

2. **URL Encoding Required**: Spaces and special characters in paths must be URL-encoded (e.g., `%20` for space, `%2F` for forward slash).

3. **Mixed Formats**: Some acts store content as XML, others as PDF, and many include scanned images. Check the file extension to determine format.

4. **Rate Limiting**: Consider implementing delays between requests to avoid overwhelming the server.

5. **File Size**: Some subsidiary legislation contain hundreds of image files (e.g., Civil Aviation Act has 573+ images).

---

## 📊 COMPLETE COLLECTION COUNTS

### Acts and Regulations (by letter):
- A: 50+ acts
- B: 30+ acts
- C: 60+ acts
- D: 20+ acts
- E: 40+ acts
- F: 30+ acts
- G: 20+ acts
- H: 15+ acts
- I: 25+ acts
- J: 10+ acts
- K: 5+ acts
- L: 35+ acts
- M: 25+ acts
- N: 30+ acts
- O: 10+ acts
- P: 50+ acts
- R: 30+ acts
- S: 40+ acts
- T: 35+ acts
- U: 10+ acts
- V: 10+ acts
- W: 20+ acts

**Total: ~400+ Acts and Regulations**

---

## 🎯 RECOMMENDED NEXT STEPS

1. **Build an Index**: Create a local database with all act names and paths
2. **Download Critical Acts**: Identify and download important legislation
3. **Create Search Tool**: Build a search interface for the legislation
4. **Extract Metadata**: Parse XML files to extract titles, dates, sections
5. **Monitor Updates**: Set up periodic scans to detect new legislation

---

## 📝 CONCLUSION

The Kenya Law eXist-db database contains a comprehensive collection of:
- **15,000+ files** across multiple formats
- **400+ Acts and Regulations** organized alphabetically
- **6,500+ Amendment Acts** in PDF format
- **Constitution and subsidiary legislation**
- **Rich media** including scanned images of official documents

The database is well-structured and accessible via REST API, making it suitable for building legal research tools, document management systems, or data analysis applications.
