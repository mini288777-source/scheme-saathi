#!/usr/bin/env bash
set -euo pipefail

SKILL_DIR="${SKILL_DIR:-../agentic-web/skills/agentify-website}"
REPO="${REPO:-../agentic-web}"

echo "=== Build checks ==="
node "$SKILL_DIR/scripts/build_network.mjs" site-b/paperwork_desk.hocon --manifest site-b/agent-manifest.json --check
node "$SKILL_DIR/scripts/build_network.mjs" site-a/scheme_saathi.hocon --manifest site-a/agent-manifest.json --check

echo "=== Unit tests ==="
node --test "site-b/tests/*.test.mjs"
node --test "site-a/tests/*.test.mjs"

echo "=== Done. To run browser conformance checks, serve site-a on 127.0.0.1:8080 and site-b on localhost:8081 ==="
