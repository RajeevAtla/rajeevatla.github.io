param([switch]$Production)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$link = Join-Path $root ".vercel/project.json"
if (!(Test-Path -LiteralPath $link)) {
	throw "Link the dedicated Vercel API project before deploying."
}

$stage = Join-Path $root ".vercel/api-deploy"
$sourceFiles = @(
	".vercel/project.json"
	"vercel.json"
	"api/generate.ts"
	"src/lib/config/site.ts"
	"src/lib/data/education.ts"
	"src/lib/data/portfolio-view.ts"
	"src/lib/data/projects.ts"
	"src/lib/data/skills.ts"
)
foreach ($file in $sourceFiles) {
	$destination = Join-Path $stage $file
	New-Item -ItemType Directory -Force -Path (Split-Path -Parent $destination) | Out-Null
	Copy-Item -LiteralPath (Join-Path $root $file) -Destination $destination -Force
}

$flags = @("deploy", "--cwd", $stage, "--yes")
if ($Production) { $flags += "--prod" }
& vercel @flags
exit $LASTEXITCODE
