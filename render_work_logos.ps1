Add-Type -AssemblyName System.Drawing

function Render-RollCallRegisterPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 8, 14, 26),
        [System.Drawing.Color]::FromArgb(255, 5, 8, 17)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    # Border
    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 16, 185, 129), 2.5)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Clipboard Base
    $boardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))
    $g.FillRectangle($boardBrush, 75, 40, 250, 280)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 71, 85, 105), 2)), 75, 40, 250, 280)

    # Paper
    $g.FillRectangle([System.Drawing.Brushes]::White, 90, 62, 220, 245)

    # Header on paper
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 90, 62, 220, 32)
    
    $fontFamily = "Segoe UI"
    $fontTitle = New-Object System.Drawing.Font ($fontFamily, [float]58, [System.Drawing.FontStyle]::Bold)
    $fontHead = New-Object System.Drawing.Font ($fontFamily, [float]9, [System.Drawing.FontStyle]::Bold)
    $fontRow = New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)
    $fontBadge = New-Object System.Drawing.Font ($fontFamily, [float]8.5, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("ROLL CALL REGISTER", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 100, 70)
    $g.DrawString("75% TARGET", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 230, 70)

    # Rows
    # Row 1 (Present)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 100, 108, 16, 16)
    $g.DrawString("Aarav Sharma", $fontRow, [System.Drawing.Brushes]::Black, 124, 106)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 252, 231))), 240, 106, 55, 18)
    $g.DrawString("PRESENT", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 244, 108)

    # Row 2 (Absent)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 100, 138, 16, 16)
    $g.DrawString("Ananya Verma", $fontRow, [System.Drawing.Brushes]::Black, 124, 136)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 254, 226, 226))), 240, 136, 55, 18)
    $g.DrawString("ABSENT", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 185, 28, 28))), 248, 138)

    # Row 3 (Present)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 100, 168, 16, 16)
    $g.DrawString("Dev Patel", $fontRow, [System.Drawing.Brushes]::Black, 124, 166)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 252, 231))), 240, 166, 55, 18)
    $g.DrawString("PRESENT", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 244, 168)

    # Row 4 (Present)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 100, 198, 16, 16)
    $g.DrawString("Ishita Sen", $fontRow, [System.Drawing.Brushes]::Black, 124, 196)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 252, 231))), 240, 196, 55, 18)
    $g.DrawString("PRESENT", $fontBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 244, 198)

    # Bottom score
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 245, 249))), 100, 235, 200, 40)
    $g.DrawString("TOTAL ATTENDANCE: 85% ✓", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 115, 246)

    # Right Text
    $g.DrawString("ATTENDANCE PRO", $fontTitle, [System.Drawing.Brushes]::White, 375, 95)
    $g.DrawString("ROLL CALL REGISTER • 75% SHORTAGE RADAR • SAFE BUNK ENGINE", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 380, 215)

    # Feature Badges
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 16, 185, 129))), 380, 255, 180, 32)
    $g.DrawString("✓ 1-TAP ROLL CALL", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 395, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 239, 68, 68))), 575, 255, 210, 32)
    $g.DrawString("⚠ 75% SHORTAGE ALERT", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 113, 113))), 590, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 56, 189, 248))), 800, 255, 180, 32)
    $g.DrawString("📋 USN ROSTER READY", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 815, 262)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-GaugeMeterPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 6, 12, 24),
        [System.Drawing.Color]::FromArgb(255, 4, 7, 15)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 16, 185, 129), 2.5)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Box for Dial
    $boxBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
    $g.FillRectangle($boxBrush, 60, 45, 270, 270)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 51, 65, 85), 2)), 60, 45, 270, 270)

    # Gauge Arc
    $arcPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 16, 185, 129), 16)
    $g.DrawArc($arcPen, 100, 85, 190, 190, 180, 180)

    # Red short section
    $redArc = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 239, 68, 68), 16)
    $g.DrawArc($redArc, 100, 85, 190, 190, 180, 60)

    $yellowArc = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 245, 158, 11), 16)
    $g.DrawArc($yellowArc, 100, 85, 190, 190, 240, 40)

    # Center text
    $fontFamily = "Segoe UI"
    $fontScore = New-Object System.Drawing.Font ($fontFamily, [float]26, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("82%", $fontScore, [System.Drawing.Brushes]::White, 168, 155)
    $g.DrawString("✓ ELIGIBLE", (New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 162, 195)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 20, 83, 45))), 80, 265, 230, 28)
    $g.DrawString("🛡 3 SAFE BUNKS REMAINING", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 134, 239, 172))), 105, 271)

    # Right Text
    $fontTitle = New-Object System.Drawing.Font ($fontFamily, [float]58, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("SAFE BUNK METER", $fontTitle, [System.Drawing.Brushes]::White, 375, 95)
    $g.DrawString("ATTENDANCE SHORTAGE CALCULATOR & CONSECUTIVE LECTURE RECOVERY", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 380, 215)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 16, 185, 129))), 380, 255, 180, 32)
    $g.DrawString("🎯 CALCULATE BUNKS", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 395, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 245, 158, 11))), 575, 255, 210, 32)
    $g.DrawString("📊 WHAT-IF SIMULATION", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 251, 191, 36))), 590, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 239, 68, 68))), 800, 255, 220, 32)
    $g.DrawString("🚨 DETENTION PREVENTION", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 113, 113))), 815, 262)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-WorkBadgePng {
    param($outPath)
    $w = 600; $h = 600
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 10, 16, 32),
        [System.Drawing.Color]::FromArgb(255, 3, 5, 10)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 16, 185, 129), 4)
    $g.DrawRectangle($borderPen, 16, 16, $w - 32, $h - 32)

    # Clipboard Base
    $boardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))
    $g.FillRectangle($boardBrush, 155, 75, 290, 340)

    # Paper
    $g.FillRectangle([System.Drawing.Brushes]::White, 175, 100, 250, 290)

    # Paper Top
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 175, 100, 250, 40)
    
    $fontFamily = "Segoe UI"
    $fontHead = New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ATTENDANCE REGISTER", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 190, 112)

    # Checkmarks on sheet
    $fontRow = New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 190, 160, 18, 18)
    $g.DrawString("Lecture Attended", $fontRow, [System.Drawing.Brushes]::Black, 220, 158)
    $g.DrawString("✓ PRESENT", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 340, 160)

    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 59, 130, 246))), 190, 200, 18, 18)
    $g.DrawString("Safe Bunk Status", $fontRow, [System.Drawing.Brushes]::Black, 220, 198)
    $g.DrawString("+3 BUNKS", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 29, 78, 216))), 345, 200)

    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 190, 240, 18, 18)
    $g.DrawString("Detention Alert", $fontRow, [System.Drawing.Brushes]::Black, 220, 238)
    $g.DrawString("SAFE", $fontHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 185, 28, 28))), 360, 240)

    # Big 75% Badge Stamp
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 5, 150, 105))), 375, 310, 80, 80)
    $g.DrawEllipse((New-Object System.Drawing.Pen([System.Drawing.Color]::White, 3)), 375, 310, 80, 80)
    $fontBadgeNum = New-Object System.Drawing.Font ($fontFamily, [float]18, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("75%", $fontBadgeNum, [System.Drawing.Brushes]::White, 395, 336)

    # Wordmark
    $fontBadgeMain = New-Object System.Drawing.Font ($fontFamily, [float]24, [System.Drawing.FontStyle]::Bold)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(240, 15, 23, 42))), 100, 455, 400, 60)
    $g.DrawRectangle($borderPen, 100, 455, 400, 60)
    $g.DrawString("ATTENDANCE PRO", $fontBadgeMain, [System.Drawing.Brushes]::White, 180, 468)

    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]11, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ROLL CALL & BUNK CALCULATOR", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 195, 535)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

function Render-StudentTeacherPng {
    param($outPath)
    $w = 1200; $h = 360
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bgBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
        (New-Object System.Drawing.PointF 0, 0),
        (New-Object System.Drawing.PointF $w, $h),
        [System.Drawing.Color]::FromArgb(255, 8, 14, 29),
        [System.Drawing.Color]::FromArgb(255, 5, 8, 17)
    )
    $g.FillRectangle($bgBrush, 0, 0, $w, $h)

    $borderPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(220, 56, 189, 248), 2.5)
    $g.DrawRectangle($borderPen, 6, 6, $w - 12, $h - 12)

    # Left Frame
    $frameBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
    $g.FillRectangle($frameBrush, 60, 45, 280, 270)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 51, 65, 85), 2)), 60, 45, 280, 270)

    $fontFamily = "Segoe UI"
    $fontHeader = New-Object System.Drawing.Font ($fontFamily, [float]10.5, [System.Drawing.FontStyle]::Bold)
    $fontBtn = New-Object System.Drawing.Font ($fontFamily, [float]9, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("👨‍🏫 TEACHER 1-TAP ROLL CALL", $fontHeader, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 80, 65)

    # All Present button
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 95, 70))), 80, 95, 110, 26)
    $g.DrawString("✓ ALL PRESENT", $fontBtn, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 110, 231, 183))), 90, 101)

    # All Absent button
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 127, 29, 29))), 200, 95, 110, 26)
    $g.DrawString("✗ ALL ABSENT", $fontBtn, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 252, 165, 165))), 215, 101)

    # Student row
    $g.DrawString("Roll: 1MS21CS001", (New-Object System.Drawing.Font ($fontFamily, [float]9.5, [System.Drawing.FontStyle]::Bold)), [System.Drawing.Brushes]::White, 80, 138)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 220, 134, 90, 22)
    $g.DrawString("ATTENDED +1", $fontBtn, [System.Drawing.Brushes]::White, 230, 139)

    $g.DrawLine((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 51, 65, 85), 1)), 80, 175, 310, 175)

    $g.DrawString("👨‍🎓 STUDENT BUNK METER", $fontHeader, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 80, 195)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))), 80, 225, 240, 28)
    $g.DrawString("🛡 4 CLASSES SAFE TO BUNK", $fontBtn, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 167, 243, 208))), 115, 232)
    $g.DrawString("75% Criteria Target: 82% Eligible", (New-Object System.Drawing.Font ($fontFamily, [float]9, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 80, 268)

    # Right Text
    $fontTitle = New-Object System.Drawing.Font ($fontFamily, [float]58, [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font ($fontFamily, [float]12, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("COLLEGE ROLL CALL", $fontTitle, [System.Drawing.Brushes]::White, 385, 95)
    $g.DrawString("STUDENT USN ROSTER • LECTURE ATTENDANCE • DETENTION PREVENTION", $fontSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 390, 215)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 56, 189, 248))), 390, 255, 190, 32)
    $g.DrawString("📋 ENTER NAME & USN", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 405, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 16, 185, 129))), 595, 255, 190, 32)
    $g.DrawString("✓ PRESENT / ABSENT", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 610, 262)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40, 239, 68, 68))), 800, 255, 190, 32)
    $g.DrawString("⚠ SHORTAGE NOTICE", (New-Object System.Drawing.Font ($fontFamily, [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 113, 113))), 815, 262)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

Render-RollCallRegisterPng "D:\app\logo\attendance-rollcall-register.png"
Render-GaugeMeterPng "D:\app\logo\attendance-75-gauge-meter.png"
Render-WorkBadgePng "D:\app\logo\attendance-work-badge-icon.png"
Render-StudentTeacherPng "D:\app\logo\attendance-work-student-teacher.png"

Write-Output "Successfully rendered all 4 work-based PNG picture files into D:\app\logo!"
