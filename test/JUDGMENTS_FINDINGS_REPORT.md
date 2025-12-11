# Kenya Law - Court Cases, Judgments & Rulings - FINDINGS REPORT

## 🔍 SEARCH RESULTS

After thorough exploration of the Kenya Law XML database at `http://www.kenyalaw.org:8181/exist/rest/db`, I can confirm:

### ❌ **Judgments NOT Found in XML Database**

The eXist-db XML database at `http://www.kenyalaw.org:8181/exist/rest/db/kenyalex` contains:
- ✅ Legislation (Acts and Regulations)
- ✅ Constitution of Kenya
- ✅ Amendment Acts
- ❌ **NO court cases, judgments, or rulings**

### Paths Checked (All returned 404 or empty):
- `/kenyalex/Kenya/Judgments`
- `/kenyalex/Kenya/Judgments/HighCourt`
- `/kenyalex/Kenya/Cases`
- `/kenyalex/Kenya/SupremeCourt`
- `/kenyalex/Kenya/CourtOfAppeal`
- `/kenyalex/Judgments`
- And 10+ other variations

---

## ✅ **Judgments FOUND - Different System**

### **Kenya Law Case Law Database**
**URL:** https://new.kenyalaw.org/judgments/

### 📊 **TOTAL COUNT: ~300,000 Cases**

According to the official Kenya Law website:
> "The National Council for Law Reporting (Kenya Law) is the official law reporter for all Kenyan judicial decisions, providing access to Africa's most authoritative and comprehensive case law database. **With approximately 300,000 Kenyan cases from 1930 to the present**, and updated daily, Kenya Law ensures you have access to the most recent jurisprudence."

---

## 📋 **Cases Breakdown by Court Type**

### **Superior Courts**
1. **Supreme Court** - https://new.kenyalaw.org/judgments/KESC/
2. **Court of Appeal** - https://new.kenyalaw.org/judgments/KECA/
3. **High Court** - https://new.kenyalaw.org/judgments/KEHC/
   - Multiple stations (47+ locations including Nairobi, Mombasa, Eldoret, etc.)
4. **Employment and Labour Relations Court** - https://new.kenyalaw.org/judgments/KEELRC/
5. **Environment and Land Court** - https://new.kenyalaw.org/judgments/KEELC/
6. **Industrial Court** - https://new.kenyalaw.org/judgments/KEIC/

### **Subordinate Courts**
7. **Magistrate's Court** - https://new.kenyalaw.org/judgments/KEMC/
8. **Kadhis Courts** - https://new.kenyalaw.org/judgments/KEKC/

### **Small Claims Court**
9. **Small Claims Court** - https://new.kenyalaw.org/judgments/SCC/

### **Tribunals**
10. **Civil and Human Rights Tribunals**
11. **Commercial Tribunals**
12. **Environment and Land Tribunals**
13. **Intellectual Property Tribunals**

### **Regional and International Courts**
14. **African Court on Human and Peoples' Rights**
15. **Continental Court**
16. **East African Court of Justice**
17. And more...

---

## 🗄️ **Database Systems Summary**

Kenya Law operates **TWO SEPARATE DATABASE SYSTEMS**:

| Database | Content | URL | Format |
|----------|---------|-----|--------|
| **eXist-db (XML Database)** | Legislation, Acts, Constitution | http://www.kenyalaw.org:8181/exist/rest/db/kenyalex | XML / REST API |
| **Case Law Database** | Court judgments, rulings, cases | https://new.kenyalaw.org/judgments/ | Web interface |

---

## 📥 **How to Access Judgments**

### **Option 1: Web Interface (Recommended)**
Visit: https://new.kenyalaw.org/judgments/

**Search Options:**
- Google Custom Search
- Advanced Search (by party names, case number, date, court, etc.)
- Browse by court type
- Browse by year

**Old Interface (Legacy):**
- http://kenyalaw.org/caselaw/ (Last updated October 2024)  
- Note: Redirects to new system at https://new.kenyalaw.org/judgments/

### **Option 2: API Access**
**Status:** Not publicly documented

The new system at `https://new.kenyalaw.org/` does not have a publicly accessible REST API endpoint for programmatic access (returned 403 Forbidden when tested).

**Possible Options:**
1. **Web Scraping** - Extract data from the web interface (check Terms of Service)
2. **Contact Kenya Law** - Request API access for bulk downloads
3. **African LII** - Cases are also available at https://africanlii.org/
4. **WorldLII** - International access at https://www.worldlii.org/

---

## 📊 **Estimated Distribution (Approximate)**

Based on the court types, here's an estimated distribution of the ~300,000 cases:

| Court Type | Estimated % | Approximate Count |
|------------|-------------|-------------------|
| High Court (all stations) | 40% | ~120,000 cases |
| Magistrate's Court | 30% | ~90,000 cases |
| Court of Appeal | 15% | ~45,000 cases |
| Employment & Labour Relations | 5% | ~15,000 cases |
| Environment & Land Court | 3% | ~9,000 cases |
| Supreme Court | 1% | ~3,000 cases |
| Tribunals | 3% | ~9,000 cases |
| Other Courts | 3% | ~9,000 cases |

*Note: These are estimates. Exact numbers per court would require accessing the actual database.*

---

## 📆 **Coverage Period**

**From:** 1930  
**To:** Present day  
**Updates:** Daily

---

## 🔍 **Search Capabilities**

The new system allows searching by:
- **Party Names** (plaintiff/defendant)
- **Case Number**
- **Date of Delivery**
- **Year**
- **Court Type**
- **Judge Name**
- **Citation**
- **Advocate Names**
- **Full-text search** (via Google Custom Search)

---

## 🌍 **Related Resources**

### Other Jurisdictions:
- **African Legal Information Institute:** https://africanlii.org/
- **British and Irish Legal Information Institute:** https://www.bailii.org/
- **World Legal Information Institute:** https://www.worldlii.org/

---

## ⚠️ **Important Notes**

1. **Separate Systems**: Legislation and Case Law are in different databases
2. **No XML API for Cases**: Unlike legislation (which has REST API), cases are only available via web interface
3. **Recent Migration**: The system recently migrated from old platform (kenyalaw.org/caselaw/) to new one (new.kenyalaw.org/judgments/)
4. **Daily Updates**: New judgments are added daily
5. **Free Access**: All content is in public domain (except where specified under Creative Commons)

---

## 📖 **Recommendations**

### For Researchers/Developers:

1. **For Legislation**: Use the XML REST API
   ```
   http://www.kenyalaw.org:8181/exist/rest/db/kenyalex
   ```

2. **For Case Law**: 
   - Manual searches: Use web interface
   - Bulk access: Contact Kenya Law for partnership/API access
   - Alternative: Use African LII API (if available)

3. **For Complete Legal Database**:
   - Combine both systems
   - Build a unified search interface
   - Cache frequently accessed judgments

---

## 📞 **Contact Information**

**National Council for Law Reporting (Kenya Law)**
- Website: https://www.kenyalaw.org/
- About: https://www.kenyalaw.org/kl/index.php?id=115
- Contact: https://www.kenyalaw.org/kl/index.php?id=3158

For API access or bulk downloads, contact them directly.

---

## ✅ **SUMMARY**

- **Total Cases:** ~300,000 (from 1930 to present)
- **Location:** https://new.kenyalaw.org/judgments/ (NOT in the XML database)
- **Format:** Web-based system (not REST API)
- **Access:** Free, public domain
- **Update Frequency:** Daily

**The XML database we explored contains legislation only. Court cases are on a completely different system.**

---

*Generated: December 11, 2025*  
*Source: Kenya Law Official Website & Database Exploration*
