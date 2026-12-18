#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="281"
SKILL_SLUG="uxd-information-architecture-nav"
REPO_URL="https://github.com/vbc-official/uxd-information-architecture-nav.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Content / Feature Inventory" "Complete list of pages, workflows, settings, and tools in the product."
  printf '  - %s: %s\n' "User Personas & Top Tasks" "Primary user roles and their top 5-10 frequent tasks."
  printf '  - %s: %s\n' "Current Pain Points" "Analytics drop-offs, support tickets, or search logs showing where users get lost."
  printf '  - %s: %s\n' "Navigation Constraints" "Platform pattern (left sidebar, top bar, mobile bottom tabs) and role-based visibility rules."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Complete content/feature inventory with frequency and role tags."
  printf '%s\n' "2. [ ] Card-sort similarity matrix and rationale for chosen top-level category labels."
  printf '%s\n' "3. [ ] Validated sitemap and navigation tree diagram with mobile collapse rules."
  printf '%s\n' "4. [ ] Tree-test report showing >= 80% task findability across core user journeys."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
