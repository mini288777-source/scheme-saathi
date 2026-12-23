# Starts Site B (localhost:8081) and Site A (127.0.0.1:8080) in two background windows.
param(
  [string]$SkillDir = "D:\oaw\agentic-web\skills\agentify-website",
  [string]$RootDir = "D:\oaw\scheme-saathi"
)

$ErrorActionPreference = "Stop"
$serveScript = Join-Path $SkillDir "scripts\serve_site.mjs"
$siteA = Join-Path $RootDir "site-a"
$siteB = Join-Path $RootDir "site-b"

$pB = Start-Process -FilePath node -ArgumentList @($serveScript, $siteB, "--port", "8081", "--open-as", "localhost") -PassThru -WindowStyle Hidden
$pA = Start-Process -FilePath node -ArgumentList @($serveScript, $siteA, "--port", "8080", "--open-as", "127.0.0.1") -PassThru -WindowStyle Hidden

@{ siteA_pid = $pA.Id; siteB_pid = $pB.Id } | ConvertTo-Json | Set-Content -Path (Join-Path $RootDir ".local-servers.json") -Encoding UTF8

Start-Sleep -Seconds 2
Write-Host "Site B (Paperwork Desk): http://localhost:8081/  (PID $($pB.Id))"
Write-Host "Site A (Scheme Saathi):  http://127.0.0.1:8080/  (PID $($pA.Id))"
Write-Host "Run .\scripts\stop-local.ps1 when finished."
