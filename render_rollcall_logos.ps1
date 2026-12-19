Add-Type -AssemblyName System.Drawing

$logsDir = "D:\app\logs"
$logoDir = "D:\app\logo"

if (!(Test-Path $logsDir)) { New-Item -ItemType Directory -Path $logsDir -Force }
if (!(Test-Path $logoDir)) { New-Item -ItemType Directory -Path $logoDir -Force }

# -------------------------------------------------------------
# 1. ROLL CALL REGISTER LEDGER (rollcall-register-ledger)
# -------------------------------------------------------------
function Generate-Svg-RegisterLedger {
    return @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a0f1d"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="50%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="50%" stop-color="#eab308"/>
      <stop offset="100%" stop-color="#ca8a04"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#000000" flood-opacity="0.6"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="800" height="800" fill="url(#bg)"/>
  <rect x="24" y="24" width="752" height="752" rx="36" fill="none" stroke="#1e293b" stroke-width="3"/>
  <circle cx="400" cy="400" r="340" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="8 8" opacity="0.3"/>

  <!-- Clipboard Board Frame -->
  <g filter="url(#shadow)">
    <rect x="160" y="80" width="480" height="620" rx="28" fill="#1e293b" stroke="#475569" stroke-width="4"/>
    <rect x="180" y="110" width="440" height="570" rx="16" fill="#ffffff"/>
    
    <!-- Top Clamp / Clip -->
    <path d="M 320 60 L 480 60 L 470 120 L 330 120 Z" fill="#334155" stroke="#64748b" stroke-width="3"/>
    <rect x="350" y="50" width="100" height="20" rx="10" fill="#0f172a"/>
    <circle cx="400" cy="80" r="12" fill="#94a3b8"/>
    <circle cx="400" cy="80" r="6" fill="#1e293b"/>

    <!-- Paper Header -->
    <rect x="180" y="125" width="440" height="60" fill="#0f172a"/>
    <text x="210" y="162" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#38bdf8" letter-spacing="2">ROLL CALL REGISTER</text>
    <rect x="490" y="142" width="110" height="28" rx="14" fill="#10b981"/>
    <text x="545" y="161" font-family="'Segoe UI', Roboto, sans-serif" font-weight="800" font-size="12" fill="#ffffff" text-anchor="middle">ACTIVE CLASS</text>

    <!-- Column Headers -->
    <rect x="195" y="200" width="410" height="30" rx="6" fill="#f1f5f9"/>
    <text x="210" y="220" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#64748b">ROLL / USN</text>
    <text x="320" y="220" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#64748b">STUDENT NAME</text>
    <text x="535" y="220" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#64748b">ATTENDANCE</text>

    <!-- Student Row 1 (Present) -->
    <rect x="195" y="245" width="410" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="205" y="255" width="30" height="28" rx="6" fill="#e0f2fe"/>
    <text x="220" y="274" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="14" fill="#0284c7" text-anchor="middle">01</text>
    <text x="245" y="274" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#0f172a">Aarav Sharma (1MS21CS001)</text>
    <circle cx="560" cy="269" r="14" fill="#10b981"/>
    <path d="M 553 269 L 558 274 L 568 263" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Student Row 2 (Present) -->
    <rect x="195" y="305" width="410" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="205" y="315" width="30" height="28" rx="6" fill="#e0f2fe"/>
    <text x="220" y="334" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="14" fill="#0284c7" text-anchor="middle">02</text>
    <text x="245" y="334" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#0f172a">Ananya Verma (1MS21CS002)</text>
    <circle cx="560" cy="329" r="14" fill="#10b981"/>
    <path d="M 553 329 L 558 334 L 568 323" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Student Row 3 (Absent) -->
    <rect x="195" y="365" width="410" height="48" rx="8" fill="#fef2f2" stroke="#fecaca" stroke-width="1.5"/>
    <rect x="205" y="375" width="30" height="28" rx="6" fill="#fee2e2"/>
    <text x="220" y="394" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="14" fill="#dc2626" text-anchor="middle">03</text>
    <text x="245" y="394" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#991b1b">Dev Patel (1MS21CS003)</text>
    <circle cx="560" cy="389" r="14" fill="#ef4444"/>
    <path d="M 554 383 L 566 395 M 566 383 L 554 395" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>

    <!-- Student Row 4 (Present) -->
    <rect x="195" y="425" width="410" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="205" y="435" width="30" height="28" rx="6" fill="#e0f2fe"/>
    <text x="220" y="454" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="14" fill="#0284c7" text-anchor="middle">04</text>
    <text x="245" y="454" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#0f172a">Ishita Sen (1MS21CS004)</text>
    <circle cx="560" cy="449" r="14" fill="#10b981"/>
    <path d="M 553 449 L 558 454 L 568 443" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Student Row 5 (Present) -->
    <rect x="195" y="485" width="410" height="48" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <rect x="205" y="495" width="30" height="28" rx="6" fill="#e0f2fe"/>
    <text x="220" y="514" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="14" fill="#0284c7" text-anchor="middle">05</text>
    <text x="245" y="514" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#0f172a">Karthik Raja (1MS21CS005)</text>
    <circle cx="560" cy="509" r="14" fill="#10b981"/>
    <path d="M 553 509 L 558 514 L 568 503" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- Roll Call Summary Bar -->
    <rect x="195" y="550" width="410" height="65" rx="12" fill="#0f172a"/>
    <text x="215" y="580" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="13" fill="#94a3b8">PRESENT: <tspan fill="#34d399" font-weight="900">4 / 5 (80%)</tspan></text>
    <text x="215" y="602" font-family="'Segoe UI', sans-serif" font-weight="600" font-size="11" fill="#38bdf8">TARGET THRESHOLD: 75% SAFE</text>
    <rect x="475" y="562" width="115" height="40" rx="8" fill="#10b981"/>
    <text x="532" y="588" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="13" fill="#ffffff" text-anchor="middle">VERIFIED ✓</text>

    <!-- Teacher's Pen / Stylus -->
    <g transform="translate(620, 240) rotate(32)">
      <rect x="0" y="0" width="22" height="260" rx="8" fill="#2563eb" stroke="#1d4ed8" stroke-width="2"/>
      <polygon points="0,260 22,260 11,295" fill="#e2e8f0"/>
      <polygon points="7,285 15,285 11,295" fill="#0f172a"/>
      <rect x="0" y="30" width="22" height="15" fill="url(#goldGrad)"/>
      <path d="M 0 50 L -8 50 L -8 110 L 0 110" stroke="url(#goldGrad)" stroke-width="4" fill="none"/>
    </g>

    <!-- Bottom App Title Banner -->
    <text x="400" y="745" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="34" fill="#ffffff" text-anchor="middle" letter-spacing="4">ROLL CALL <tspan fill="#10b981">REGISTER</tspan></text>
  </g>
</svg>
'@
}

# -------------------------------------------------------------
# 2. 1-TAP QUICK ROLL CALL BADGE (rollcall-quick-tap)
# -------------------------------------------------------------
function Generate-Svg-QuickTap {
    return @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="50%" stop-color="#0b132b"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="greenBtn" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="redBtn" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f87171"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
    <filter id="glowGreen" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="0" stdDeviation="14" flood-color="#10b981" flood-opacity="0.8"/>
    </filter>
  </defs>

  <rect width="800" height="800" fill="url(#bg2)"/>
  
  <!-- Outer Modern Shield Squircle -->
  <rect x="40" y="40" width="720" height="720" rx="90" fill="none" stroke="#38bdf8" stroke-width="4" stroke-opacity="0.4"/>
  <rect x="55" y="55" width="690" height="690" rx="80" fill="none" stroke="#10b981" stroke-width="1.5" stroke-dasharray="12 12" stroke-opacity="0.5"/>

  <!-- Speaker / Call Megaphone Symbol -->
  <g transform="translate(400, 140)">
    <circle cx="0" cy="0" r="48" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <path d="M -16 -12 L -6 -12 L 8 -24 L 8 24 L -6 12 L -16 12 Z" fill="#38bdf8"/>
    <path d="M 16 -16 Q 26 0 16 16" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M 23 -24 Q 38 0 23 24" fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round"/>
  </g>

  <text x="400" y="235" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="28" fill="#ffffff" text-anchor="middle" letter-spacing="3">TAKING ROLL CALL</text>
  <text x="400" y="265" font-family="'Segoe UI', sans-serif" font-weight="600" font-size="14" fill="#38bdf8" text-anchor="middle">AUTOMATED 1-TAP STUDENT USN CHECK</text>

  <!-- Active Roll Call Card -->
  <g transform="translate(130, 290)">
    <rect x="0" y="0" width="540" height="240" rx="24" fill="url(#cardGrad)" stroke="#38bdf8" stroke-width="2.5"/>
    
    <!-- Top badge -->
    <rect x="25" y="25" width="130" height="34" rx="17" fill="#0284c7"/>
    <text x="90" y="48" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="14" fill="#ffffff" text-anchor="middle">ROLL # 24</text>
    
    <text x="490" y="48" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="15" fill="#94a3b8" text-anchor="end">STATUS: CALLING...</text>

    <!-- Student Name & USN -->
    <text x="25" y="105" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="28" fill="#ffffff">ROHAN SHARMA</text>
    <text x="25" y="135" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="16" fill="#38bdf8">USN: 1MS21CS024 &bull; CSE DEPT</text>

    <!-- Dual 1-Tap Buttons: Present vs Absent -->
    <!-- Present Button -->
    <g transform="translate(25, 155)" filter="url(#glowGreen)">
      <rect x="0" y="0" width="230" height="60" rx="16" fill="url(#greenBtn)"/>
      <path d="M 30 30 L 42 42 L 66 18" fill="none" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="135" y="38" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle">PRESENT (P)</text>
    </g>

    <!-- Absent Button -->
    <g transform="translate(285, 155)">
      <rect x="0" y="0" width="230" height="60" rx="16" fill="url(#redBtn)"/>
      <path d="M 32 20 L 52 40 M 52 20 L 32 40" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round"/>
      <text x="135" y="38" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="18" fill="#ffffff" text-anchor="middle">ABSENT (A)</text>
    </g>
  </g>

  <!-- Live Counter Pills -->
  <g transform="translate(130, 560)">
    <rect x="0" y="0" width="165" height="65" rx="16" fill="#1e293b" stroke="#334155" stroke-width="2"/>
    <text x="82" y="28" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="11" fill="#94a3b8" text-anchor="middle">TOTAL STUDENTS</text>
    <text x="82" y="54" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="22" fill="#ffffff" text-anchor="middle">60</text>

    <rect x="187" y="0" width="165" height="65" rx="16" fill="#064e3b" stroke="#059669" stroke-width="2"/>
    <text x="270" y="28" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="11" fill="#6ee7b7" text-anchor="middle">PRESENT</text>
    <text x="270" y="54" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="22" fill="#34d399" text-anchor="middle">48 (80%)</text>

    <rect x="375" y="0" width="165" height="65" rx="16" fill="#7f1d1d" stroke="#dc2626" stroke-width="2"/>
    <text x="457" y="28" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="11" fill="#fca5a5" text-anchor="middle">ABSENT</text>
    <text x="457" y="54" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="22" fill="#f87171" text-anchor="middle">12</text>
  </g>

  <!-- Bottom Brand Title -->
  <text x="400" y="690" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="34" fill="#ffffff" text-anchor="middle" letter-spacing="4">1-TAP <tspan fill="#34d399">ROLL CALL</tspan></text>
  <text x="400" y="720" font-family="'Segoe UI', sans-serif" font-weight="600" font-size="14" fill="#94a3b8" text-anchor="middle" letter-spacing="2">FAST TEACHER ATTENDANCE SYSTEM</text>
</svg>
'@
}

# -------------------------------------------------------------
# 3. ROLL CALL PODIUM & BRASS BELL CREST (rollcall-podium-bell)
# -------------------------------------------------------------
function Generate-Svg-PodiumBell {
    return @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="60%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <linearGradient id="bellGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="30%" stop-color="#eab308"/>
      <stop offset="70%" stop-color="#ca8a04"/>
      <stop offset="100%" stop-color="#854d0e"/>
    </linearGradient>
    <linearGradient id="blueCrest" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>

  <rect width="800" height="800" fill="url(#bg3)"/>

  <!-- University Circular Emblem Outer Rings -->
  <circle cx="400" cy="380" r="320" fill="none" stroke="url(#bellGold)" stroke-width="6"/>
  <circle cx="400" cy="380" r="300" fill="#0f172a" stroke="#334155" stroke-width="2"/>
  <circle cx="400" cy="380" r="230" fill="#020617" stroke="url(#bellGold)" stroke-width="3" stroke-dasharray="6 4"/>

  <!-- Circular Text Arc Placeholder Effect -->
  <g fill="url(#bellGold)" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="19" letter-spacing="5">
    <text x="400" y="125" text-anchor="middle">&bull; OFFICIAL COLLEGE ROLL CALL &bull;</text>
  </g>

  <!-- Central Bell & Register Shield -->
  <g transform="translate(400, 360)">
    <!-- Laurel Wreath Leaves (Left) -->
    <g fill="url(#bellGold)" opacity="0.85">
      <path d="M -150 -60 Q -180 -100 -160 -120 Q -140 -90 -150 -60 Z"/>
      <path d="M -170 0 Q -210 -20 -190 -50 Q -160 -20 -170 0 Z"/>
      <path d="M -170 60 Q -200 60 -190 20 Q -150 40 -170 60 Z"/>
      <path d="M -150 120 Q -170 140 -160 90 Q -130 100 -150 120 Z"/>
      <!-- Right -->
      <path d="M 150 -60 Q 180 -100 160 -120 Q 140 -90 150 -60 Z"/>
      <path d="M 170 0 Q 210 -20 190 -50 Q 160 -20 170 0 Z"/>
      <path d="M 170 60 Q 200 60 190 20 Q 150 40 170 60 Z"/>
      <path d="M 150 120 Q 170 140 160 90 Q 130 100 150 120 Z"/>
    </g>

    <!-- Open Roster Book / Ledger -->
    <path d="M -120 70 Q -60 50 0 65 Q 60 50 120 70 L 110 130 Q 60 110 0 125 Q -60 110 -110 130 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="3"/>
    <!-- Book lines and checks -->
    <line x1="-90" y1="85" x2="-20" y2="85" stroke="#334155" stroke-width="3"/>
    <line x1="-90" y1="102" x2="-35" y2="102" stroke="#334155" stroke-width="3"/>
    <path d="M -15 80 L -8 88 L 0 74" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
    
    <line x1="20" y1="85" x2="90" y2="85" stroke="#334155" stroke-width="3"/>
    <line x1="20" y1="102" x2="75" y2="102" stroke="#334155" stroke-width="3"/>
    <path d="M 95 80 L 102 88 L 110 74" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>

    <!-- Roll Call Bell (Golden Brass Bell) -->
    <!-- Bell handle -->
    <rect x="-8" y="-140" width="16" height="50" rx="8" fill="url(#bellGold)" stroke="#78350f" stroke-width="1.5"/>
    <circle cx="0" cy="-145" r="16" fill="url(#bellGold)" stroke="#78350f" stroke-width="2"/>
    <!-- Bell body -->
    <path d="M -18 -90 C -18 -40 -65 -20 -75 25 L 75 25 C 65 -20 18 -40 18 -90 Z" fill="url(#bellGold)" stroke="#78350f" stroke-width="3"/>
    <!-- Bell bottom lip -->
    <ellipse cx="0" cy="25" rx="85" ry="16" fill="url(#bellGold)" stroke="#78350f" stroke-width="2.5"/>
    <!-- Clapper / ringer -->
    <circle cx="0" cy="42" r="14" fill="#ca8a04" stroke="#78350f" stroke-width="2"/>

    <!-- Bell Soundwaves (Ring ring / calling out roll) -->
    <path d="M -95 -20 Q -120 0 -95 20" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
    <path d="M -115 -35 Q -150 0 -115 35" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
    <path d="M 95 -20 Q 120 0 95 20" fill="none" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
    <path d="M 115 -35 Q 150 0 115 35" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round"/>
  </g>

  <!-- Banner Ribbon Across Bottom -->
  <g transform="translate(400, 600)">
    <path d="M -260 0 L -210 -25 L 210 -25 L 260 0 L 210 25 L -210 25 Z" fill="#b45309"/>
    <path d="M -220 -20 L 220 -20 L 200 20 L -200 20 Z" fill="url(#bellGold)" stroke="#78350f" stroke-width="2"/>
    <text x="0" y="8" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="24" fill="#451a03" text-anchor="middle" letter-spacing="4">ROLL CALL MASTER</text>
  </g>

  <text x="400" y="730" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="16" fill="#94a3b8" text-anchor="middle" letter-spacing="3">VERIFIED STUDENT ATTENDANCE REGISTER</text>
</svg>
'@
}

# -------------------------------------------------------------
# 4. ROLL CALL CHECKLIST SHIELD (rollcall-checklist-shield)
# -------------------------------------------------------------
function Generate-Svg-ChecklistShield {
    return @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <linearGradient id="shieldBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#020617"/>
    </linearGradient>
    <linearGradient id="shieldBorder" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#eab308"/>
    </linearGradient>
  </defs>

  <rect width="800" height="800" fill="#030712"/>

  <!-- Big App Squircle -->
  <rect x="70" y="70" width="660" height="660" rx="140" fill="url(#shieldBg)" stroke="url(#shieldBorder)" stroke-width="6"/>

  <!-- Checklist Paper / Pad -->
  <g transform="translate(400, 340)">
    <rect x="-180" y="-180" width="360" height="380" rx="20" fill="#ffffff" stroke="#cbd5e1" stroke-width="4"/>
    
    <!-- Pad Top Clamp -->
    <rect x="-80" y="-205" width="160" height="40" rx="10" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
    <circle cx="0" cy="-185" r="10" fill="#e2e8f0"/>
    <circle cx="0" cy="-185" r="5" fill="#0f172a"/>

    <!-- Pad Title -->
    <rect x="-180" y="-140" width="360" height="40" fill="#0284c7"/>
    <text x="0" y="-115" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="16" fill="#ffffff" text-anchor="middle" letter-spacing="2">ROLL CALL CHECKLIST</text>

    <!-- Checklist Item 1 -->
    <circle cx="-135" cy="-60" r="15" fill="#10b981"/>
    <path d="M -142 -60 L -138 -55 L -128 -65" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="-105" y="-55" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="16" fill="#0f172a">Roll #01 : Present</text>
    <line x1="-105" y1="-45" x2="140" y2="-45" stroke="#e2e8f0" stroke-width="2"/>

    <!-- Checklist Item 2 -->
    <circle cx="-135" cy="-10" r="15" fill="#10b981"/>
    <path d="M -142 -10 L -138 -5 L -128 -15" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="-105" y="-5" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="16" fill="#0f172a">Roll #02 : Present</text>
    <line x1="-105" y1="5" x2="140" y2="5" stroke="#e2e8f0" stroke-width="2"/>

    <!-- Checklist Item 3 -->
    <circle cx="-135" cy="40" r="15" fill="#ef4444"/>
    <path d="M -141 34 L -129 46 M -129 34 L -141 46" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    <text x="-105" y="45" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="16" fill="#dc2626">Roll #03 : Absent</text>
    <line x1="-105" y1="55" x2="140" y2="55" stroke="#e2e8f0" stroke-width="2"/>

    <!-- Checklist Item 4 -->
    <circle cx="-135" cy="90" r="15" fill="#10b981"/>
    <path d="M -142 90 L -138 95 L -128 85" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="-105" y="95" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="16" fill="#0f172a">Roll #04 : Present</text>
    <line x1="-105" y1="105" x2="140" y2="105" stroke="#e2e8f0" stroke-width="2"/>

    <!-- Big Circular Gold Seal -->
    <g transform="translate(110, 130)">
      <circle cx="0" cy="0" r="48" fill="url(#gold)" stroke="#ca8a04" stroke-width="4"/>
      <circle cx="0" cy="0" r="40" fill="none" stroke="#854d0e" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="0" y="-8" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="16" fill="#78350f" text-anchor="middle">75%+</text>
      <text x="0" y="10" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="9" fill="#78350f" text-anchor="middle">SAFE BUNK</text>
      <text x="0" y="24" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="10" fill="#15803d" text-anchor="middle">ELIGIBLE ✓</text>
    </g>
  </g>

  <!-- Big App Wordmark -->
  <text x="400" y="620" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="44" fill="#ffffff" text-anchor="middle" letter-spacing="6">ROLL CALL</text>
  <text x="400" y="655" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="16" fill="#38bdf8" text-anchor="middle" letter-spacing="3">ATTENDANCE PRO</text>
</svg>
'@
}

# -------------------------------------------------------------
# 5. ROLL CALL HORIZONTAL BRAND BANNER (rollcall-brand-banner)
# -------------------------------------------------------------
function Generate-Svg-BrandBanner {
    return @'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 450" width="100%" height="100%">
  <defs>
    <linearGradient id="bannerBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#020617"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#030712"/>
    </linearGradient>
    <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#818cf8"/>
    </linearGradient>
    <linearGradient id="btnP" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="450" fill="url(#bannerBg)"/>
  <rect x="15" y="15" width="1170" height="420" rx="30" fill="none" stroke="#1e293b" stroke-width="2.5"/>

  <!-- Left Icon Emblem: Roll Call Clipboard with Bell -->
  <g transform="translate(80, 55)">
    <!-- Board -->
    <rect x="0" y="20" width="240" height="300" rx="22" fill="#1e293b" stroke="#475569" stroke-width="3"/>
    <rect x="15" y="40" width="210" height="260" rx="14" fill="#ffffff"/>
    
    <!-- Clamp -->
    <rect x="75" y="8" width="90" height="26" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
    <circle cx="120" cy="20" r="5" fill="#38bdf8"/>

    <!-- Paper Header -->
    <rect x="15" y="40" width="210" height="35" fill="#0284c7"/>
    <text x="120" y="63" font-family="'Segoe UI', sans-serif" font-weight="900" font-size="13" fill="#ffffff" text-anchor="middle" letter-spacing="1">ROLL CALL REGISTER</text>

    <!-- Checklist rows -->
    <!-- Row 1 -->
    <circle cx="38" cy="100" r="10" fill="#10b981"/>
    <path d="M 33 100 L 37 104 L 44 96" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <text x="58" y="104" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#0f172a">01. USN 001 - Present</text>

    <!-- Row 2 -->
    <circle cx="38" cy="135" r="10" fill="#10b981"/>
    <path d="M 33 135 L 37 139 L 44 131" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <text x="58" y="139" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#0f172a">02. USN 002 - Present</text>

    <!-- Row 3 -->
    <circle cx="38" cy="170" r="10" fill="#ef4444"/>
    <path d="M 34 166 L 42 174 M 42 166 L 34 174" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <text x="58" y="174" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#dc2626">03. USN 003 - Absent</text>

    <!-- Row 4 -->
    <circle cx="38" cy="205" r="10" fill="#10b981"/>
    <path d="M 33 205 L 37 209 L 44 201" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
    <text x="58" y="209" font-family="'Segoe UI', sans-serif" font-weight="700" font-size="12" fill="#0f172a">04. USN 004 - Present</text>

    <!-- Bottom verification tag -->
    <rect x="25" y="238" width="190" height="42" rx="10" fill="#0f172a"/>
    <text x="120" y="264" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="12" fill="#34d399" text-anchor="middle">CLASS ATTENDANCE: 75%+</text>
  </g>

  <!-- Right Side: Big Typography & Taglines -->
  <g transform="translate(380, 80)">
    <!-- Pill Header -->
    <rect x="0" y="0" width="220" height="34" rx="17" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
    <circle cx="18" cy="17" r="6" fill="#10b981"/>
    <text x="35" y="22" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="12" fill="#38bdf8" letter-spacing="1">STUDENT ROLL CALL</text>

    <!-- Main Title -->
    <text x="0" y="110" font-family="'Segoe UI', Roboto, sans-serif" font-weight="900" font-size="68" fill="#ffffff" letter-spacing="3">ROLL <tspan fill="url(#logoGrad)">CALL</tspan></text>
    
    <!-- Subtitle -->
    <text x="0" y="155" font-family="'Segoe UI', Roboto, sans-serif" font-weight="700" font-size="22" fill="#94a3b8">Smart Student USN Register &amp; Attendance Radar</text>

    <!-- Feature Badges -->
    <g transform="translate(0, 185)">
      <!-- Badge 1 -->
      <rect x="0" y="0" width="200" height="42" rx="10" fill="#064e3b" stroke="#10b981" stroke-width="1.5"/>
      <text x="100" y="26" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#6ee7b7" text-anchor="middle">✓ 1-Tap Quick Roll Call</text>

      <!-- Badge 2 -->
      <rect x="215" y="0" width="220" height="42" rx="10" fill="#172554" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="325" y="26" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#93c5fd" text-anchor="middle">📋 USN &amp; Name Roster</text>

      <!-- Badge 3 -->
      <rect x="450" y="0" width="210" height="42" rx="10" fill="#312e81" stroke="#818cf8" stroke-width="1.5"/>
      <text x="555" y="26" font-family="'Segoe UI', sans-serif" font-weight="800" font-size="13" fill="#c7d2fe" text-anchor="middle">🎯 75% Detention Radar</text>
    </g>

    <!-- Quick action indicator -->
    <text x="0" y="270" font-family="'Segoe UI', sans-serif" font-weight="600" font-size="14" fill="#64748b">Instant Absentee Tracking &bull; Safe Bunk Calculator &bull; Excel/CSV Export</text>
  </g>
</svg>
'@
}

# -------------------------------------------------------------
# WRITE ALL SVGs TO BOTH D:\app\logs AND D:\app\logo
# -------------------------------------------------------------
$svg1 = Generate-Svg-RegisterLedger
$svg2 = Generate-Svg-QuickTap
$svg3 = Generate-Svg-PodiumBell
$svg4 = Generate-Svg-ChecklistShield
$svg5 = Generate-Svg-BrandBanner

$files = @{
    "rollcall-register-ledger.svg" = $svg1
    "rollcall-quick-tap.svg" = $svg2
    "rollcall-podium-bell.svg" = $svg3
    "rollcall-checklist-shield.svg" = $svg4
    "rollcall-brand-banner.svg" = $svg5
}

foreach ($item in $files.GetEnumerator()) {
    $pLogs = Join-Path $logsDir $item.Key
    $pLogo = Join-Path $logoDir $item.Key
    [System.IO.File]::WriteAllText($pLogs, $item.Value, [System.Text.Encoding]::UTF8)
    [System.IO.File]::WriteAllText($pLogo, $item.Value, [System.Text.Encoding]::UTF8)
    Write-Host "Wrote SVG: $pLogs"
}

# -------------------------------------------------------------
# RENDER HIGH-RESOLUTION PNGs FOR EACH USING System.Drawing
# -------------------------------------------------------------

# 1. Render Roll Call Ledger PNG (800x800)
function Render-Png-Ledger ($path) {
    $w = 800; $h = 800
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    # Background
    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 10, 15, 29))
    $g.FillRectangle($bg, 0, 0, $w, $h)

    # Frame
    $penFrame = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 30, 41, 59), 3)
    $g.DrawRectangle($penFrame, 24, 24, 752, 752)

    # Clipboard board
    $boardBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))
    $g.FillRectangle($boardBrush, 160, 80, 480, 600)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 71, 85, 105), 4)), 160, 80, 480, 600)

    # White Paper
    $g.FillRectangle([System.Drawing.Brushes]::White, 180, 110, 440, 550)

    # Top clamp
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 340, 60, 120, 40)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 390, 70, 20, 20)

    # Paper header
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 180, 110, 440, 50)
    
    $fHead = New-Object System.Drawing.Font("Segoe UI", [float]16, [System.Drawing.FontStyle]::Bold)
    $fSub = New-Object System.Drawing.Font("Segoe UI", [float]11, [System.Drawing.FontStyle]::Bold)
    $fRow = New-Object System.Drawing.Font("Segoe UI", [float]12, [System.Drawing.FontStyle]::Bold)
    $fTitle = New-Object System.Drawing.Font("Segoe UI", [float]26, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("ROLL CALL REGISTER", $fHead, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 200, 122)

    # Column bar
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 241, 245, 249))), 195, 175, 410, 30)
    $g.DrawString("ROLL / USN", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 100, 116, 139))), 205, 180)
    $g.DrawString("STUDENT NAME", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 100, 116, 139))), 310, 180)
    $g.DrawString("STATUS", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 100, 116, 139))), 530, 180)

    # Student rows
    $students = @(
        @{ num="01"; name="Aarav Sharma (1MS21CS001)"; pres=$true },
        @{ num="02"; name="Ananya Verma (1MS21CS002)"; pres=$true },
        @{ num="03"; name="Dev Patel (1MS21CS003)"; pres=$false },
        @{ num="04"; name="Ishita Sen (1MS21CS004)"; pres=$true },
        @{ num="05"; name="Karthik Raja (1MS21CS005)"; pres=$true }
    )

    $y = 220
    foreach ($s in $students) {
        $rowBg = if ($s.pres) { [System.Drawing.Color]::FromArgb(255, 248, 250, 252) } else { [System.Drawing.Color]::FromArgb(255, 254, 242, 242) }
        $g.FillRectangle((New-Object System.Drawing.SolidBrush($rowBg)), 195, $y, 410, 44)
        $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 226, 232, 240), 1)), 195, $y, 410, 44)

        $g.DrawString($s.num, $fRow, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 132, 199))), 205, ($y + 12))
        $nameColor = if ($s.pres) { [System.Drawing.Color]::FromArgb(255, 15, 23, 42) } else { [System.Drawing.Color]::FromArgb(255, 185, 28, 28) }
        $g.DrawString($s.name, $fRow, (New-Object System.Drawing.SolidBrush($nameColor)), 240, ($y + 12))

        if ($s.pres) {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 545, ($y + 8), 26, 26)
            $g.DrawString("✓", $fRow, [System.Drawing.Brushes]::White, 551, ($y + 10))
        } else {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 545, ($y + 8), 26, 26)
            $g.DrawString("✗", $fRow, [System.Drawing.Brushes]::White, 551, ($y + 10))
        }
        $y += 56
    }

    # Summary
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 195, 520, 410, 60)
    $g.DrawString("PRESENT: 4 / 5 (80%) - SAFE >75%", $fRow, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))), 210, 540)

    # Bottom Title
    $g.DrawString("ROLL CALL REGISTER", $fTitle, [System.Drawing.Brushes]::White, 205, 715)

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# 2. Render 1-Tap Quick Call PNG (800x800)
function Render-Png-QuickTap ($path) {
    $w = 800; $h = 800
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 6, 23))
    $g.FillRectangle($bg, 0, 0, $w, $h)

    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 3)
    $g.DrawRectangle($framePen, 40, 40, 720, 720)

    $fTitle = New-Object System.Drawing.Font("Segoe UI", [float]26, [System.Drawing.FontStyle]::Bold)
    $fSub = New-Object System.Drawing.Font("Segoe UI", [float]13, [System.Drawing.FontStyle]::Bold)
    $fCardName = New-Object System.Drawing.Font("Segoe UI", [float]22, [System.Drawing.FontStyle]::Bold)
    $fBtn = New-Object System.Drawing.Font("Segoe UI", [float]15, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("TAKING ROLL CALL", $fTitle, [System.Drawing.Brushes]::White, 245, 110)
    $g.DrawString("FAST 1-TAP STUDENT ATTENDANCE SYSTEM", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 220, 160)

    # Center Active Card
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))
    $g.FillRectangle($cardBg, 120, 220, 560, 280)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 56, 189, 248), 2.5)), 120, 220, 560, 280)

    # Roll # pill
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 132, 199))), 150, 250, 130, 36)
    $g.DrawString("ROLL # 24", $fSub, [System.Drawing.Brushes]::White, 175, 258)
    $g.DrawString("STATUS: CALLING...", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 480, 258)

    # Student Name
    $g.DrawString("ROHAN SHARMA", $fCardName, [System.Drawing.Brushes]::White, 150, 310)
    $g.DrawString("USN: 1MS21CS024 - COMPUTER SCIENCE", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 150, 355)

    # Present Button (Green)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 150, 405, 230, 65)
    $g.DrawString("✓ PRESENT (P)", $fBtn, [System.Drawing.Brushes]::White, 195, 425)

    # Absent Button (Red)
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 420, 405, 230, 65)
    $g.DrawString("✗ ABSENT (A)", $fBtn, [System.Drawing.Brushes]::White, 470, 425)

    # Summary Stats Pills
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 120, 540, 170, 75)
    $g.DrawString("TOTAL STUDENTS", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 140, 555)
    $g.DrawString("60", $fTitle, [System.Drawing.Brushes]::White, 180, 575)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))), 315, 540, 170, 75)
    $g.DrawString("PRESENT", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 110, 231, 183))), 360, 555)
    $g.DrawString("48 (80%)", $fTitle, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))), 335, 575)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 127, 29, 29))), 510, 540, 170, 75)
    $g.DrawString("ABSENT", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 252, 165, 165))), 560, 555)
    $g.DrawString("12", $fTitle, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 248, 113, 113))), 570, 575)

    # Bottom Title
    $g.DrawString("1-TAP ROLL CALL PRO", $fTitle, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))), 225, 660)

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# 3. Render Roll Call Bell Crest PNG (800x800)
function Render-Png-PodiumBell ($path) {
    $w = 800; $h = 800
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 6, 23))
    $g.FillRectangle($bg, 0, 0, $w, $h)

    # Outer circle
    $goldPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 234, 179, 8), 6)
    $g.DrawEllipse($goldPen, 80, 60, 640, 640)

    $innerPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 51, 65, 85), 2)
    $g.DrawEllipse($innerPen, 100, 80, 600, 600)

    $fTop = New-Object System.Drawing.Font("Segoe UI", [float]16, [System.Drawing.FontStyle]::Bold)
    $fTitle = New-Object System.Drawing.Font("Segoe UI", [float]26, [System.Drawing.FontStyle]::Bold)
    $fSub = New-Object System.Drawing.Font("Segoe UI", [float]13, [System.Drawing.FontStyle]::Bold)

    $g.DrawString("OFFICIAL COLLEGE ROLL CALL", $fTop, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 234, 179, 8))), 230, 110)

    # Bell Body
    $goldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 234, 179, 8))
    $darkGoldBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 202, 138, 4))
    
    # Handle
    $g.FillRectangle($goldBrush, 385, 180, 30, 60)
    $g.FillEllipse($goldBrush, 380, 160, 40, 40)

    # Bell flare
    $points = @(
        (New-Object System.Drawing.Point 370, 240),
        (New-Object System.Drawing.Point 430, 240),
        (New-Object System.Drawing.Point 500, 380),
        (New-Object System.Drawing.Point 300, 380)
    )
    $g.FillPolygon($goldBrush, $points)
    $g.FillEllipse($darkGoldBrush, 300, 365, 200, 45)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 161, 98, 7))), 385, 395, 30, 30)

    # Sound ripples
    $ripplePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 253, 224, 71), 4)
    $g.DrawArc($ripplePen, 240, 320, 60, 60, 120, 120)
    $g.DrawArc($ripplePen, 500, 320, 60, 60, 300, 120)

    # Ledger Book Under Bell
    $g.FillRectangle([System.Drawing.Brushes]::White, 260, 450, 280, 80)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 203, 213, 225), 2)), 260, 450, 280, 80)
    $g.DrawString("ROLL CALL ROSTER", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 325, 465)
    $g.DrawString("✓ 01 PRESENT   ✓ 02 PRESENT   ✗ 03 ABSENT", (New-Object System.Drawing.Font("Segoe UI", [float]9, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 275, 495)

    # Banner across
    $bannerBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 180, 83, 9))
    $g.FillRectangle($bannerBrush, 170, 560, 460, 60)
    $g.DrawString("ROLL CALL MASTER", $fTitle, [System.Drawing.Brushes]::White, 245, 570)

    $g.DrawString("DAILY ATTENDANCE VERIFICATION SYSTEM", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 240, 650)

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# 4. Render Roll Call Checklist Shield PNG (800x800)
function Render-Png-ChecklistShield ($path) {
    $w = 800; $h = 800
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 3, 7, 18))
    $g.FillRectangle($bg, 0, 0, $w, $h)

    # Squircle frame
    $cardBg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))
    $g.FillRectangle($cardBg, 70, 70, 660, 660)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 16, 185, 129), 5)), 70, 70, 660, 660)

    # Paper pad
    $g.FillRectangle([System.Drawing.Brushes]::White, 220, 160, 360, 380)
    $g.DrawRectangle((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 203, 213, 225), 3)), 220, 160, 360, 380)

    # Pad Clamp
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 320, 135, 160, 40)
    $g.FillEllipse([System.Drawing.Brushes]::White, 390, 145, 20, 20)

    # Header
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 132, 199))), 220, 180, 360, 40)
    $fSub = New-Object System.Drawing.Font("Segoe UI", [float]13, [System.Drawing.FontStyle]::Bold)
    $fItem = New-Object System.Drawing.Font("Segoe UI", [float]15, [System.Drawing.FontStyle]::Bold)
    $fTitle = New-Object System.Drawing.Font("Segoe UI", [float]30, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ROLL CALL CHECKLIST", $fSub, [System.Drawing.Brushes]::White, 310, 190)

    # Items
    $items = @(
        @{ t="Roll #01 : Present"; pres=$true },
        @{ t="Roll #02 : Present"; pres=$true },
        @{ t="Roll #03 : Absent"; pres=$false },
        @{ t="Roll #04 : Present"; pres=$true }
    )
    $y = 250
    foreach ($it in $items) {
        if ($it.pres) {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 260, $y, 24, 24)
            $g.DrawString("✓", $fSub, [System.Drawing.Brushes]::White, 266, ($y + 2))
            $g.DrawString($it.t, $fItem, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 300, ($y + 2))
        } else {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 260, $y, 24, 24)
            $g.DrawString("✗", $fSub, [System.Drawing.Brushes]::White, 266, ($y + 2))
            $g.DrawString($it.t, $fItem, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 38, 38))), 300, ($y + 2))
        }
        $y += 50
    }

    # Gold Seal
    $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 234, 179, 8))), 460, 420, 100, 100)
    $g.DrawEllipse((New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 161, 98, 7), 3)), 460, 420, 100, 100)
    $g.DrawString("75%+", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 120, 53, 15))), 490, 450)
    $g.DrawString("ELIGIBLE", (New-Object System.Drawing.Font("Segoe UI", [float]10, [System.Drawing.FontStyle]::Bold)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 21, 128, 61))), 480, 475)

    # Wordmark
    $g.DrawString("ROLL CALL", $fTitle, [System.Drawing.Brushes]::White, 280, 590)
    $g.DrawString("ATTENDANCE PRO SYSTEM", $fSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 295, 645)

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# 5. Render Roll Call Brand Banner PNG (1200x450)
function Render-Png-BrandBanner ($path) {
    $w = 1200; $h = 450
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 6, 23))
    $g.FillRectangle($bg, 0, 0, $w, $h)

    $framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 30, 41, 59), 2.5)
    $g.DrawRectangle($framePen, 15, 15, 1170, 420)

    # Left Icon: Roll Call Board
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))), 80, 75, 240, 300)
    $g.FillRectangle([System.Drawing.Brushes]::White, 95, 95, 210, 260)
    
    # Header on paper
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 2, 132, 199))), 95, 95, 210, 35)
    $fSmall = New-Object System.Drawing.Font("Segoe UI", [float]10, [System.Drawing.FontStyle]::Bold)
    $fRow = New-Object System.Drawing.Font("Segoe UI", [float]10, [System.Drawing.FontStyle]::Bold)
    $g.DrawString("ROLL CALL REGISTER", $fSmall, [System.Drawing.Brushes]::White, 135, 105)

    # Rows
    $rows = @(
        @{ t="01. USN 001 - Present"; pres=$true },
        @{ t="02. USN 002 - Present"; pres=$true },
        @{ t="03. USN 003 - Absent"; pres=$false },
        @{ t="04. USN 004 - Present"; pres=$true }
    )
    $ry = 145
    foreach ($r in $rows) {
        if ($r.pres) {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 16, 185, 129))), 110, $ry, 16, 16)
            $g.DrawString($r.t, $fRow, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 135, ($ry - 1))
        } else {
            $g.FillEllipse((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 239, 68, 68))), 110, $ry, 16, 16)
            $g.DrawString($r.t, $fRow, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 220, 38, 38))), 135, ($ry - 1))
        }
        $ry += 35
    }

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 15, 23, 42))), 105, 290, 190, 42)
    $g.DrawString("CLASS ATTENDANCE: 75%+", $fSmall, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 52, 211, 153))), 118, 303)

    # Right typography
    $fBannerTitle = New-Object System.Drawing.Font("Segoe UI", [float]48, [System.Drawing.FontStyle]::Bold)
    $fBannerSub = New-Object System.Drawing.Font("Segoe UI", [float]16, [System.Drawing.FontStyle]::Bold)
    $fBadge = New-Object System.Drawing.Font("Segoe UI", [float]11, [System.Drawing.FontStyle]::Bold)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 30, 41, 59))), 380, 80, 220, 34)
    $g.DrawString("STUDENT ROLL CALL", $fSmall, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 56, 189, 248))), 420, 88)

    $g.DrawString("ROLL CALL", $fBannerTitle, [System.Drawing.Brushes]::White, 375, 125)
    $g.DrawString("Smart Student USN Register & Attendance Radar", $fBannerSub, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 148, 163, 184))), 380, 215)

    # Badges
    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 6, 78, 59))), 380, 260, 200, 42)
    $g.DrawString("✓ 1-Tap Quick Roll Call", $fBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 110, 231, 183))), 415, 272)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 23, 37, 84))), 600, 260, 220, 42)
    $g.DrawString("📋 USN & Name Roster", $fBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 147, 197, 253))), 635, 272)

    $g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 49, 46, 129))), 840, 260, 210, 42)
    $g.DrawString("🎯 75% Detention Radar", $fBadge, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 199, 210, 254))), 875, 272)

    $g.DrawString("Instant Absentee Tracking &bull; Safe Bunk Calculator &bull; Excel/CSV Export", (New-Object System.Drawing.Font("Segoe UI", [float]11, [System.Drawing.FontStyle]::Regular)), (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 100, 116, 139))), 380, 335)

    $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
    $bmp.Dispose()
}

# Execute PNG Renders
Render-Png-Ledger (Join-Path $logsDir "rollcall-register-ledger.png")
Render-Png-Ledger (Join-Path $logoDir "rollcall-register-ledger.png")

Render-Png-QuickTap (Join-Path $logsDir "rollcall-quick-tap.png")
Render-Png-QuickTap (Join-Path $logoDir "rollcall-quick-tap.png")

Render-Png-PodiumBell (Join-Path $logsDir "rollcall-podium-bell.png")
Render-Png-PodiumBell (Join-Path $logoDir "rollcall-podium-bell.png")

Render-Png-ChecklistShield (Join-Path $logsDir "rollcall-checklist-shield.png")
Render-Png-ChecklistShield (Join-Path $logoDir "rollcall-checklist-shield.png")

Render-Png-BrandBanner (Join-Path $logsDir "rollcall-brand-banner.png")
Render-Png-BrandBanner (Join-Path $logoDir "rollcall-brand-banner.png")

Write-Host "All Roll Call PNGs rendered successfully!"
