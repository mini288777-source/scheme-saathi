# PowerShell verification script for Scheme Saathi (Site A + Site B)
param(
  [string]$SkillDir = "D:\oaw\agentic-web\skills\agentify-website",
  [string]$RepoDir = "D:\oaw\agentic-web",
  [switch]$IncludeBrowser
)

$ErrorActionPreference = "Stop"

Write-Host "=== Build checks ==="
node "$SkillDir\scripts\build_network.mjs" site-b/paperwork_desk.hocon --manifest site-b/agent-manifest.json --check
node "$SkillDir\scripts\build_network.mjs" site-a/scheme_saathi.hocon --manifest site-a/agent-manifest.json --check

Write-Host "=== Unit tests ==="
node --test "site-b/tests/*.test.mjs"
node --test "site-a/tests/*.test.mjs"

if ($IncludeBrowser) {
  Write-Host "=== Starting local servers (127.0.0.1:8080 and localhost:8081) ==="
  $pA = Start-Process -FilePath node -ArgumentList @("$SkillDir\scripts\serve_site.mjs", "site-a", "--port", "8080", "--open-as", "127.0.0.1") -PassThru -WindowStyle Hidden
  $pB = Start-Process -FilePath node -ArgumentList @("$SkillDir\scripts\serve_site.mjs", "site-b", "--port", "8081", "--open-as", "localhost") -PassThru -WindowStyle Hidden
  Start-Sleep -Seconds 2
  try {
    node "$SkillDir\scripts\check_partner.mjs" "http://localhost:8081/paperwork_desk" --origin "http://127.0.0.1:8080"
    node "$SkillDir\scripts\check_partner.mjs" "http://127.0.0.1:8080/scheme_saathi"
    node "$RepoDir\conformance\check_site.mjs" "http://localhost:8081/" --local-site
    node "$RepoDir\conformance\check_site.mjs" "http://127.0.0.1:8080/" --local-site
  } finally {
    if ($pA -and -not $pA.HasExited) { Stop-Process -Id $pA.Id -Force }
    if ($pB -and -not $pB.HasExited) { Stop-Process -Id $pB.Id -Force }
  }
}
