Add-Type -AssemblyName System.Drawing

function Render-ModernStudioPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Background
    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 8, 14, 26),
        [System.Drawing.Color]::FromArgb(255, 7, 11, 20)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    # Border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(200, 56, 189, 248), 2.5)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Emblem Box
    $emblemBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
    $g.FillRectangle($emblemBg, 80, 55, 250, 250)
    $g.DrawRectangle($borderPen, 80, 55, 250, 250)

    # Core Disc
    $coreBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 150, 120),
        (New-Object System.Drawing.PointF 260, 230),
        [System.Drawing.Color]::FromArgb(255, 2, 132, 199),
        [System.Drawing.Color]::FromArgb(255, 5, 150, 105)
    )
    $g.FillEllipse($coreBrush, 155, 130, 100, 100)

    # Ring
    $ringPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(240, 56, 189, 248), 5.5)
    $g.DrawEllipse($ringPen, 110, 150, 190, 60)

    # Check
    $checkBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))
    $g.FillEllipse($checkBrush, 190, 215, 28, 28)
    $checkPen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, 3)
    $g.DrawLines($checkPen, @(
        (New-Object System.Drawing.PointF 197, 229),
        (New-Object System.Drawing.PointF 202, 234),
        (New-Object System.Drawing.PointF 211, 224)
    ))

    # Fonts
    $fontFamily = "Segoe UI"
    $fontMain = New-Object System.Drawing.Font ($fontFamily, [float]68, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)
    $fontBadge = New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)

    # Badge Top
    $badgeTopBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
    $g.FillRectangle($badgeTopBg, 390, 65, 240, 26)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(150, 51, 65, 85), 1.2)), 390, 65, 240, 26)
    $g.DrawString("MODERN STUDIO EDITION ⚡", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 400, 70)

    # Text
    $whiteBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $g.DrawString("Astro", $fontMain, $whiteBrush, 385, 105)

    $rollBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 600, 105),
        (New-Object System.Drawing.PointF 900, 210),
        [System.Drawing.Color]::FromArgb(255, 56, 189, 248),
        [System.Drawing.Color]::FromArgb(255, 16, 185, 129)
    )
    $g.DrawString("Roll", $fontMain, $rollBrush, 610, 105)
    $g.DrawString("STUDIO", (New-Object System.Drawing.Font ($fontFamily, [float]24, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 810, 142)

    # Tagline
    $g.DrawString("NEXT-GEN ATTENDANCE SHORTAGE & BUNK ENGINE", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 390, 228)

    # Pills
    $pill1 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 56, 189, 248))
    $g.FillRectangle($pill1, 390, 265, 160, 28)
    $g.DrawString("● 75% MANDATE", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 186, 230, 253))), 400, 271)

    $pill2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 99, 102, 241))
    $g.FillRectangle($pill2, 565, 265, 210, 28)
    $g.DrawString("● ROLL NO & USN READY", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 199, 210, 254))), 575, 271)

    $pill3 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 16, 185, 129))
    $g.FillRectangle($pill3, 790, 265, 210, 28)
    $g.DrawString("● 1-CLICK ROLL CALL", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 167, 243, 208))), 800, 271)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-BadgeIconPng {
    param($outPath)
    $w = 600; $h = 600
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 11, 15, 36),
        [System.Drawing.Color]::FromArgb(255, 2, 3, 8)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 56, 189, 248), 4)
    $g.DrawRectangle($borderPen, 16, 16, $w - 32, $h - 32)

    # Core Planet
    $planetBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 180, 160),
        (New-Object System.Drawing.PointF 420, 380),
        [System.Drawing.Color]::FromArgb(255, 56, 189, 248),
        [System.Drawing.Color]::FromArgb(255, 79, 70, 229)
    )
    $g.FillEllipse($planetBrush, 195, 165, 210, 210)

    # Ring
    $ringPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(240, 34, 211, 238), 9)
    $g.DrawEllipse($ringPen, 120, 220, 360, 110)

    # Cap
    $capBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
    $capPoints = @(
        (New-Object System.Drawing.PointF 300, 205),
        (New-Object System.Drawing.PointF 360, 230),
        (New-Object System.Drawing.PointF 300, 255),
        (New-Object System.Drawing.PointF 240, 230)
    )
    $g.FillPolygon($capBrush, $capPoints)

    # Badge Pill at Bottom
    $pillBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 15, 23, 42))
    $g.FillRectangle($pillBg, 110, 440, 380, 60)
    $g.DrawRectangle($borderPen, 110, 440, 380, 60)

    $fontFamily = "Segoe UI"
    $fontBadgeMain = New-Object System.Drawing.Font ($fontFamily, [float]26, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("AstroRoll", $fontBadgeMain, [System.Drawing.Brushes]::White, 235, 452)

    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ATTENDANCE SYSTEM", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 220, 520)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-AcademicCrestPng {
    param($outPath)
    $w = 600; $h = 600
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 7, 10, 20))
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    # Circular Outer Ring
    $goldPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 250, 204, 21), 5)
    $g.DrawEllipse($goldPen, 20, 20, 560, 560)

    $innerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(180, 56, 189, 248), 2.5)
    $g.DrawEllipse($innerPen, 55, 55, 490, 490)

    # Shield
    $shieldBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 200, 160),
        (New-Object System.Drawing.PointF 400, 400),
        [System.Drawing.Color]::FromArgb(255, 30, 41, 59),
        [System.Drawing.Color]::FromArgb(255, 15, 23, 42)
    )
    $shieldPoints = @(
        (New-Object System.Drawing.PointF 210, 190),
        (New-Object System.Drawing.PointF 390, 190),
        (New-Object System.Drawing.PointF 390, 290),
        (New-Object System.Drawing.PointF 300, 400),
        (New-Object System.Drawing.PointF 210, 290)
    )
    $g.FillPolygon($shieldBrush, $shieldPoints)
    $g.DrawPolygon($goldPen, $shieldPoints)

    # Book Glyph
    $bookPen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, 2.5)
    $g.DrawLines($bookPen, @(
        (New-Object System.Drawing.PointF 245, 250),
        (New-Object System.Drawing.PointF 300, 265),
        (New-Object System.Drawing.PointF 355, 250)
    ))
    $g.DrawLines($bookPen, @(
        (New-Object System.Drawing.PointF 245, 280),
        (New-Object System.Drawing.PointF 300, 295),
        (New-Object System.Drawing.PointF 355, 280)
    ))
    $g.DrawLine($bookPen, 300, 265, 300, 340)

    # Banner
    $bannerBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 150, 450),
        (New-Object System.Drawing.PointF 450, 500),
        [System.Drawing.Color]::FromArgb(255, 2, 132, 199),
        [System.Drawing.Color]::FromArgb(255, 79, 70, 229)
    )
    $g.FillRectangle($bannerBrush, 135, 450, 330, 45)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::White, 2)), 135, 450, 330, 45)

    $fontFamily = "Segoe UI"
    $fontBanner = New-Object System.Drawing.Font ($fontFamily, [float]18, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ASTROROLL VERIFIED", $fontBanner, [System.Drawing.Brushes]::White, 178, 458)

    $fontCrest = New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("★ COLLEGE ATTENDANCE INTELLIGENCE ★", $fontCrest, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 250, 204, 21))), 160, 110)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-CyberNeonPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 5, 5, 16),
        [System.Drawing.Color]::FromArgb(255, 2, 0, 5)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    # Neon Border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 0, 243, 255), 2.5)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Emblem Hex
    $emblemBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 9, 4, 27))
    $g.FillRectangle($emblemBg, 80, 55, 250, 250)
    $g.DrawRectangle($borderPen, 80, 55, 250, 250)

    # Core Planet
    $coreBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 16, 53))
    $g.FillEllipse($coreBrush, 155, 130, 100, 100)
    $g.DrawEllipse((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 217, 70, 239), 3)), 155, 130, 100, 100)

    # Ring
    $ringPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 0, 243, 255), 6)
    $g.DrawEllipse($ringPen, 110, 150, 190, 60)

    # Text
    $fontFamily = "Segoe UI"
    $fontMain = New-Object System.Drawing.Font ($fontFamily, [float]68, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)
    $fontBadge = New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("Astro", $fontMain, [System.Drawing.Brushes]::White, 385, 105)
    $g.DrawString("Roll", $fontMain, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 217, 70, 239))), 610, 105)

    $g.DrawString("CYBER ATTENDANCE SHORTAGE & BUNK INTELLIGENCE", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 243, 255))), 390, 228)

    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 0, 243, 255), 1.2)), 390, 265, 165, 28)
    $g.DrawString("CRITERIA: 75%", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 0, 243, 255))), 405, 271)

    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 217, 70, 239), 1.2)), 575, 265, 190, 28)
    $g.DrawString("FACULTY VERIFIED", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 244, 114, 182))), 590, 271)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-MinimalCleanPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 9, 9, 11),
        [System.Drawing.Color]::FromArgb(255, 2, 2, 4)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 39, 39, 42), 2)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Box
    $emblemBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 24, 24, 27))
    $g.FillRectangle($emblemBg, 80, 55, 250, 250)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 63, 63, 70), 2)), 80, 55, 250, 250)

    # Ring & Core
    $g.DrawEllipse((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 228, 228, 231), 4)), 110, 150, 190, 60)
    $g.FillEllipse([System.Drawing.Brushes]::White, 160, 135, 90, 90)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 24, 24, 27))), 180, 155, 50, 50)

    # Text
    $fontFamily = "Segoe UI"
    $fontMain = New-Object System.Drawing.Font ($fontFamily, [float]68, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)
    $fontBadge = New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("Astro", $fontMain, [System.Drawing.Brushes]::White, 385, 105)
    $g.DrawString("Roll", $fontMain, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 161, 161, 170))), 610, 105)

    $g.DrawString("CAMPUS ATTENDANCE & SHORTAGE ARCHITECTURE", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 113, 113, 122))), 390, 228)

    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 39, 39, 42), 1)), 390, 265, 150, 28)
    $g.DrawString("75% THRESHOLD", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 228, 228, 231))), 405, 271)

    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 39, 39, 42), 1)), 560, 265, 180, 28)
    $g.DrawString("STUDENT / FACULTY", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 228, 228, 231))), 575, 271)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

# Generate into D:\app\logo
Render-ModernStudioPng "D:\app\logo\logo-modern-studio.png"
Render-BadgeIconPng "D:\app\logo\logo-badge-icon.png"
Render-AcademicCrestPng "D:\app\logo\logo-academic-crest.png"
Render-CyberNeonPng "D:\app\logo\logo-cyber-neon.png"
Render-MinimalCleanPng "D:\app\logo\logo-minimal-clean.png"

Write-Output "All 5 new logo PNG picture files rendered successfully into D:\app\logo!"
