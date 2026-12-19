Add-Type -AssemblyName System.Drawing

$width = 1200
$height = 360
$bmp = New-Object System.Drawing.Bitmap $width, $height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

# Background Gradient
$bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.PointF 0, 0),
    (New-Object System.Drawing.PointF $width, $height),
    [System.Drawing.Color]::FromArgb(255, 8, 12, 27),
    [System.Drawing.Color]::FromArgb(255, 3, 4, 9)
)
$g.FillRectangle($bgBrush, 0, 0, $width, $height)

# Outer Border
$borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 56, 189, 248), 2.5)
$g.DrawRectangle($borderPen, 6, 6, $width - 12, $height - 12)

# Ambient glow behind emblem
$glowBrush1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(35, 99, 102, 241))
$g.FillEllipse($glowBrush1, 70, 40, 260, 260)

# Ambient glow behind text
$glowBrush2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(25, 56, 189, 248))
$g.FillEllipse($glowBrush2, 450, 60, 350, 200)

# ================= EMBLEM SQUIRCLE =================
$emblemX = 75
$emblemY = 55
$emblemSize = 250
$emblemBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 13, 17, 45))
$g.FillRectangle($emblemBg, $emblemX, $emblemY, $emblemSize, $emblemSize)

$emblemBorder = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 129, 140, 248), 2.5)
$g.DrawRectangle($emblemBorder, $emblemX, $emblemY, $emblemSize, $emblemSize)

# Emblem Central Planet
$planetBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.PointF ($emblemX + 60), ($emblemY + 60)),
    (New-Object System.Drawing.PointF ($emblemX + 190), ($emblemY + 190)),
    [System.Drawing.Color]::FromArgb(255, 56, 189, 248),
    [System.Drawing.Color]::FromArgb(255, 79, 70, 229)
)
$g.FillEllipse($planetBrush, ($emblemX + 70), ($emblemY + 70), 110, 110)

# Orbital Ring
$ringPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(240, 34, 211, 238), 5.5)
$g.DrawEllipse($ringPen, ($emblemX + 25), ($emblemY + 95), 200, 60)

# Academic Graduation Cap on planet
$capBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$capPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 199, 210, 254), 1.8)
$capPoints = @(
    (New-Object System.Drawing.PointF ($emblemX + 125), ($emblemY + 95)),
    (New-Object System.Drawing.PointF ($emblemX + 160), ($emblemY + 110)),
    (New-Object System.Drawing.PointF ($emblemX + 125), ($emblemY + 125)),
    (New-Object System.Drawing.PointF ($emblemX + 90), ($emblemY + 110))
)
$g.FillPolygon($capBrush, $capPoints)
$g.DrawPolygon($capPen, $capPoints)

# Verification badge at bottom of emblem
$badgeBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))
$g.FillEllipse($badgeBrush, ($emblemX + 110), ($emblemY + 175), 30, 30)
$checkPen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, 3)
$g.DrawLines($checkPen, @(
    (New-Object System.Drawing.PointF ($emblemX + 118), ($emblemY + 190)),
    (New-Object System.Drawing.PointF ($emblemX + 124), ($emblemY + 196)),
    (New-Object System.Drawing.PointF ($emblemX + 133), ($emblemY + 185))
))

# ================= TYPOGRAPHY =================
$fontFamily = "Segoe UI"
$fontMain = New-Object System.Drawing.Font ($fontFamily, [float]68, [System.Drawing.FontStyle]::Bold)
$fontSub = New-Object System.Drawing.Font ($fontFamily, [float]13, [System.Drawing.FontStyle]::Bold)
$fontBadge = New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)

# Top Micro Badge
$microBadgeBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
$microBadgePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(160, 99, 102, 241), 1.2)
$g.FillRectangle($microBadgeBg, 385, 65, 280, 26)
$g.DrawRectangle($microBadgePen, 385, 65, 280, 26)

$microTextBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 147, 197, 253))
$g.DrawString("OFFICIAL BRAND WORDMARK 🌌 ⚡", $fontBadge, $microTextBrush, 395, 70)

# "Astro" (White/Ice)
$astroBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 255, 255, 255))
$g.DrawString("Astro", $fontMain, $astroBrush, 380, 105)

# "Roll" (Cyan to Purple Gradient)
$rollBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.PointF 620, 105),
    (New-Object System.Drawing.PointF 880, 220),
    [System.Drawing.Color]::FromArgb(255, 56, 189, 248),
    [System.Drawing.Color]::FromArgb(255, 192, 132, 252)
)
$g.DrawString("Roll", $fontMain, $rollBrush, 605, 105)

# Sparkle star icon beside Roll
$sparkleBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))
$sparklePoints = @(
    (New-Object System.Drawing.PointF 840, 120),
    (New-Object System.Drawing.PointF 844, 130),
    (New-Object System.Drawing.PointF 854, 134),
    (New-Object System.Drawing.PointF 844, 138),
    (New-Object System.Drawing.PointF 840, 148),
    (New-Object System.Drawing.PointF 836, 138),
    (New-Object System.Drawing.PointF 826, 134),
    (New-Object System.Drawing.PointF 836, 130)
)
$g.FillPolygon($sparkleBrush, $sparklePoints)

# Tagline
$tagBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    (New-Object System.Drawing.PointF 385, 225),
    (New-Object System.Drawing.PointF 900, 225),
    [System.Drawing.Color]::FromArgb(255, 34, 211, 238),
    [System.Drawing.Color]::FromArgb(255, 168, 85, 247)
)
$g.DrawString("COLLEGE ATTENDANCE & BUNK INTELLIGENCE SYSTEM", $fontSub, $tagBrush, 387, 225)

# Feature Badges
$badge1Bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 6, 182, 212))
$badge1Pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(160, 6, 182, 212), 1.2)
$g.FillRectangle($badge1Bg, 385, 265, 175, 28)
$g.DrawRectangle($badge1Pen, 385, 265, 175, 28)
$badge1Text = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 103, 232, 249))
$g.DrawString("● 75% ATTENDANCE", $fontBadge, $badge1Text, 395, 271)

$badge2Bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 139, 92, 246))
$badge2Pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(160, 139, 92, 246), 1.2)
$g.FillRectangle($badge2Bg, 575, 265, 220, 28)
$g.DrawRectangle($badge2Pen, 575, 265, 220, 28)
$badge2Text = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 192, 132, 252))
$g.DrawString("● STUDENT & FACULTY PORTAL", $fontBadge, $badge2Text, 585, 271)

$badge3Bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 16, 185, 129))
$badge3Pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(160, 16, 185, 129), 1.2)
$g.FillRectangle($badge3Bg, 810, 265, 225, 28)
$g.DrawRectangle($badge3Pen, 810, 265, 225, 28)
$badge3Text = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 110, 231, 183))
$g.DrawString("● GALAXY & MODERN STUDIO", $fontBadge, $badge3Text, 820, 271)

# Save to destination paths
$bmp.Save("D:\app\AstroRoll-Name-Logo.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Save("D:\app\public\astroroll-name-logo.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Save("D:\app\public\logo.png", [System.Drawing.Imaging.ImageFormat]::Png)

$g.Dispose()
$bmp.Dispose()
Write-Output "Successfully generated AstroRoll-Name-Logo.png, public/astroroll-name-logo.png, and public/logo.png"
