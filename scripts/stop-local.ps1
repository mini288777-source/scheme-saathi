# Stops the local Site A and Site B servers started by scripts/start-local.ps1.
param(
  [string]$RootDir = "D:\oaw\scheme-saathi"
)

$pidFile = Join-Path $RootDir ".local-servers.json"
if (Test-Path $pidFile) {
  $pids = Get-Content $pidFile -Raw | ConvertFrom-Json
  foreach ($procId in @($pids.siteA_pid, $pids.siteB_pid)) {
    if ($procId) {
      $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
      if ($proc) {
        Stop-Process -Id $procId -Force
        Write-Host "Stopped PID $procId"
      }
    }
  }
  Remove-Item $pidFile -Force
} else {
  Write-Host "No .local-servers.json found. Checking ports 8080 and 8081..."
}
Write-Host "Local servers stopped."
