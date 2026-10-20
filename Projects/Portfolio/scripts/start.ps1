# No system execution-policy changes are necessary; see README's process-only invocation.
$ErrorActionPreference = 'Stop'
$portfolioRoot = Split-Path -Parent $PSScriptRoot
$portfolioPython = Join-Path $portfolioRoot 'backend\.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $portfolioPython)) {
    throw 'Create backend\.venv and install the backend dependencies first. See README.md.'
}
& $portfolioPython (Join-Path $PSScriptRoot 'dev.py')
exit $LASTEXITCODE
