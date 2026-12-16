$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$manifestPath = Join-Path $root 'assets\js\photos.js'
$manifestText = Get-Content $manifestPath -Raw
$matches = [regex]::Matches($manifestText, '(?s)"src"\s*:\s*"([^"]+)"\s*,\s*"local"\s*:\s*"([^"]+)"')
if ($matches.Count -lt 1) { throw "No image entries found in photos.js." }
for ($i = 0; $i -lt $matches.Count; $i++) {
  $url = $matches[$i].Groups[1].Value
  $relative = $matches[$i].Groups[2].Value -replace '/', '\\'
  $dest = Join-Path $root $relative
  $folder = Split-Path $dest -Parent
  New-Item -ItemType Directory -Force -Path $folder | Out-Null
  if (Test-Path $dest -and (Get-Item $dest).Length -gt 10000) { continue }
  Write-Host "Downloading $($i + 1)/$($matches.Count): $relative" -ForegroundColor Cyan
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -TimeoutSec 90 -UseBasicParsing
    if ((Get-Item $dest).Length -lt 10000) { Remove-Item $dest -Force; Write-Warning "Skipped invalid/too-small response: $url" }
  } catch { Write-Warning "Could not download $url : $_" }
}
Write-Host "Finished processing $($matches.Count) page-specific image URLs." -ForegroundColor Green
Write-Host "If some downloads fail, run this script again when your internet connection is stable." -ForegroundColor Yellow
