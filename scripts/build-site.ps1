$ErrorActionPreference = 'Stop'
$Root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
& (Join-Path $PSScriptRoot 'prepare-quartz.ps1')
Push-Location (Join-Path $Root '.quartz-runtime')
try { npx quartz build @args } finally { Pop-Location }
