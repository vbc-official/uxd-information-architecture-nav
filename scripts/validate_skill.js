#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
