Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$publicDir = Join-Path $root "public"
$ogDir = Join-Path $publicDir "og"
$portraitPath = Join-Path $publicDir "images\portrait\mahmoud-about.jpg"

New-Item -ItemType Directory -Force -Path $ogDir | Out-Null

function New-RoundedRectPath {
    param([float]$x, [float]$y, [float]$w, [float]$h, [float]$r)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $d = $r * 2
    $path.AddArc($x, $y, $d, $d, 180, 90)
    $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
    $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
    $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
    $path.CloseFigure()
    return $path
}

function Draw-BrandIcon {
    param([int]$size, [string]$outPath)

    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $g.Clear([System.Drawing.Color]::Transparent)

    $pad = [float]($size * 0.04)
    $w = $size - ($pad * 2)
    $r = [float]($size * 0.22)
    $rectPath = New-RoundedRectPath $pad $pad $w $w $r

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 11, 21, 40),
        [System.Drawing.Color]::FromArgb(255, 6, 13, 26)
    )
    $g.FillPath($bgBrush, $rectPath)

    $borderBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($size, $size)),
        [System.Drawing.Color]::FromArgb(255, 59, 130, 246),
        [System.Drawing.Color]::FromArgb(255, 6, 182, 212)
    )
    $penWidth = [Math]::Max(1.2, $size * 0.035)
    $borderPen = New-Object System.Drawing.Pen($borderBrush, $penWidth)
    $g.DrawPath($borderPen, $rectPath)

    $fontSize = [float]($size * 0.36)
    $font = New-Object System.Drawing.Font("Segoe UI", $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $textRect = New-Object System.Drawing.RectangleF(0, [float]($size * 0.02), $size, $size)
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 250, 252))
    $g.DrawString("MA", $font, $whiteBrush, $textRect, $sf)

    # Subtle cyan accent underline bar
    $barW = [float]($size * 0.36)
    $barH = [Math]::Max(2.0, [float]($size * 0.045))
    $barX = [float](($size - $barW) / 2)
    $barY = [float]($size * 0.74)
    $g.FillRectangle($borderBrush, $barX, $barY, $barW, $barH)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

    $whiteBrush.Dispose()
    $sf.Dispose()
    $font.Dispose()
    $borderPen.Dispose()
    $borderBrush.Dispose()
    $bgBrush.Dispose()
    $rectPath.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

function Draw-OgCard {
    param(
        [string]$outPath,
        [bool]$isArabic,
        [string]$badgeText,
        [string]$nameText,
        [string]$rolesText,
        [string]$taglineText,
        [string]$footerText
    )

    $W = 1200
    $H = 630
    $bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Deep Navy Background Gradient
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($W, $H)),
        [System.Drawing.Color]::FromArgb(255, 6, 13, 26),
        [System.Drawing.Color]::FromArgb(255, 13, 26, 52)
    )
    $g.FillRectangle($bgBrush, 0, 0, $W, $H)

    # Subtle architectural grid lines
    $gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(18, 148, 163, 184), 1)
    for ($gx = 40; $gx -lt $W; $gx += 60) {
        $g.DrawLine($gridPen, $gx, 0, $gx, $H)
    }
    for ($gy = 40; $gy -lt $H; $gy += 60) {
        $g.DrawLine($gridPen, 0, $gy, $W, $gy)
    }

    # Top Electric Blue -> Cyan executive accent bar
    $accentBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF(0, 0)),
        (New-Object System.Drawing.PointF($W, 0)),
        [System.Drawing.Color]::FromArgb(255, 37, 99, 235),
        [System.Drawing.Color]::FromArgb(255, 6, 182, 212)
    )
    $g.FillRectangle($accentBrush, 0, 0, $W, 8)

    # Subtle outer frame
    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(45, 59, 130, 246), 1.5)
    $g.DrawRectangle($framePen, 28, 28, $W - 56, $H - 56)

    # Portrait placement (right for EN LTR, left for AR RTL)
    $cardW = 352
    $cardH = 470
    $cardY = 80
    $cardX = if ($isArabic) { 74 } else { $W - 74 - $cardW }

    # Portrait frame background
    $cardPath = New-RoundedRectPath $cardX $cardY $cardW $cardH 24
    $cardFill = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 29, 54))
    $g.FillPath($cardFill, $cardPath)

    if (Test-Path $portraitPath) {
        $srcImg = [System.Drawing.Image]::FromFile($portraitPath)
        $imgPad = 10
        $imgPath = New-RoundedRectPath ($cardX + $imgPad) ($cardY + $imgPad) ($cardW - $imgPad * 2) ($cardH - $imgPad * 2) 18
        $state = $g.Save()
        $g.SetClip($imgPath)
        $g.DrawImage($srcImg, ($cardX + $imgPad), ($cardY + $imgPad), ($cardW - $imgPad * 2), ($cardH - $imgPad * 2))
        $g.Restore($state)
        $imgPath.Dispose()
        $srcImg.Dispose()
    }

    $cardBorderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(120, 59, 130, 246), 2)
    $g.DrawPath($cardBorderPen, $cardPath)
    $cardBorderPen.Dispose()
    $cardFill.Dispose()
    $cardPath.Dispose()

    # Text Column geometry
    $textX = if ($isArabic) { 476 } else { 76 }
    $textW = 648

    # Monogram pill top
    $monoSize = 54
    $monoX = if ($isArabic) { $textX + $textW - $monoSize } else { $textX }
    $monoY = 80
    $monoPath = New-RoundedRectPath $monoX $monoY $monoSize $monoSize 14
    $g.FillPath($accentBrush, $monoPath)
    $monoFont = New-Object System.Drawing.Font("Segoe UI", 22, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $monoSf = New-Object System.Drawing.StringFormat
    $monoSf.Alignment = [System.Drawing.StringAlignment]::Center
    $monoSf.LineAlignment = [System.Drawing.StringAlignment]::Center
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 250, 252))
    $monoYAdj = [float]($monoY + 1)
    $g.DrawString("MA", $monoFont, $whiteBrush, (New-Object System.Drawing.RectangleF($monoX, $monoYAdj, $monoSize, $monoSize)), $monoSf)
    $monoPath.Dispose()
    $monoFont.Dispose()
    $monoSf.Dispose()

    # Text StringFormat (RTL for Arabic, LTR for English)
    $sf = New-Object System.Drawing.StringFormat
    if ($isArabic) {
        $sf.FormatFlags = [System.Drawing.StringFormatFlags]::DirectionRightToLeft
        $sf.Alignment = [System.Drawing.StringAlignment]::Near
    } else {
        $sf.Alignment = [System.Drawing.StringAlignment]::Near
    }

    # Role Badge beside/below monogram
    $badgeFont = New-Object System.Drawing.Font("Segoe UI", 22, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $cyanBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 34, 211, 238))
    $badgeW = [float]($textW - $monoSize - 18)
    $badgeX = if ($isArabic) { [float]$textX } else { [float]($textX + $monoSize + 18) }
    $badgeRect = New-Object System.Drawing.RectangleF($badgeX, 92, $badgeW, 40)
    $g.DrawString($badgeText, $badgeFont, $cyanBrush, $badgeRect, $sf)

    # Name Heading
    $nameFontSize = if ($isArabic) { 64 } else { 66 }
    $nameFont = New-Object System.Drawing.Font("Segoe UI", $nameFontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $nameRect = New-Object System.Drawing.RectangleF($textX, 168, $textW, 96)
    $g.DrawString($nameText, $nameFont, $whiteBrush, $nameRect, $sf)

    # Positioning Roles
    $rolesFont = New-Object System.Drawing.Font("Segoe UI", 24, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $blueBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 96, 165, 250))
    $rolesRect = New-Object System.Drawing.RectangleF($textX, 276, $textW, 74)
    $g.DrawString($rolesText, $rolesFont, $blueBrush, $rolesRect, $sf)

    # Tagline
    $tagFont = New-Object System.Drawing.Font("Segoe UI", 21, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $mutedBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 186, 200, 220))
    $tagRect = New-Object System.Drawing.RectangleF($textX, 368, $textW, 110)
    $g.DrawString($taglineText, $tagFont, $mutedBrush, $tagRect, $sf)

    # Divider line & Footer metadata
    $divPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(65, 148, 163, 184), 1)
    $g.DrawLine($divPen, $textX, 498, $textX + $textW, 498)
    $footerFont = New-Object System.Drawing.Font("Segoe UI", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
    $footerRect = New-Object System.Drawing.RectangleF($textX, 514, $textW, 38)
    $g.DrawString($footerText, $footerFont, $mutedBrush, $footerRect, $sf)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)

    $footerFont.Dispose()
    $divPen.Dispose()
    $tagFont.Dispose()
    $mutedBrush.Dispose()
    $rolesFont.Dispose()
    $blueBrush.Dispose()
    $nameFont.Dispose()
    $badgeFont.Dispose()
    $cyanBrush.Dispose()
    $whiteBrush.Dispose()
    $sf.Dispose()
    $framePen.Dispose()
    $accentBrush.Dispose()
    $gridPen.Dispose()
    $bgBrush.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

# Generate PNG favicon and PWA icon suite
Draw-BrandIcon 16 (Join-Path $publicDir "favicon-16x16.png")
Draw-BrandIcon 32 (Join-Path $publicDir "favicon-32x32.png")
Draw-BrandIcon 180 (Join-Path $publicDir "apple-touch-icon.png")
Draw-BrandIcon 192 (Join-Path $publicDir "icon-192.png")
Draw-BrandIcon 512 (Join-Path $publicDir "icon-512.png")

# Read UTF-8 copy explicitly so Windows PowerShell 5.1 preserves Arabic Unicode reliably
$copyJsonPath = Join-Path $PSScriptRoot "og-copy.json"
$copy = [System.IO.File]::ReadAllText($copyJsonPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json

# Generate English LTR Open Graph Card (1200x630)
Draw-OgCard `
    -outPath (Join-Path $ogDir "og-en.png") `
    -isArabic $false `
    -badgeText $copy.en.badge `
    -nameText $copy.en.name `
    -rolesText $copy.en.roles `
    -taglineText $copy.en.tagline `
    -footerText $copy.en.footer

# Generate Arabic RTL Open Graph Card (1200x630) with native Windows Arabic text shaping
Draw-OgCard `
    -outPath (Join-Path $ogDir "og-ar.png") `
    -isArabic $true `
    -badgeText $copy.ar.badge `
    -nameText $copy.ar.name `
    -rolesText $copy.ar.roles `
    -taglineText $copy.ar.tagline `
    -footerText $copy.ar.footer

Write-Host "Generated brand icons and EN/AR Open Graph cards successfully."
