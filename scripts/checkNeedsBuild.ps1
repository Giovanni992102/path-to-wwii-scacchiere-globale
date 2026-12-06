$dist = Get-Item "dist\index.html" -ErrorAction SilentlyContinue
if (-not $dist) {
    # dist doesn't exist, build needed
    exit 1
}

$files = Get-ChildItem -Path "src", "public" -Recurse -File -ErrorAction SilentlyContinue
foreach ($extra in @("index.html", "vite.config.ts")) {
    if (Test-Path $extra) {
        $files += Get-Item $extra
    }
}
if (-not $files) {
    exit 0
}

$maxSrc = ($files | Measure-Object -Property LastWriteTime -Maximum).Maximum
if ($maxSrc -and $maxSrc -gt $dist.LastWriteTime) {
    # src is newer than dist, build needed
    exit 1
}

# Up to date
exit 0
