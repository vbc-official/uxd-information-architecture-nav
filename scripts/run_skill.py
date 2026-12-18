#!/usr/bin/env python3
"""Python runner and input validator for uxd-information-architecture-nav."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
