# Clear Information Architecture, Card Sorting, and Navigation Trees (Kiến trúc thông tin rõ ràng, Card Sorting và cây điều hướng sản phẩm)

> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-information-architecture-nav` | **License:** MIT

- **EN:** Structures product navigation, taxonomy, and page hierarchies using card sorting, tree testing, and mental-model alignment so users locate features within three clicks or less.
- **VI:** **Kiến trúc thông tin rõ ràng, Card Sorting và cây điều hướng sản phẩm** - Cấu trúc thanh điều hướng, phân loại nội dung và phân cấp trang bằng phương pháp card sorting, tree testing và mô hình tư duy người dùng giúp tìm thấy tính năng trong tối đa ba lần nhấp.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Clear Information Architecture, Card Sorting, and Navigation Trees** (**Kiến trúc thông tin rõ ràng, Card Sorting và cây điều hướng sản phẩm**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Reorganizing a sprawling SaaS sidebar or website menu where users struggle to find features.
- Planning navigation structure for a new product with multiple user roles or workflows.
- Validating whether proposed category labels match user mental models before UI design.

**Sample Prompts (EN / VI):**
- *"Use `uxd-information-architecture-nav` to execute Clear Information Architecture, Card Sorting, and Navigation Trees for my current project."*
- *"Áp dụng skill `uxd-information-architecture-nav` (Kiến trúc thông tin rõ ràng, Card Sorting và cây điều hướng sản phẩm) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Clear Information Architecture, Card Sorting, and Navigation Trees."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Organize navigation by user tasks and mental models, never by internal company org charts or database tables.
- Prefer broad, shallow hierarchies (5-7 top-level items, max 2-3 levels deep) over deep nested menus.
- Keep navigation labels mutually exclusive, scannable (1-2 words), and free of internal jargon.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Content / Feature Inventory** | Complete list of pages, workflows, settings, and tools in the product. |
| **User Personas & Top Tasks** | Primary user roles and their top 5-10 frequent tasks. |
| **Current Pain Points** | Analytics drop-offs, support tickets, or search logs showing where users get lost. |
| **Navigation Constraints** | Platform pattern (left sidebar, top bar, mobile bottom tabs) and role-based visibility rules. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Content / Feature Inventory": "<Complete list of pages, workflows, settings, and>",
  "User Personas & Top Tasks": "<Primary user roles and their top 5-10 frequent t>",
  "Current Pain Points": "<Analytics drop-offs, support tickets, or search >",
  "Navigation Constraints": "<Platform pattern (left sidebar, top bar, mobile >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Current Inventory & Task Frequency
  - Catalog all existing routes, sub-views, and actions, tagging each by user role and usage frequency.
  - Identify orphan pages, duplicate entry points, and overlapping labels.

### Step 2: Run Open/Closed Card Sorting
  - Prepare 25-40 representative feature cards written in plain task language.
  - Conduct open card sorting with 10-15 target users to discover natural groupings, then closed sorting to test proposed top-level labels.

### Step 3: Construct the Sitemap & Navigation Tree
  - Group items into 5-7 primary categories, separating high-frequency workspace tools from low-frequency account/admin settings.
  - Define persistent global nav, contextual secondary nav (tabs/breadcrumbs), and utility nav (search, notifications, profile).

### Step 4: Validate via Tree Testing
  - Run text-only tree tests (8-10 realistic 'Where would you click to...?' tasks) without visual styling cues.
  - Measure directness and first-click success; revise any node with < 80% task success or high backtracking.

### Step 5: Document Wayfinding & Cross-Platform Adaptation
  - Specify active states, breadcrumbs, and deep-link behavior for nested detail pages.
  - Map how desktop sidebar items collapse into mobile bottom tabs (max 4-5) plus a 'More' drawer.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Top-Level Budget: 5 +/- 2 primary navigation items; mobile bottom tab bar strictly 3-5 items.
- Tree Test Benchmark: Target >= 80% task success rate and >= 70% directness (no backtracking) before finalizing UI.
- Depth Limit: Maximum 3 hierarchy levels (Primary Nav -> Secondary Tab/Submenu -> Detail View with Breadcrumb).

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Mirroring backend microservice or department names in the main navigation.
- [!] Creating catch-all buckets like 'More', 'Tools', or 'Misc' for uncategorized features.
- [!] Hiding high-frequency daily actions inside deep settings menus while promoting rarely used pages to the top bar.

### Verification Checklist
- [ ] Complete content/feature inventory with frequency and role tags.
- [ ] Card-sort similarity matrix and rationale for chosen top-level category labels.
- [ ] Validated sitemap and navigation tree diagram with mobile collapse rules.
- [ ] Tree-test report showing >= 80% task findability across core user journeys.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/uxd-information-architecture-nav.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\uxd-information-architecture-nav` (Windows) or `~/.gemini/config/plugins/uxd-information-architecture-nav` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/uxd-information-architecture-nav/` into `.agents/skills/uxd-information-architecture-nav` or `.claude/skills/uxd-information-architecture-nav`.

### Repository Layout / Cấu trúc tệp
```text
uxd-information-architecture-nav/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/uxd-information-architecture-nav/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
