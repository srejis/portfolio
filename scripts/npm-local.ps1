$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
$version = (Get-Content -LiteralPath (Join-Path $projectRoot '.node-version') -Raw).Trim()
if ($version -notmatch '^\d+\.\d+\.\d+$') {
    throw 'Expected an exact Node.js version in .node-version.'
}

$architecture = switch ([string][System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture) {
    'X64' { 'x64' }
    'Arm64' { 'arm64' }
    default { throw 'Portable Node.js requires Windows x64 or ARM64.' }
}

$toolsDirectory = Join-Path $projectRoot '.tools'
$distribution = "node-v$version-win-$architecture"
$nodeDirectory = Join-Path $toolsDirectory $distribution
$npm = Join-Path $nodeDirectory 'npm.cmd'

if (-not (Test-Path -LiteralPath $npm -PathType Leaf)) {
    $downloadDirectory = Join-Path $toolsDirectory ([guid]::NewGuid().ToString())
    New-Item -ItemType Directory -Path $downloadDirectory | Out-Null
    $archiveName = "$distribution.zip"
    $archive = Join-Path $downloadDirectory $archiveName
    $releaseUrl = "https://nodejs.org/dist/v$version"
    $checksums = (Invoke-WebRequest -UseBasicParsing "$releaseUrl/SHASUMS256.txt").Content
    $expected = [regex]::Match($checksums, "(?m)^([0-9a-fA-F]{64})\s+$([regex]::Escape($archiveName))\r?$")
    if (-not $expected.Success) { throw "No published checksum found for $archiveName." }

    Invoke-WebRequest -UseBasicParsing "$releaseUrl/$archiveName" -OutFile $archive
    if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash -ne $expected.Groups[1].Value) {
        throw "SHA-256 verification failed for $archiveName."
    }

    Expand-Archive -LiteralPath $archive -DestinationPath $downloadDirectory
    Move-Item -LiteralPath (Join-Path $downloadDirectory $distribution) -Destination $toolsDirectory
    Remove-Item -LiteralPath $archive
    Remove-Item -LiteralPath $downloadDirectory
}

$previousPath = $env:Path
$previousCache = $env:npm_config_cache
$previousTelemetry = $env:ASTRO_TELEMETRY_DISABLED
Push-Location -LiteralPath $projectRoot
try {
    $env:Path = "$nodeDirectory;$previousPath"
    $env:npm_config_cache = Join-Path $toolsDirectory 'npm-cache'
    $env:ASTRO_TELEMETRY_DISABLED = '1'
    & $npm @args
    $npmExitCode = $LASTEXITCODE
}
finally {
    $env:Path = $previousPath
    $env:npm_config_cache = $previousCache
    $env:ASTRO_TELEMETRY_DISABLED = $previousTelemetry
    Pop-Location
}
exit $npmExitCode
