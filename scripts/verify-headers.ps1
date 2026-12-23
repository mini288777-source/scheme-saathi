# Verifies live HTTP security and CORS headers on Site A and Site B.
param(
  [string]$SiteA = "https://scheme-saathi.scheme-saathi.workers.dev",
  [string]$SiteB = "https://scheme-saathi-desk.scheme-saathi.workers.dev"
)

$failures = 0

function Check-Header {
  param([string]$Url, [string]$HeaderName, [string]$ExpectedSubstr, [switch]$MustBeAbsent)
  $raw = curl.exe -sS -I --max-time 20 $Url
  $line = $raw | Where-Object { $_ -match "^(?i)$([regex]::Escape($HeaderName)):" } | Select-Object -First 1
  if ($MustBeAbsent) {
    if ($line) {
      Write-Host "FAIL  $Url :: $HeaderName should be absent, got '$line'"
      $script:failures++
    } else {
      Write-Host "PASS  $Url :: $HeaderName absent (as required)"
    }
    return
  }
  if ($line -and $line.ToLower().Contains($ExpectedSubstr.ToLower())) {
    Write-Host "PASS  $Url :: $HeaderName contains '$ExpectedSubstr'"
  } else {
    Write-Host "FAIL  $Url :: $HeaderName missing '$ExpectedSubstr' (got: '$line')"
    $script:failures++
  }
}

foreach ($base in @($SiteA, $SiteB)) {
  Check-Header "$base/" "X-Content-Type-Options" "nosniff"
  Check-Header "$base/" "Referrer-Policy" "strict-origin-when-cross-origin"
  Check-Header "$base/" "Permissions-Policy" "camera=()"
  Check-Header "$base/" "Strict-Transport-Security" "max-age="
  Check-Header "$base/" "Content-Security-Policy" "default-src 'self'"
  Check-Header "$base/" "X-Frame-Options" "DENY"
  Check-Header "$base/agent-manifest.json" "Access-Control-Allow-Origin" "*"
  Check-Header "$base/links.json" "Access-Control-Allow-Origin" "*"
  Check-Header "$base/agent-mcp.json" "Access-Control-Allow-Origin" "*"
  Check-Header "$base/.well-known/nsdeploy.json" "Access-Control-Allow-Origin" "*"
  Check-Header "$base/.well-known/nsdeploy-agent.json" "Access-Control-Allow-Origin" "*"
  Check-Header "$base/runtime/sandbox-worker.js" "Content-Security-Policy" "script-src blob:"
  Check-Header "$base/bridge/action-bridge.html" "X-Frame-Options" "" -MustBeAbsent
}

Check-Header "$SiteA/scheme_saathi.network.json" "Access-Control-Allow-Origin" "*"
Check-Header "$SiteB/paperwork_desk.network.json" "Access-Control-Allow-Origin" "*"

Write-Host "Total failures: $failures"
if ($failures -gt 0) { exit 1 }
