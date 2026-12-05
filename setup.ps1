# Creates an Angular project next to this folder, copies the site source into it, and starts it.
# Use  .\setup.ps1 -Build  to build once (output in dist/) instead of starting the dev server.
param([switch]$Build)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$parent = Split-Path -Parent $here
$name = 'umamakesh-profile-app'
$project = Join-Path $parent $name

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error 'Node.js is not installed. Install Node.js 20 or newer from https://nodejs.org and run this again.'
}

if (-not (Test-Path $project)) {
  Set-Location $parent
  npx --yes @angular/cli@latest new $name --style=css --routing --ssr=false --skip-git --defaults
}

# Replace the generated starter files with this site's source.
Remove-Item (Join-Path $project 'src\app\*') -Recurse -Force
Copy-Item (Join-Path $here 'src\*') (Join-Path $project 'src') -Recurse -Force
if (Test-Path (Join-Path $here 'public')) {
  New-Item -ItemType Directory -Force (Join-Path $project 'public') | Out-Null
  Copy-Item (Join-Path $here 'public\*') (Join-Path $project 'public') -Recurse -Force
}

Set-Location $project
if ($Build) { npm run build } else { npm start }
