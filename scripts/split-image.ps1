# Split showcase image into 4 project screenshots
param(
    [string]$SourcePath = "C:\Users\wwwga\Downloads\Four-Project Web App Showcase.png",
    [string]$OutputDir = "public\images"
)

Add-Type -AssemblyName System.Drawing

$img = [System.Drawing.Image]::FromFile($SourcePath)
$w = $img.Width
$h = $img.Height

Write-Host "Image: $w x $h pixels"

$hw = [int]($w / 2)
$hh = [int]($h / 2)

$projects = @(
    @{N="golocal.png"; X=0; Y=0},
    @{N="airbnb-clone.png"; X=$hw; Y=0},
    @{N="ai-codebase-navigator.png"; X=0; Y=$hh},
    @{N="dentist-booking.png"; X=$hw; Y=$hh}
)

foreach ($p in $projects) {
    $bmp = $img.Clone([System.Drawing.Rectangle]::new($p.X, $p.Y, $hw, $hh), $img.PixelFormat)
    $out = Join-Path $OutputDir $p.N
    $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
    $sz = [math]::Round((Get-Item $out).Length/1KB,1)
    Write-Host "Created $($p.N): $sz KB"
}

$img.Dispose()
Write-Host "Done! Refresh browser to see images."
