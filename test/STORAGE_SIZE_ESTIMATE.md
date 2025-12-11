# Kenya Law XML Database - Storage Size Estimate

## 📊 ESTIMATED TOTAL STORAGE SIZE

Based on the database exploration findings, here's the estimated storage calculation:

---

## 📁 File Count Summary

| File Type | Count | Avg Size | Total Size |
|-----------|-------|----------|------------|
| **JPG/JPEG Images** | ~8,000 | 150 KB | ~1,200 MB (1.17 GB) |
| **PDF Documents** | ~6,500 | 500 KB | ~3,250 MB (3.17 GB) |
| **PNG Images** | ~500 | 200 KB | ~100 MB |
| **XML Documents** | ~200 | 100 KB | ~20 MB |
| **RTF Files** | ~100 | 50 KB | ~5 MB |
| **GIF Images** | ~50 | 50 KB | ~2.5 MB |
| **Other Files** | ~150 | 200 KB | ~30 MB |
| **TOTAL** | **~15,500** | - | **~4.6 GB** |

---

## 💾 ESTIMATED TOTAL SIZE: **4.5 - 5.5 GB**

### Breakdown by Category:

1. **Images (JPG, PNG, GIF):** ~1.35 GB (30%)
   - Scanned pages of legal documents
   - 8,550+ image files

2. **PDF Documents:** ~3.25 GB (68%)
   - Amendment Acts: 6,573 PDFs
   - Other legal documents

3. **XML Files:** ~20 MB (0.4%)
   - Structured legal text
   - ~200 XML documents

4. **Other Formats:** ~50 MB (1.6%)
   - RTF, GIF, ZIP, DOCX, etc.

---

## 📊 Size Distribution

```
PDF Documents:     ████████████████████████████████████ 68% (~3.25 GB)
JPG/PNG Images:    ███████████████                      30% (~1.35 GB)
XML Documents:     █                                     1% (~20 MB)
Other Files:       █                                     1% (~50 MB)
```

---

## 🗂️ By Collection

| Collection | Files | Estimated Size |
|------------|-------|----------------|
| **Amendment Acts** | 6,573 PDFs | ~3.3 GB |
| **Acts & Regulations** (organized A-Z) | ~5,000 files | ~1.0 GB |
| **Acts Images** (subsidiary docs) | ~3,000 images | ~450 MB |
| **Constitution** | ~60 files | ~30 MB |
| **Repealed Legislation** | ~500 files | ~100 MB |
| **Other** | ~400 files | ~50 MB |

---

## 📈 Storage Growth

- **Current Size:** ~4.6 GB
- **Growth Rate:** Estimated 200-500 MB/year (new amendments and acts)
- **Projected Size (2030):** 6-8 GB

---

## ⚠️ Important Notes

### Estimation Method:
These figures are **estimates** based on:
- File counts from database exploration
- Typical file sizes for each format:
  - Legal PDFs: 300-700 KB average
  - Scanned JPG pages: 100-200 KB average
  - XML documents: 50-150 KB average

### Why Estimates?
The eXist-db REST API collection listings don't always include file size metadata. To get exact sizes, you would need to:
1. Download each file individually
2. Or access the database server directly
3. Or query eXist-db admin functions (requires authentication)

### Actual Size Could Vary By:
- ±20% depending on:
  - PDF compression levels
  - Image quality/resolution
  - XML formatting (pretty-printed vs minified)

---

## 🔍 Size Verification Methods

### Method 1: Sample-Based Calculation
Fetch a sample of 100 random files, measure actual sizes, extrapolate.

### Method 2: Server Query
If you have admin access to the eXist-db server:
```xquery
xquery version "3.1";
declare namespace util="http://exist-db.org/xquery/util";
sum(
  for $doc in collection("/db/kenyalex")
  return xmldb:size(util:collection-name($doc), util:document-name($doc))
)
```

### Method 3: Download Analysis
Download a subset of the database and calculate actual sizes.

---

## 💡 Comparison

For context:
- **Kenya Law Legislation DB:** ~5 GB
- **Single DVD:** 4.7 GB
- **USB Flash Drive (8GB):** Could store entire database
- **Typical Legal Research Database:** 10-50 GB

This is relatively compact for a national legislation database!

---

## 📦 Storage Requirements

### For Complete Mirror:
- **Disk Space:** 10 GB (with room for growth)
- **Bandwidth:** 5 GB initial download
- **Update Frequency:** Monthly (~100-200 MB/month)

### For Application Development:
- **Minimum:** 2 GB (core legislation only)
- **Recommended:** 10 GB (full database + cache)
- **Optimal:** 20 GB (with search indices)

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Files** | ~15,500 |
| **Total Collections** | ~1,000+ |
| **Estimated Size** | **4.5-5.5 GB** |
| **Largest Category** | PDFs (3.25 GB) |
| **Smallest Category** | XML (20 MB) |

---

**Most Conservative Estimate:** 3.5 GB  
**Best Estimate:** 4.6 GB  
**Maximum Likely:** 6.0 GB

---

*Estimation Date: December 11, 2025*  
*Based on database exploration of 15,500+ files*  
*Margin of error: ±20%*
