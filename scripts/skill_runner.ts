import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "281",
  "slug": "uxd-information-architecture-nav",
  "title": "Clear Information Architecture, Card Sorting, and Navigation Trees",
  "description": "Structures product navigation, taxonomy, and page hierarchies using card sorting, tree testing, and mental-model alignment so users locate features within three clicks or less.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Content / Feature Inventory",
      "detail": "Complete list of pages, workflows, settings, and tools in the product."
    },
    {
      "field": "User Personas & Top Tasks",
      "detail": "Primary user roles and their top 5-10 frequent tasks."
    },
    {
      "field": "Current Pain Points",
      "detail": "Analytics drop-offs, support tickets, or search logs showing where users get lost."
    },
    {
      "field": "Navigation Constraints",
      "detail": "Platform pattern (left sidebar, top bar, mobile bottom tabs) and role-based visibility rules."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Current Inventory & Task Frequency",
      "actions": [
        "Catalog all existing routes, sub-views, and actions, tagging each by user role and usage frequency.",
        "Identify orphan pages, duplicate entry points, and overlapping labels."
      ]
    },
    {
      "stepTitle": "Run Open/Closed Card Sorting",
      "actions": [
        "Prepare 25-40 representative feature cards written in plain task language.",
        "Conduct open card sorting with 10-15 target users to discover natural groupings, then closed sorting to test proposed top-level labels."
      ]
    },
    {
      "stepTitle": "Construct the Sitemap & Navigation Tree",
      "actions": [
        "Group items into 5-7 primary categories, separating high-frequency workspace tools from low-frequency account/admin settings.",
        "Define persistent global nav, contextual secondary nav (tabs/breadcrumbs), and utility nav (search, notifications, profile)."
      ]
    },
    {
      "stepTitle": "Validate via Tree Testing",
      "actions": [
        "Run text-only tree tests (8-10 realistic 'Where would you click to...?' tasks) without visual styling cues.",
        "Measure directness and first-click success; revise any node with < 80% task success or high backtracking."
      ]
    },
    {
      "stepTitle": "Document Wayfinding & Cross-Platform Adaptation",
      "actions": [
        "Specify active states, breadcrumbs, and deep-link behavior for nested detail pages.",
        "Map how desktop sidebar items collapse into mobile bottom tabs (max 4-5) plus a 'More' drawer."
      ]
    }
  ],
  "rules": [
    "Top-Level Budget: 5 +/- 2 primary navigation items; mobile bottom tab bar strictly 3-5 items.",
    "Tree Test Benchmark: Target >= 80% task success rate and >= 70% directness (no backtracking) before finalizing UI.",
    "Depth Limit: Maximum 3 hierarchy levels (Primary Nav -> Secondary Tab/Submenu -> Detail View with Breadcrumb)."
  ],
  "pitfalls": [
    "Mirroring backend microservice or department names in the main navigation.",
    "Creating catch-all buckets like 'More', 'Tools', or 'Misc' for uncategorized features.",
    "Hiding high-frequency daily actions inside deep settings menus while promoting rarely used pages to the top bar."
  ],
  "checklist": [
    "Complete content/feature inventory with frequency and role tags.",
    "Card-sort similarity matrix and rationale for chosen top-level category labels.",
    "Validated sitemap and navigation tree diagram with mobile collapse rules.",
    "Tree-test report showing >= 80% task findability across core user journeys."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
