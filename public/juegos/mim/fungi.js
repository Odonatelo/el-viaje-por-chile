
(() => {
  'use strict';

  // ---------- Embed mode & postMessage ----------
  const EMBED = new URLSearchParams(location.search).get('embed') === '1';
  if (EMBED) document.body.classList.add('embed');
  function emit(event, extra={}){
    try { window.parent.postMessage({ type:'fungi-game', event, ...extra }, '*'); } catch(e) {}
  }

  // ---------- SVG art engine (unique gradient IDs per instance) ----------
  let uidCounter = 0;
  const svg = (tpl) => tpl.replace(/__P__/g, 'p' + (++uidCounter));

  // Layered realistic forest scene (echoes the vertical structures of Sala Fungi)
  const SCENE = () => svg(`
  <svg class="scene" viewBox="0 0 440 440" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="__P__sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1d576b"/><stop offset=".38" stop-color="#5da39d"/>
        <stop offset=".72" stop-color="#c8dfb4"/><stop offset="1" stop-color="#f2dfb0"/>
      </linearGradient>
      <radialGradient id="__P__sun" cx=".7" cy=".16" r=".6">
        <stop offset="0" stop-color="#fff9d4" stop-opacity=".95"/>
        <stop offset=".3" stop-color="#ffe8a0" stop-opacity=".45"/>
        <stop offset="1" stop-color="#ffe8a0" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="__P__barkA" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#4b3422"/><stop offset=".35" stop-color="#7d5738"/>
        <stop offset=".7" stop-color="#5e4028"/><stop offset="1" stop-color="#3a281a"/>
      </linearGradient>
      <linearGradient id="__P__barkB" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#3c2a1d"/><stop offset=".45" stop-color="#6a4c32"/>
        <stop offset="1" stop-color="#2e2116"/>
      </linearGradient>
      <linearGradient id="__P__ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7eb45b"/><stop offset=".45" stop-color="#4f8b42"/>
        <stop offset="1" stop-color="#335f30"/>
      </linearGradient>
      <linearGradient id="__P__soil" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6b4a2c"/><stop offset=".5" stop-color="#4d3220"/>
        <stop offset="1" stop-color="#332014"/>
      </linearGradient>
      <linearGradient id="__P__log" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#9a7048"/><stop offset=".5" stop-color="#6d4b2d"/>
        <stop offset="1" stop-color="#422c1b"/>
      </linearGradient>
      <filter id="__P__blur"><feGaussianBlur stdDeviation="9"/></filter>
    </defs>
    <rect width="440" height="440" fill="url(#__P__sky)"/>
    <rect width="440" height="440" fill="url(#__P__sun)"/>
    <circle cx="308" cy="72" r="26" fill="#fff8cf" opacity=".85" filter="url(#__P__blur)"/>
    <!-- sunbeams -->
    <g opacity=".22" fill="#fff6c8">
      <polygon points="285,0 335,0 210,440 125,440"/>
      <polygon points="345,0 380,0 325,440 275,440"/>
      <polygon points="235,0 260,0 95,440 55,440"/>
    </g>
    <!-- distant vertical trunks -->
    <g opacity=".42" fill="#2c6865">
      <path d="M22 0 L48 0 L44 300 L18 300Z"/><path d="M110 0 L130 0 L134 298 L106 298Z"/>
      <path d="M196 0 L218 0 L222 295 L193 295Z"/><path d="M268 0 L286 0 L290 292 L264 292Z"/>
      <path d="M356 0 L382 0 L388 295 L350 295Z"/><path d="M414 0 L436 0 L440 290 L408 290Z"/>
    </g>
    <!-- canopy silhouettes -->
    <g fill="#27654c" opacity=".85">
      <circle cx="30" cy="30" r="62"/><circle cx="105" cy="12" r="58"/><circle cx="185" cy="20" r="52"/>
      <circle cx="270" cy="8" r="50"/><circle cx="355" cy="24" r="62"/><circle cx="430" cy="35" r="58"/>
    </g>
    <g fill="#3a8a56" opacity=".65">
      <circle cx="65" cy="62" r="38"/><circle cx="225" cy="45" r="34"/><circle cx="395" cy="55" r="40"/>
    </g>
    <!-- mist band -->
    <ellipse cx="220" cy="262" rx="260" ry="40" fill="#e5f2dc" opacity=".42" filter="url(#__P__blur)"/>
    <!-- main foreground trees with bark detail and moss -->
    <g>
      <path d="M36 0 Q52 140 46 310 L92 310 Q96 150 108 0Z" fill="url(#__P__barkA)"/>
      <g stroke="#3a2818" stroke-width="2" opacity=".5" fill="none">
        <path d="M56 10 Q62 120 58 290"/><path d="M74 0 Q80 130 72 295"/><path d="M92 20 Q88 160 84 280"/>
      </g>
      <path d="M46 210 Q64 198 92 214 L92 240 Q66 226 46 240Z" fill="#77b052" opacity=".8"/>
      <path d="M336 0 Q350 140 344 312 L398 312 Q400 150 414 0Z" fill="url(#__P__barkB)"/>
      <g stroke="#2b1d12" stroke-width="2" opacity=".55" fill="none">
        <path d="M358 8 Q366 130 360 290"/><path d="M378 0 Q382 140 376 296"/><path d="M396 24 Q392 160 388 280"/>
      </g>
      <path d="M344 185 Q370 172 398 190 L398 218 Q368 202 344 218Z" fill="#6ea64c" opacity=".75"/>
    </g>
    <!-- ground -->
    <path d="M0 298 Q80 272 165 292 T340 286 T440 296 L440 440 L0 440Z" fill="url(#__P__ground)"/>
    <path d="M0 300 Q90 278 170 296 T360 290 T440 298 L440 316 Q330 304 220 318 T0 312Z" fill="#9fd06e" opacity=".45"/>
    <!-- fallen mossy log -->
    <g>
      <path d="M18 320 Q120 300 215 322 L212 352 Q115 336 18 352Z" fill="url(#__P__log)"/>
      <ellipse cx="18" cy="336" rx="9" ry="16" fill="#c49a68" stroke="#6d4b2d" stroke-width="2"/>
      <path d="M40 316 Q95 304 150 314 L148 326 Q95 316 40 328Z" fill="#7ab658" opacity=".85"/>
      <path d="M160 318 Q190 314 210 324 L208 336 Q185 326 158 330Z" fill="#8cc663" opacity=".7"/>
    </g>
    <!-- ferns -->
    <g stroke="#2d6d3c" stroke-width="2.6" fill="#59a34d" stroke-linecap="round">
      <path d="M22 330 Q12 285 30 255" fill="none"/>
      <ellipse cx="16" cy="312" rx="11" ry="4" transform="rotate(-28 16 312)"/><ellipse cx="30" cy="304" rx="11" ry="4" transform="rotate(24 30 304)"/>
      <ellipse cx="15" cy="292" rx="10" ry="3.6" transform="rotate(-28 15 292)"/><ellipse cx="29" cy="284" rx="10" ry="3.6" transform="rotate(22 29 284)"/>
      <ellipse cx="19" cy="272" rx="8" ry="3" transform="rotate(-22 19 272)"/><ellipse cx="30" cy="264" rx="8" ry="3" transform="rotate(20 30 264)"/>
      <path d="M420 336 Q430 288 408 256" fill="none"/>
      <ellipse cx="424" cy="316" rx="11" ry="4" transform="rotate(28 424 316)"/><ellipse cx="409" cy="307" rx="11" ry="4" transform="rotate(-24 409 307)"/>
      <ellipse cx="425" cy="295" rx="10" ry="3.6" transform="rotate(26 425 295)"/><ellipse cx="410" cy="285" rx="10" ry="3.6" transform="rotate(-22 410 285)"/>
      <ellipse cx="420" cy="274" rx="8" ry="3" transform="rotate(20 420 274)"/><ellipse cx="408" cy="266" rx="8" ry="3" transform="rotate(-18 408 266)"/>
    </g>
    <!-- soil cross-section with glowing mycelium network -->
    <path d="M0 358 Q110 344 220 360 T440 352 L440 440 L0 440Z" fill="url(#__P__soil)"/>
    <g stroke="#e8d9a8" stroke-width="1.4" opacity=".48" fill="none" stroke-linecap="round">
      <path d="M110 360 Q130 382 165 390 T225 420"/><path d="M165 390 Q150 410 130 430"/>
      <path d="M225 420 Q265 408 295 430"/><path d="M295 400 Q320 390 350 412"/>
      <path d="M60 370 Q85 395 70 430"/><path d="M370 362 Q350 388 385 425"/>
      <path d="M205 368 Q210 390 225 420"/>
    </g>
    <g fill="#f6e7b8" opacity=".55">
      <circle cx="165" cy="390" r="2"/><circle cx="225" cy="420" r="2.2"/><circle cx="295" cy="400" r="1.8"/>
      <circle cx="130" cy="430" r="1.6"/><circle cx="350" cy="412" r="1.8"/><circle cx="70" cy="430" r="1.5"/>
    </g>
    <!-- small wild mushrooms in background -->
    <g>
      <path d="M124 336 L128 316 L134 316 L138 336Z" fill="#f4e6c6"/>
      <path d="M116 318 Q131 296 146 318Z" fill="#d9682e"/>
      <circle cx="126" cy="311" r="2" fill="#fff2d6"/><circle cx="136" cy="310" r="2.3" fill="#fff2d6"/>
      <path d="M310 334 L313 320 L318 320 L321 334Z" fill="#f4e6c6"/>
      <path d="M302 322 Q316 304 330 322Z" fill="#e2a13c"/>
    </g>
  </svg>`);

  // Hero mushroom cluster (detailed, colorful, shaded)
  const HERO = () => svg(`
  <svg viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="__P__capRed" cx=".35" cy=".25" r=".78">
        <stop offset="0" stop-color="#ff8a4c"/><stop offset=".45" stop-color="#e23b28"/>
        <stop offset="1" stop-color="#9e1c17"/>
      </radialGradient>
      <radialGradient id="__P__capGold" cx=".35" cy=".25" r=".8">
        <stop offset="0" stop-color="#ffdf7a"/><stop offset=".55" stop-color="#ed9c2c"/>
        <stop offset="1" stop-color="#b45f16"/>
      </radialGradient>
      <radialGradient id="__P__capCoral" cx=".35" cy=".25" r=".82">
        <stop offset="0" stop-color="#ffeab0"/><stop offset=".55" stop-color="#f2b45a"/>
        <stop offset="1" stop-color="#c8772e"/>
      </radialGradient>
      <linearGradient id="__P__stem" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#d8c8a4"/><stop offset=".4" stop-color="#fff9e6"/>
        <stop offset="1" stop-color="#c9b48e"/>
      </linearGradient>
      <filter id="__P__sh"><feGaussianBlur stdDeviation="4"/></filter>
    </defs>
    <!-- shadows -->
    <ellipse cx="130" cy="196" rx="92" ry="11" fill="#19351a" opacity=".38" filter="url(#__P__sh)"/>
    <!-- left golden mushroom -->
    <g>
      <path d="M64 178 Q60 152 62 136 L76 136 Q79 154 78 178Z" fill="url(#__P__stem)"/>
      <path d="M42 140 Q70 100 98 140 Q70 150 42 140Z" fill="url(#__P__capGold)"/>
      <path d="M44 139 Q70 147 96 139" stroke="#b97022" stroke-width="2" fill="none" opacity=".7"/>
      <ellipse cx="66" cy="125" rx="8" ry="3" fill="#fff4c8" opacity=".55" transform="rotate(-14 66 125)"/>
    </g>
    <!-- right coral mushroom -->
    <g>
      <path d="M178 180 Q174 158 178 144 L190 144 Q193 160 191 180Z" fill="url(#__P__stem)"/>
      <path d="M158 146 Q184 112 210 146 Q184 155 158 146Z" fill="url(#__P__capCoral)"/>
      <path d="M160 145 Q184 152 208 145" stroke="#b76e2a" stroke-width="2" fill="none" opacity=".65"/>
    </g>
    <!-- main red Amanita -->
    <g>
      <ellipse cx="130" cy="192" rx="26" ry="9" fill="#f4ead0" stroke="#cbb994" stroke-width="1.5"/>
      <path d="M114 186 Q110 140 114 105 L146 105 Q150 140 146 186 Q130 194 114 186Z" fill="url(#__P__stem)"/>
      <path d="M108 138 Q130 150 152 138 L150 130 Q130 140 110 130Z" fill="#f7efd8" stroke="#d5c29c" stroke-width="1.2"/>
      <g stroke="#d8c7a5" stroke-width="1" opacity=".65">
        <path d="M121 148 L120 182"/><path d="M138 148 L140 182"/>
      </g>
      <!-- gills -->
      <ellipse cx="130" cy="107" rx="54" ry="12" fill="#f6e8c8" stroke="#d9c49a" stroke-width="1.5"/>
      <g stroke="#d4bd92" stroke-width="1" opacity=".8">
        <path d="M84 107 L130 107"/><path d="M92 101 L130 107"/><path d="M92 113 L130 107"/>
        <path d="M105 98 L130 107"/><path d="M105 116 L130 107"/><path d="M176 107 L130 107"/>
        <path d="M168 101 L130 107"/><path d="M168 113 L130 107"/><path d="M155 98 L130 107"/><path d="M155 116 L130 107"/>
      </g>
      <!-- cap -->
      <path d="M74 106 Q78 52 130 34 Q182 52 186 106 Q158 117 130 116 Q102 117 74 106Z" fill="url(#__P__capRed)"/>
      <path d="M88 72 Q108 46 138 42" stroke="#ffb482" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/>
      <!-- white warts -->
      <g fill="#fff9e8" stroke="#e3d5ba" stroke-width="1">
        <ellipse cx="112" cy="60" rx="7" ry="5" transform="rotate(-12 112 60)"/>
        <ellipse cx="143" cy="52" rx="6" ry="4.5" transform="rotate(10 143 52)"/>
        <ellipse cx="95" cy="88" rx="6.5" ry="5" transform="rotate(-18 95 88)"/>
        <ellipse cx="130" cy="80" rx="8" ry="5.5"/>
        <ellipse cx="164" cy="78" rx="6.5" ry="5" transform="rotate(14 164 78)"/>
        <ellipse cx="116" cy="100" rx="5" ry="3.8"/>
        <ellipse cx="152" cy="99" rx="5.5" ry="4"/>
        <ellipse cx="172" cy="99" rx="4" ry="3"/>
        <ellipse cx="82" cy="102" rx="4" ry="3"/>
      </g>
    </g>
    <!-- small cream mushroom front -->
    <g>
      <path d="M96 192 L98 176 L104 176 L106 192Z" fill="#f3e7c8"/>
      <path d="M88 178 Q101 162 114 178 Q101 183 88 178Z" fill="#f7e2ad"/>
    </g>
  </svg>`);

  // ---------- Detailed species illustrations ----------
  const ART = {
    dihuene: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="__P__b" cx=".32" cy=".28" r=".75"><stop offset="0" stop-color="#ffd05a"/><stop offset=".55" stop-color="#f08c26"/><stop offset="1" stop-color="#c44e12"/></radialGradient>
        <linearGradient id="__P__w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5b3b22"/><stop offset=".5" stop-color="#8b5d37"/><stop offset="1" stop-color="#4a2f1b"/></linearGradient>
      </defs>
      <rect width="180" height="140" fill="#eef5e4"/>
      <circle cx="145" cy="30" r="40" fill="#f9e9b8" opacity=".65"/>
      <path d="M-6 36 Q60 20 186 44 L186 58 Q60 36 -6 52Z" fill="url(#__P__w)"/>
      <g fill="#3f7c46"><ellipse cx="40" cy="28" rx="14" ry="6" transform="rotate(-20 40 28)"/><ellipse cx="92" cy="24" rx="15" ry="6" transform="rotate(12 92 24)"/><ellipse cx="148" cy="32" rx="14" ry="6" transform="rotate(-12 148 32)"/></g>
      <g stroke="#5c3c22" stroke-width="3"><path d="M52 42 L48 66"/><path d="M104 42 L108 58"/><path d="M142 48 L138 76"/></g>
      <g fill="url(#__P__b)" stroke="#b34a12" stroke-width="1.2">
        <circle cx="48" cy="76" r="15"/><circle cx="66" cy="84" r="13"/><circle cx="55" cy="98" r="11"/>
        <circle cx="108" cy="72" r="14"/><circle cx="122" cy="84" r="12"/><circle cx="99" cy="88" r="11"/>
        <circle cx="138" cy="88" r="15"/><circle cx="152" cy="100" r="12"/><circle cx="128" cy="106" r="11"/>
      </g>
      <g fill="#ffe49a" opacity=".7">
        <circle cx="43" cy="70" r="3"/><circle cx="103" cy="66" r="3"/><circle cx="133" cy="82" r="3.5"/>
        <circle cx="62" cy="80" r="2.5"/><circle cx="118" cy="80" r="2.5"/><circle cx="148" cy="95" r="2.5"/>
      </g>
      <g fill="#a13e0c" opacity=".45"><circle cx="53" cy="80" r="2"/><circle cx="112" cy="76" r="2"/><circle cx="142" cy="92" r="2"/></g>
    </svg>`),

    gargal: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="__P__f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8bba2"/><stop offset=".55" stop-color="#8e8068"/><stop offset="1" stop-color="#5b4e3d"/></linearGradient>
        <linearGradient id="__P__tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3423"/><stop offset=".5" stop-color="#755337"/><stop offset="1" stop-color="#3e2a1b"/></linearGradient>
      </defs>
      <rect width="180" height="140" fill="#eaf1e6"/>
      <path d="M126 0 L156 0 L150 140 L118 140Z" fill="url(#__P__tr)"/>
      <path d="M0 118 Q90 108 180 120 L180 140 L0 140Z" fill="#5c8a48"/>
      <ellipse cx="76" cy="122" rx="62" ry="10" fill="#2f4b2b" opacity=".3"/>
      <g stroke="#6e624e" stroke-width="1.2">
        <path d="M26 96 Q36 62 68 62 Q94 62 100 96 Q64 108 26 96Z" fill="url(#__P__f)"/>
        <path d="M46 82 Q56 44 88 44 Q118 44 124 82 Q86 98 46 82Z" fill="url(#__P__f)"/>
        <path d="M68 66 Q78 28 108 30 Q138 32 142 68 Q106 84 68 66Z" fill="url(#__P__f)"/>
        <path d="M30 104 Q44 80 76 82 Q104 84 110 106 Q70 118 30 104Z" fill="url(#__P__f)"/>
      </g>
      <g stroke="#e3d8bf" stroke-width="2.2" fill="none" opacity=".85">
        <path d="M30 94 Q62 104 96 94"/><path d="M50 80 Q84 94 120 80"/><path d="M72 64 Q106 80 138 66"/>
      </g>
      <g fill="#f5eedc" opacity=".5"><ellipse cx="96" cy="46" rx="14" ry="4" transform="rotate(-10 96 46)"/><ellipse cx="74" cy="62" rx="12" ry="3.5" transform="rotate(-8 74 62)"/></g>
    </svg>`),

    oreja: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="__P__lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9d744b"/><stop offset=".5" stop-color="#6e4a2c"/><stop offset="1" stop-color="#3c2717"/></linearGradient>
        <radialGradient id="__P__br" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#b9562f"/><stop offset=".45" stop-color="#7c2f1c"/><stop offset="1" stop-color="#3f1a12"/></radialGradient>
      </defs>
      <rect width="180" height="140" fill="#eef3e7"/>
      <path d="M-10 88 Q90 76 190 92 L190 140 L-10 140Z" fill="url(#__P__lg)"/>
      <g stroke="#3d2616" stroke-width="1.5" opacity=".5"><path d="M0 108 Q80 100 180 112"/><path d="M0 124 Q90 118 180 128"/></g>
      <path d="M12 90 Q60 72 118 88 Q88 104 12 90Z" fill="#7ab455" opacity=".85"/>
      <ellipse cx="104" cy="108" rx="58" ry="9" fill="#23160e" opacity=".35"/>
      <!-- bracket fungus -->
      <path d="M40 88 Q46 34 112 34 Q162 34 166 86 Q110 102 40 88Z" fill="url(#__P__br)" stroke="#5a2415" stroke-width="1.5"/>
      <g fill="none" stroke="#d99a4e" stroke-width="2" opacity=".7">
        <path d="M52 82 Q62 44 112 44 Q148 44 154 82"/>
        <path d="M66 80 Q74 54 112 54 Q138 54 144 80"/>
        <path d="M80 78 Q86 64 112 64 Q128 64 134 78"/>
      </g>
      <path d="M42 88 Q104 102 165 86" stroke="#f3dfb2" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="92" cy="50" rx="22" ry="6" fill="#fff0d0" opacity=".28" transform="rotate(-12 92 50)"/>
    </svg>`),

    changle: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="__P__co" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f6e0a8"/><stop offset=".5" stop-color="#f8c46a"/><stop offset="1" stop-color="#f69b6c"/></linearGradient>
      </defs>
      <rect width="180" height="140" fill="#edf4e5"/>
      <path d="M0 116 Q90 104 180 116 L180 140 L0 140Z" fill="#5d944b"/>
      <ellipse cx="90" cy="118" rx="42" ry="8" fill="#274d2b" opacity=".3"/>
      <g fill="url(#__P__co)" stroke="#d78e4c" stroke-width="1">
        <path d="M84 116 Q80 90 62 74 Q56 62 48 54 Q60 54 68 66 Q76 54 74 38 Q82 48 82 64 Q92 48 94 30 Q102 44 96 66 Q110 52 122 44 Q116 60 102 74 Q118 68 132 60 Q122 78 104 86 Q108 100 102 116Z"/>
        <path d="M70 78 Q52 72 38 58 Q52 62 66 70Z"/>
        <path d="M104 78 Q124 76 142 62 Q128 74 108 84Z"/>
        <path d="M86 60 Q76 44 72 24 Q82 38 90 56Z"/>
        <path d="M96 58 Q106 42 116 26 Q108 46 100 62Z"/>
      </g>
      <g fill="#fff2cf" opacity=".7"><circle cx="94" cy="34" r="2.5"/><circle cx="74" cy="30" r="2.2"/><circle cx="118" cy="30" r="2.2"/><circle cx="50" cy="58" r="2"/><circle cx="136" cy="64" r="2"/></g>
    </svg>`),

    ostra: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="__P__w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8e6741"/><stop offset=".5" stop-color="#b68a5b"/><stop offset="1" stop-color="#654729"/></linearGradient>
        <radialGradient id="__P__c" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#dfe8f0"/><stop offset=".5" stop-color="#8da3bd"/><stop offset="1" stop-color="#5b6f8c"/></radialGradient>
        <radialGradient id="__P__c2" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#f0e7dc"/><stop offset=".55" stop-color="#b7a6be"/><stop offset="1" stop-color="#776787"/></radialGradient>
      </defs>
      <rect width="180" height="140" fill="#eef2ea"/>
      <path d="M0 44 L180 44 L180 140 L0 140Z" fill="url(#__P__w)"/>
      <g stroke="#5d4026" stroke-width="1.4" opacity=".55"><path d="M0 72 Q90 66 180 74"/><path d="M0 104 Q90 98 180 108"/><path d="M0 128 Q90 122 180 130"/></g>
      <path d="M0 44 Q90 34 180 44 L180 54 Q90 46 0 56Z" fill="#79b25b" opacity=".8"/>
      <ellipse cx="92" cy="122" rx="62" ry="9" fill="#2a1d10" opacity=".32"/>
      <!-- overlapping oyster caps -->
      <g stroke="#6c7f99" stroke-width="1.2">
        <path d="M32 104 Q40 66 84 64 Q104 76 92 104 Q62 114 32 104Z" fill="url(#__P__c)"/>
        <path d="M78 98 Q86 54 132 50 Q154 64 142 96 Q110 110 78 98Z" fill="url(#__P__c2)"/>
        <path d="M112 112 Q120 82 158 80 Q174 92 164 112 Q138 120 112 112Z" fill="url(#__P__c)"/>
      </g>
      <g stroke="#ece8df" stroke-width="1" opacity=".8">
        <path d="M44 104 L74 78"/><path d="M56 106 L82 76"/><path d="M90 98 L120 64"/><path d="M104 100 L130 62"/><path d="M122 112 L146 88"/>
      </g>
      <g fill="#fff" opacity=".35"><ellipse cx="114" cy="66" rx="12" ry="4" transform="rotate(-12 114 66)"/><ellipse cx="66" cy="78" rx="10" ry="3.5" transform="rotate(-10 66 78)"/></g>
    </svg>`),

    amanita: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="__P__red" cx=".35" cy=".25" r=".8"><stop offset="0" stop-color="#ff8e50"/><stop offset=".45" stop-color="#e03926"/><stop offset="1" stop-color="#8f1914"/></radialGradient>
        <linearGradient id="__P__st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d5c6a4"/><stop offset=".45" stop-color="#fff9e8"/><stop offset="1" stop-color="#c1ae88"/></linearGradient>
      </defs>
      <rect width="180" height="140" fill="#eaf2e6"/>
      <circle cx="140" cy="30" r="38" fill="#fdf0c8" opacity=".7"/>
      <path d="M0 120 Q90 110 180 120 L180 140 L0 140Z" fill="#5b9550"/>
      <g fill="#3d7c47"><path d="M18 122 Q22 108 28 122Z"/><path d="M34 122 Q38 104 44 122Z"/><path d="M140 122 Q144 106 150 122Z"/><path d="M156 122 Q160 110 166 122Z"/></g>
      <ellipse cx="90" cy="126" rx="34" ry="7" fill="#264a28" opacity=".3"/>
      <ellipse cx="90" cy="122" rx="20" ry="7" fill="#f3e7ca" stroke="#ccb894" stroke-width="1.2"/>
      <path d="M78 118 Q76 86 78 64 L102 64 Q104 86 102 118 Q90 124 78 118Z" fill="url(#__P__st)"/>
      <path d="M72 84 Q90 94 108 84 L106 77 Q90 86 74 77Z" fill="#f9f2de" stroke="#d3c099" stroke-width="1"/>
      <ellipse cx="90" cy="65" rx="40" ry="9" fill="#f4e6c6" stroke="#d7c198" stroke-width="1.2"/>
      <g stroke="#d2ba8f" stroke-width=".9"><path d="M56 65 L90 65"/><path d="M66 59 L90 65"/><path d="M66 71 L90 65"/><path d="M124 65 L90 65"/><path d="M114 59 L90 65"/><path d="M114 71 L90 65"/></g>
      <path d="M48 64 Q52 22 90 12 Q128 22 132 64 Q110 74 90 73 Q70 74 48 64Z" fill="url(#__P__red)"/>
      <path d="M60 40 Q74 20 98 18" stroke="#ffb98b" stroke-width="4" stroke-linecap="round" fill="none" opacity=".55"/>
      <g fill="#fff9e8" stroke="#e2d4b8" stroke-width=".8">
        <ellipse cx="78" cy="30" rx="5.5" ry="4"/><ellipse cx="104" cy="25" rx="5" ry="3.8"/>
        <ellipse cx="64" cy="50" rx="5" ry="3.8"/><ellipse cx="90" cy="46" rx="6" ry="4.2"/>
        <ellipse cx="118" cy="48" rx="5" ry="3.8"/><ellipse cx="78" cy="62" rx="4" ry="3"/>
        <ellipse cx="106" cy="61" rx="4.2" ry="3.2"/><ellipse cx="54" cy="60" rx="3" ry="2.5"/><ellipse cx="126" cy="60" rx="3" ry="2.5"/>
      </g>
    </svg>`),

    liquen: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="__P__rock" cx=".35" cy=".25" r=".85"><stop offset="0" stop-color="#bfc2b4"/><stop offset=".6" stop-color="#8c9184"/><stop offset="1" stop-color="#5d6359"/></radialGradient>
        <radialGradient id="__P__lq" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e6ef79"/><stop offset=".6" stop-color="#b4c946"/><stop offset="1" stop-color="#7f9a30"/></radialGradient>
      </defs>
      <rect width="180" height="140" fill="#e9f0e8"/>
      <path d="M0 118 Q90 108 180 118 L180 140 L0 140Z" fill="#6a9b54"/>
      <path d="M30 124 Q22 78 54 42 Q92 14 138 40 Q166 66 154 116 Q92 128 30 124Z" fill="url(#__P__rock)" stroke="#676d62" stroke-width="1.5"/>
      <path d="M58 48 Q86 36 112 46" stroke="#d6dad0" stroke-width="3" fill="none" opacity=".55"/>
      <path d="M84 74 Q108 66 132 80" stroke="#555b52" stroke-width="1.5" fill="none" opacity=".5"/>
      <g fill="url(#__P__lq)" stroke="#7e9630" stroke-width="1">
        <path d="M46 70 Q62 50 86 58 Q98 72 82 84 Q58 88 46 70Z"/>
        <path d="M104 44 Q128 38 142 56 Q134 72 112 66 Q98 56 104 44Z"/>
        <path d="M92 86 Q116 80 134 96 Q124 112 100 106 Q86 98 92 86Z"/>
      </g>
      <g fill="#ffd24c" opacity=".95"><circle cx="62" cy="64" r="3"/><circle cx="78" cy="72" r="2.5"/><circle cx="116" cy="52" r="3"/><circle cx="132" cy="60" r="2.2"/><circle cx="108" cy="96" r="3"/><circle cx="124" cy="100" r="2.4"/></g>
      <g fill="#f4f7c8" opacity=".7"><circle cx="54" cy="74" r="1.8"/><circle cx="86" cy="62" r="1.8"/><circle cx="120" cy="60" r="1.8"/><circle cx="100" cy="90" r="1.8"/></g>
    </svg>`),

    levadura: () => svg(`
    <svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="__P__bg" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fff3cf"/><stop offset="1" stop-color="#e8c88b"/></radialGradient>
        <radialGradient id="__P__cell" cx=".32" cy=".28" r=".8"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="#f5dfa2"/><stop offset="1" stop-color="#d9b36c"/></radialGradient>
      </defs>
      <rect width="180" height="140" fill="url(#__P__bg)"/>
      <circle cx="90" cy="70" r="66" fill="rgba(255,255,255,.22)" stroke="#d8b577" stroke-width="2"/>
      <g fill="url(#__P__cell)" stroke="#c59b55" stroke-width="1.5">
        <ellipse cx="62" cy="58" rx="22" ry="17" transform="rotate(-18 62 58)"/>
        <ellipse cx="96" cy="44" rx="17" ry="13" transform="rotate(16 96 44)"/>
        <ellipse cx="118" cy="76" rx="24" ry="18" transform="rotate(-10 118 76)"/>
        <ellipse cx="74" cy="98" rx="19" ry="14" transform="rotate(12 74 98)"/>
        <ellipse cx="40" cy="84" rx="13" ry="10" transform="rotate(-25 40 84)"/>
        <circle cx="92" cy="80" r="11"/>
        <circle cx="146" cy="52" r="9"/>
      </g>
      <g fill="#c58c3c" opacity=".55"><circle cx="60" cy="56" r="5"/><circle cx="98" cy="44" r="4"/><circle cx="120" cy="75" r="5.5"/><circle cx="74" cy="98" r="4.5"/><circle cx="92" cy="80" r="3"/></g>
      <g fill="#fff" opacity=".8"><circle cx="54" cy="50" r="3"/><circle cx="112" cy="68" r="3.5"/><circle cx="68" cy="92" r="2.5"/><circle cx="92" cy="36" r="2.5"/></g>
      <g fill="none" stroke="#fff8dc" stroke-width="1.5" opacity=".85"><circle cx="30" cy="34" r="5"/><circle cx="150" cy="104" r="4"/><circle cx="140" cy="28" r="3"/><circle cx="26" cy="112" r="3.5"/></g>
    </svg>`)
  };

  const UPG_ART = {
    sustrato: () => svg(`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#e4f3dd"/>
      <path d="M4 28 Q24 24 44 28 L44 44 L4 44Z" fill="#7b5231"/>
      <path d="M4 34 Q24 30 44 34 L44 40 Q24 36 4 40Z" fill="#57361f"/>
      <path d="M24 28 L24 12" stroke="#2f7a3e" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M24 16 Q14 14 12 6 Q22 6 24 16Z" fill="#5cb850"/>
      <path d="M24 18 Q34 15 37 8 Q27 8 24 18Z" fill="#82cf63"/>
      <g fill="#e8d4a6"><circle cx="12" cy="31" r="1.4"/><circle cx="36" cy="32" r="1.6"/><circle cx="28" cy="38" r="1.3"/></g>
    </svg>`),
    humedad: () => svg(`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#e1f2fb"/>
      <path d="M24 6 Q36 22 36 30 A12 12 0 0 1 12 30 Q12 22 24 6Z" fill="#3fa7e0" stroke="#227db4" stroke-width="1.5"/>
      <ellipse cx="19" cy="27" rx="3.5" ry="6" fill="#d8f4ff" opacity=".75" transform="rotate(-18 19 27)"/>
      <path d="M11 32 Q15 38 18 42 A5 5 0 0 1 8 42 Q8 37 11 32Z" fill="#6fc4ed"/>
      <path d="M37 30 Q40 35 42 40 A4 4 0 0 1 34 40 Q34 35 37 30Z" fill="#6fc4ed"/>
    </svg>`),
    micelio: () => svg(`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#f3efdf"/>
      <g stroke="#d4b979" stroke-width="1.8" fill="none" stroke-linecap="round">
        <path d="M24 42 L24 24 M24 32 L12 24 M24 30 L36 22 M12 24 L8 14 M12 24 L16 12 M36 22 L32 10 M36 22 L42 14 M24 24 L24 10"/>
        <path d="M18 38 L6 32 M30 38 L42 32"/>
      </g>
      <g fill="#fff6d2" stroke="#c9a75c" stroke-width=".8"><circle cx="24" cy="24" r="3.2"/><circle cx="12" cy="24" r="2.4"/><circle cx="36" cy="22" r="2.4"/><circle cx="24" cy="10" r="2"/><circle cx="8" cy="14" r="1.8"/><circle cx="42" cy="14" r="1.8"/><circle cx="16" cy="12" r="1.8"/><circle cx="32" cy="10" r="1.8"/></g>
    </svg>`),
    laboratorio: () => svg(`<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="48" fill="#eaf3ec"/>
      <path d="M19 6 L29 6 L28 16 L38 38 Q40 43 34 43 L14 43 Q8 43 10 38 L20 16Z" fill="#f7fbff" stroke="#7c9a91" stroke-width="1.8"/>
      <path d="M15 31 Q24 27 33 31 L37 39 Q38 42 34 42 L14 42 Q10 42 11 39Z" fill="#5cbe63"/>
      <path d="M19 20 L29 20" stroke="#9cb7b0" stroke-width="1.4"/>
      <g fill="#e9ffd8" opacity=".9"><circle cx="21" cy="36" r="2"/><circle cx="28" cy="33" r="1.5"/><circle cx="25" cy="39" r="1.3"/></g>
      <path d="M22 8 L22 14" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>
    </svg>`)
  };

  // ---------- Audio engine: original ambient piano/pad music + SFX (Web Audio API) ----------
  // Música original sintetizada en tiempo real, de aire atmosférico y piano suave,
  // inspirada en el estilo cinematográfico/optimista de Coldplay (sin usar pistas protegidas).
  const Audio = (() => {
    const SEMI = { C:0,'C#':1,D:2,'D#':3,E:4,F:5,'F#':6,G:7,'G#':8,A:9,'A#':10,B:11 };
    const hz = (n) => {
      const m = /^([A-G]#?)(-?\d)$/.exec(n);
      if (!m) return 440;
      const midi = (parseInt(m[2],10)+1)*12 + SEMI[m[1]];
      return 440 * Math.pow(2,(midi-69)/12);
    };

    // Progresión en Re mayor: Dmaj9 – Aadd9/C# – Bm7 – Gmaj9
    const BARS = [
      { pad:['D3','A3','C#4','E4'], piano:['D3','F#3','A3','E4'], arp:['F#4','A4','C#5','E5','A4','F#5'] },
      { pad:['C#3','A3','B3','E4'], piano:['C#3','E3','A3','B3'], arp:['E4','A4','B4','E5','A4','B4'] },
      { pad:['B2','F#3','A3','D4'], piano:['B2','D3','F#3','A3'], arp:['D4','F#4','A4','D5','F#5','A4'] },
      { pad:['G2','D3','F#3','A3'], piano:['G2','B2','D3','A3'], arp:['B4','D5','F#5','A5','F#5','D5'] }
    ];
    const BEAT = 60/72;        // 72 BPM
    const BAR_LEN = BEAT*4;
    let ctx=null, musicBus=null, sfxBus=null, verb=null, delayNode=null;
    let musicOn=true, sfxOn=true, active=false, timer=null, barIndex=0, combo=0, lastTap=0;

    function init(){
      if (ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value=-14; comp.knee.value=18; comp.ratio.value=3;
      comp.attack.value=.005; comp.release.value=.25;
      comp.connect(ctx.destination);
      const master = ctx.createGain(); master.gain.value=.85; master.connect(comp);
      musicBus = ctx.createGain(); musicBus.gain.value=musicOn?.34:0; musicBus.connect(master);
      sfxBus   = ctx.createGain(); sfxBus.gain.value=sfxOn?.5:0;     sfxBus.connect(master);

      // reverb de sala (impulso generado)
      const len = Math.floor(ctx.sampleRate*2.4);
      const buf = ctx.createBuffer(2,len,ctx.sampleRate);
      for (let ch=0; ch<2; ch++){
        const d = buf.getChannelData(ch);
        for (let i=0;i<len;i++) d[i] = (Math.random()*2-1)*Math.pow(1-i/len,2.8);
      }
      verb = ctx.createConvolver(); verb.buffer=buf;
      const verbGain = ctx.createGain(); verbGain.gain.value=.36;
      verb.connect(verbGain); verbGain.connect(master);

      // eco suave para arpegios y campanas
      delayNode = ctx.createDelay(1); delayNode.delayTime.value=BEAT*.75;
      const fb = ctx.createGain(); fb.gain.value=.27;
      const wet = ctx.createGain(); wet.gain.value=.25;
      delayNode.connect(fb); fb.connect(delayNode);
      delayNode.connect(wet); wet.connect(master);
    }

    function env(node, t, a, d, peak, out){
      const g = ctx.createGain();
      g.gain.setValueAtTime(.0001,t);
      g.gain.exponentialRampToValueAtTime(peak,t+a);
      g.gain.exponentialRampToValueAtTime(.0001,t+a+d);
      node.connect(g); g.connect(out);
      return g;
    }
    function send(node, amount, dest){
      const s = ctx.createGain(); s.gain.value=amount; node.connect(s); s.connect(dest);
    }

    // Piano de fieltro: ataque suave, armónico tenue y filter que se cierra
    function piano(note, t, gain=.1){
      const f = hz(note);
      const o1 = ctx.createOscillator(); o1.type='triangle'; o1.frequency.value=f;
      const o2 = ctx.createOscillator(); o2.type='sine'; o2.frequency.value=f*2; o2.detune.value=3;
      const g2 = ctx.createGain(); g2.gain.value=.22;
      const lp = ctx.createBiquadFilter(); lp.type='lowpass';
      lp.frequency.setValueAtTime(2600,t);
      lp.frequency.exponentialRampToValueAtTime(700,t+1.8);
      o1.connect(lp); o2.connect(g2); g2.connect(lp);
      env(lp,t,.012,2.1,gain,musicBus);
      send(lp,.3,verb);
      o1.start(t); o2.start(t); o1.stop(t+2.3); o2.stop(t+2.3);
    }

    // Pad atmosférico con ligero desajuste (detune) y barrido de filtro
    function pad(notes, t, dur){
      const lp = ctx.createBiquadFilter(); lp.type='lowpass';
      lp.frequency.setValueAtTime(520,t);
      lp.frequency.linearRampToValueAtTime(1150,t+dur*.5);
      lp.frequency.linearRampToValueAtTime(600,t+dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(.0001,t);
      g.gain.linearRampToValueAtTime(.055,t+1.1);
      g.gain.setValueAtTime(.055,t+dur-.9);
      g.gain.exponentialRampToValueAtTime(.0001,t+dur+.5);
      lp.connect(g); g.connect(musicBus);
      send(g,.55,verb);
      notes.forEach((n,i) => {
        [-5,5].forEach(det => {
          const o = ctx.createOscillator();
          o.type = i%2 ? 'sine' : 'triangle';
          o.frequency.value=hz(n); o.detune.value=det;
          const og = ctx.createGain(); og.gain.value=.35/notes.length;
          o.connect(og); og.connect(lp);
          o.start(t); o.stop(t+dur+.6);
        });
      });
    }

    // Arpegio cristalino con eco
    function pluck(note, t, gain=.05){
      const o = ctx.createOscillator(); o.type='sine'; o.frequency.value=hz(note);
      const o2 = ctx.createOscillator(); o2.type='triangle'; o2.frequency.value=hz(note)*2;
      const g2 = ctx.createGain(); g2.gain.value=.12;
      const lp = ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3200;
      o.connect(lp); o2.connect(g2); g2.connect(lp);
      env(lp,t,.008,.95,gain,musicBus);
      send(lp,.45,delayNode); send(lp,.35,verb);
      o.start(t); o2.start(t); o.stop(t+1.1); o2.stop(t+1.1);
    }

    function scheduleBar(){
      if (!ctx || !active || !musicOn) { timer=null; return; }
      const t = ctx.currentTime + .06;
      const bar = BARS[barIndex++ % BARS.length];
      pad(bar.pad, t, BAR_LEN);
      bar.piano.forEach((n,i) => piano(n, t+i*.035, .095-i*.008));
      bar.piano.slice(1).forEach((n,i) => piano(n, t+BEAT*2.5+i*.04, .055));
      const offsets=[.5,1.15,1.8,2.45,3.1,3.55];
      bar.arp.forEach((n,i) => pluck(n, t+BEAT*offsets[i], .05+(i%2)*.012));
      timer = setTimeout(scheduleBar, (BAR_LEN-.12)*1000);
    }

    function tone(freq, t, dur, peak, type='sine', verbSend=.25, delaySend=0){
      const o = ctx.createOscillator(); o.type=type; o.frequency.setValueAtTime(freq,t);
      const lp = ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=Math.min(9000,freq*5);
      o.connect(lp);
      env(lp,t,.006,dur,peak,sfxBus);
      if (verbSend) send(lp,verbSend,verb);
      if (delaySend) send(lp,delaySend,delayNode);
      o.start(t); o.stop(t+dur+.1);
    }

    function unlock(){
      init();
      if (ctx && ctx.state==='suspended') ctx.resume();
    }
    function setActive(v){
      active=v;
      if (v){ unlock(); if (musicOn && !timer) scheduleBar(); }
      else if (timer){ clearTimeout(timer); timer=null; }
    }
    function toggleMusic(){
      musicOn=!musicOn; init();
      if (ctx) musicBus.gain.setTargetAtTime(musicOn?.34:0, ctx.currentTime, .12);
      if (musicOn && active && !timer) scheduleBar();
      if (!musicOn && timer){ clearTimeout(timer); timer=null; }
      return musicOn;
    }
    function toggleSfx(){
      sfxOn=!sfxOn; init();
      if (ctx) sfxBus.gain.setTargetAtTime(sfxOn?.5:0, ctx.currentTime, .06);
      return sfxOn;
    }
    function tap(){
      if (!sfxOn || !ctx) return;
      const now=performance.now();
      combo = (now-lastTap<700) ? Math.min(combo+1,7) : 0;
      lastTap=now;
      const scale=[0,2,4,7,9,12,14,16];
      const f=hz('D5')*Math.pow(2,scale[combo]/12);
      const t=ctx.currentTime;
      tone(f,t,.28,.14,'sine',.25,.12);
      tone(f*2,t,.14,.035,'triangle',.15,0);
    }
    function upgrade(){
      if (!sfxOn || !ctx) return; const t=ctx.currentTime;
      tone(hz('D5'),t,.32,.12,'triangle',.25,.15);
      tone(hz('A5'),t+.09,.42,.12,'sine',.35,.2);
      tone(hz('D6'),t+.18,.6,.08,'sine',.4,.25);
    }
    function open(){
      if (!sfxOn || !ctx) return;
      tone(hz('E5'),ctx.currentTime,.4,.09,'sine',.4,.2);
    }
    function discover(){
      if (!sfxOn || !ctx) return; const t=ctx.currentTime;
      ['D5','F#5','A5','C#6','E6'].forEach((n,i)=>tone(hz(n),t+i*.085,.65,.11,'sine',.45,.3));
    }
    function win(){
      if (!sfxOn || !ctx) return; const t=ctx.currentTime;
      ['D4','F#4','A4','D5','F#5','A5','D6'].forEach((n,i)=>tone(hz(n),t+i*.06,1.9,.075,'sine',.55,.35));
    }
    document.addEventListener('visibilitychange', () => {
      if (!ctx || !active) return;
      if (document.hidden){ if (timer){ clearTimeout(timer); timer=null; } }
      else if (musicOn && !timer) scheduleBar();
    });
    return { unlock, setActive, toggleMusic, toggleSfx, tap, upgrade, open, discover, win,
             isMusic:()=>musicOn, isSfx:()=>sfxOn };
  })();

  // ---------- Data ----------
  const SPECIES = [
    {
      id:'dihuene', name:'Dihueñe', sci:'Cyttaria espinosae', role:'Parásito · Comestible',
      tint:'linear-gradient(145deg,#ffe7b8,#f7c98a)', cost:60,
      life:'Crece sobre árboles del género <b>Nothofagus</b> (coihues, ñires, lengas) en los bosques del sur de Chile y Argentina. Forma bolas anaranjadas y esponjosas que parecen frutas colgando del tronco.',
      fact:'Es un hongo con profunda <b>tradición mapuche</b>: se recolecta en primavera y se consume fresco o en preparaciones locales. Es un ejemplo de cómo la funga es parte de la cultura y la alimentación.'
    },
    {
      id:'gargal', name:'Gargal', sci:'Grifola gargal', role:'Descomponedor · Medicinal',
      tint:'linear-gradient(145deg,#e9e6d6,#cfc7ae)', cost:120,
      life:'Aparece en la base de árboles viejos de ñirre y lenga como un ramillete de sombreros grises. Descompone la madera y devuelve nutrientes al suelo del bosque.',
      fact:'Además de ser comestible, se estudia por sus <b>propiedades medicinales</b>. Nos recuerda que los hongos pueden ser farmacia y recicladores del bosque al mismo tiempo.'
    },
    {
      id:'oreja', name:'Oreja de palo', sci:'Ganoderma australe', role:'Descomponedor',
      tint:'linear-gradient(145deg,#f3d8b8,#dbb183)', cost:220,
      life:'Forma repisas duras como madera sobre troncos muertos o vivos. Su micelio crece dentro del árbol y descompone la madera lenta pero persistentemente.',
      fact:'Es uno de los grandes <b>recicladores del bosque</b>. Sin hongos descomponedores, los troncos muertos se acumularían por siglos y los nutrientes no volverían al suelo.'
    },
    {
      id:'changle', name:'Changle', sci:'Ramaria sp.', role:'Micorrícico · Comestible',
      tint:'linear-gradient(145deg,#fff0c4,#f7d59c)', cost:360,
      life:'Parece un pequeño coral blanco o amarillento que nace del suelo. Vive asociado a raíces de árboles nativos formando <b>micorrizas</b>: una alianza donde ambos se ayudan.',
      fact:'En las micorrizas, el hongo entrega agua y minerales al árbol, y el árbol entrega azúcares al hongo. Bajo el bosque existe una <b>red subterránea</b> de cooperación.'
    },
    {
      id:'ostra', name:'Hongo ostra', sci:'Pleurotus ostreatus', role:'Descomponedor · Cultivable',
      tint:'linear-gradient(145deg,#dfe9f5,#c4d2e5)', cost:520,
      life:'Crece en racimos sobre troncos y tocones. Sus láminas bajan como una ostra. Es un descomponedor muy eficiente de madera y residuos vegetales.',
      fact:'Se cultiva en muchos lugares del mundo porque es sabroso y fácil de producir. Algunos hongos ostra incluso pueden ayudar a <b>limpiar contaminantes</b>, una capacidad llamada micorremediación.'
    },
    {
      id:'amanita', name:'Amanita muscaria', sci:'Amanita muscaria', role:'Micorrícico · Tóxico',
      tint:'linear-gradient(145deg,#ffd9c4,#f4b49b)', cost:760,
      life:'Vive asociada a raíces de árboles (como pinos y abedules). Su sombrero rojo con puntos blancos es inconfundible y aparece en cuentos e ilustraciones.',
      fact:'Es famosa, pero es <b>tóxica</b>. Enseña una regla clave: nunca comer un hongo silvestre sin identificación experta. La funga es fascinante, pero exige respeto.'
    },
    {
      id:'liquen', name:'Liquen', sci:'Ej. Rhizocarpon / Xanthoria', role:'Simbiosis (hongo + alga)',
      tint:'linear-gradient(145deg,#e6f0c0,#d3e398)', cost:1050,
      life:'Un liquen no es una sola especie: es una <b>asociación</b> entre un hongo y un alga (o cianobacteria). El hongo da estructura y protección; el alga produce alimento con luz.',
      fact:'Los líquenes pueden vivir en rocas, cortezas y lugares extremos. Son <b>bioindicadores</b>: su presencia (o ausencia) ayuda a saber si el aire está limpio.'
    },
    {
      id:'levadura', name:'Levadura', sci:'Saccharomyces cerevisiae', role:'Unicelular · Cultural',
      tint:'linear-gradient(145deg,#fff0c8,#f2d796)', cost:1400,
      life:'A diferencia de los hongos con sombrero, muchas levaduras son <b>unicelulares</b> y microscópicas. Se alimentan de azúcares y los transforman mediante fermentación.',
      fact:'Gracias a levaduras tenemos <b>pan y otras fermentaciones</b>. Un hongo diminuto cambió la historia de la alimentación humana. ¡La funga también vive en la cocina!'
    }
  ];

  const UPGRADES = [
    { id:'sustrato',  name:'Sustrato nutritivo', desc:'Mejoras el suelo: +5 de conocimiento por acierto.', base:25,  growth:1.45, type:'tap', value:1 },
    { id:'humedad',   name:'Riego y humedad',    desc:'El micelio trabaja solo: +1 conocimiento por segundo.', base:50,  growth:1.5,  type:'sps', value:1 },
    { id:'micelio',   name:'Red de micelio',     desc:'Una red subterránea potente: +5 por segundo.', base:220, growth:1.55, type:'sps', value:5 },
    { id:'laboratorio',name:'Laboratorio Fungi', desc:'Estudias mejor: +20 de conocimiento por acierto.', base:450, growth:1.6,  type:'tap', value:4 }
  ];

  const TIPS = [
    'Los hongos forman su propio reino: el <b>Reino Fungi</b>. No son plantas ni animales. ¡Flora, fauna y <b>funga</b>!',
    'El <b>micelio</b> es la parte principal del hongo: una red de filamentos bajo tierra. El "hongo" que vemos suele ser solo su fruto.',
    'Sin hongos descomponedores, el bosque se llenaría de hojas y troncos muertos. ¡Son el equipo de reciclaje de la naturaleza!',
    'Las <b>micorrizas</b> conectan hongos y raíces de árboles: intercambian nutrientes y crean redes vivas bajo el suelo.',
    'Hay hongos enormes: algunos micelios subterráneos ocupan hectáreas. Lo visible es solo una pequeña parte.',
    'No todos los hongos tienen sombrero: también existen levaduras, mohos y líquenes. La funga es muy diversa.'
  ];

  // ---------- State ----------
  const state = {
    knowledge:0, totalKnowledge:0, tapPower:1, sps:0, elixir:0,
    discovered:{}, upgrades:{}, started:false, won:false,
    lastTick:performance.now(), tipIndex:0, sprouts:0
  };
  UPGRADES.forEach(u => state.upgrades[u.id] = 0);

  // ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => n >= 1000000 ? (n/1000000).toFixed(1)+'M' : n >= 10000 ? (n/1000).toFixed(1)+'k' : Math.floor(n).toString();
  const upgradeCost = (u) => Math.ceil(u.base * Math.pow(u.growth, state.upgrades[u.id]));
  const discoveredCount = () => Object.keys(state.discovered).length;

  const kVal=$('kVal'), spsVal=$('spsVal'), guideVal=$('guideVal'), guidePill=$('guidePill'),
        tapPowerPill=$('tapPowerPill'), elixirBar=$('elixirBar'), elixirTxt=$('elixirTxt'),
        elixirNote=$('elixirNote'), forest=$('forest'), heroLayer=$('heroLayer'),
        upgradesEl=$('upgrades'), guideEl=$('guide');

  // ---------- Scene setup ----------
  $('sceneHost').innerHTML = SCENE();
  heroLayer.innerHTML = HERO();
  $('ovBanner').innerHTML = SCENE();
  for (let i=0;i<9;i++){
    const sp = document.createElement('div');
    sp.className = 'spore';
    sp.style.left = (12 + Math.random()*76) + '%';
    sp.style.top = (35 + Math.random()*55) + '%';
    sp.style.setProperty('--d', (3.2 + Math.random()*3) + 's');
    sp.style.animationDelay = (-Math.random()*4) + 's';
    forest.appendChild(sp);
  }

  // ---------- Rendering ----------
  function renderUpgrades(){
    upgradesEl.innerHTML = '';
    UPGRADES.forEach(u => {
      const btn = document.createElement('button');
      btn.className = 'upg';
      btn.dataset.id = u.id;
      btn.disabled = state.knowledge < upgradeCost(u);
      btn.innerHTML = `<div class="ico">${UPG_ART[u.id]()}</div>
        <div><div class="nm">${u.name}</div><div class="desc">${u.desc}</div></div>
        <div class="meta"><div class="cost">${fmt(upgradeCost(u))} <small>conoc.</small></div>
        <div class="lvl">Nivel ${state.upgrades[u.id]}</div></div>`;
      btn.addEventListener('click', () => buyUpgrade(u.id));
      upgradesEl.appendChild(btn);
    });
  }

  function refreshUpgradeAfford(){
    upgradesEl.querySelectorAll('.upg').forEach(btn => {
      const u = UPGRADES.find(x => x.id === btn.dataset.id);
      if (!u) return;
      btn.disabled = state.knowledge < upgradeCost(u);
      btn.querySelector('.cost').innerHTML = `${fmt(upgradeCost(u))} <small>conoc.</small>`;
      btn.querySelector('.lvl').textContent = `Nivel ${state.upgrades[u.id]}`;
    });
  }

  function cardMarkup(sp, found){
    return `<span class="tick">✓</span>
      <div class="top">
        <div class="art" style="--tint:${sp.tint}">${ART[sp.id]()}</div>
        <div><div class="nm">${found ? sp.name : '???'}</div>
        <div class="sci">${found ? sp.sci : 'Especie por descubrir'}</div></div>
      </div>
      <span class="role">${found ? sp.role : 'Reino Fungi'}</span>
      <div class="status">${found ? 'Descubierto · ver ficha' : `Cuesta ${fmt(sp.cost)} de conocimiento`}</div>`;
  }

  function renderGuide(){
    guideEl.innerHTML = '';
    SPECIES.forEach(sp => {
      const found = !!state.discovered[sp.id];
      const btn = document.createElement('button');
      btn.className = 'card ' + (found ? 'found' : 'locked');
      btn.dataset.id = sp.id;
      btn.innerHTML = cardMarkup(sp, found);
      btn.addEventListener('click', () => openModal(sp.id));
      guideEl.appendChild(btn);
    });
  }

  function refreshGuideCards(){
    guideEl.querySelectorAll('.card').forEach(card => {
      const sp = SPECIES.find(s => s.id === card.dataset.id);
      if (!sp || !!state.discovered[sp.id] === card.classList.contains('found')) return;
      const found = !!state.discovered[sp.id];
      card.className = 'card ' + (found ? 'found' : 'locked');
      card.innerHTML = cardMarkup(sp, found);
      card.addEventListener('click', () => openModal(sp.id));
    });
  }

  function buyUpgrade(id){
    const u = UPGRADES.find(x => x.id === id);
    if (!u || state.knowledge < upgradeCost(u)) return;
    state.knowledge -= upgradeCost(u);
    state.upgrades[id] += 1;
    if (u.type === 'tap') state.tapPower += u.value;
    if (u.type === 'sps') state.sps += u.value;
    Audio.upgrade();
    syncHUD();
    renderUpgrades();
    pulseHero();
  }

  // ---------- Modal ----------
  const modal = $('modal');
  let modalSpeciesId = null;

  function syncModal(){
    if (!modalSpeciesId) return;
    const sp = SPECIES.find(s => s.id === modalSpeciesId);
    if (!sp) return;
    const found = !!state.discovered[sp.id];
    const btn = $('modalDiscover'), costEl = $('modalCost');
    if (found){
      btn.textContent = '¡Ya descubierto!'; btn.disabled = true;
      costEl.textContent = 'Esta especie ya está en tu guía.';
    } else {
      btn.textContent = 'Descubrir especie';
      btn.disabled = state.knowledge < sp.cost;
      costEl.textContent = `Costo: ${fmt(sp.cost)} conocimiento (tienes ${fmt(state.knowledge)})`;
    }
  }

  function openModal(id){
    const sp = SPECIES.find(s => s.id === id);
    if (!sp) return;
    modalSpeciesId = id;
    $('modalHero').style.setProperty('--tint', sp.tint);
    $('modalArt').innerHTML = ART[sp.id]();
    $('modalName').textContent = sp.name;
    $('modalSci').textContent = sp.sci;
    $('modalRole').textContent = sp.role;
    $('modalLife').innerHTML = sp.life;
    $('modalFact').innerHTML = sp.fact;
    syncModal();
    Audio.open();
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
  }

  function closeModal(){
    if (modal.contains(document.activeElement)) document.activeElement.blur();
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
    modalSpeciesId = null;
  }

  $('modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  $('modalDiscover').addEventListener('click', () => {
    const sp = SPECIES.find(s => s.id === modalSpeciesId);
    if (!sp || state.discovered[sp.id] || state.knowledge < sp.cost) { syncModal(); return; }
    state.knowledge -= sp.cost;
    recordSpecies(sp);
    newRound();
  });

  function recordSpecies(sp){
    state.discovered[sp.id] = true;
    syncHUD();
    renderGuide();
    refreshUpgradeAfford();
    syncModal();
    Audio.discover();
    emit('discover', { species: sp.id, name: sp.name, discovered: discoveredCount(), total: SPECIES.length });
    burstCelebration();
    if (discoveredCount() >= SPECIES.length && !state.won){
      state.won = true;
      closeModal();
      showWin();
    }
  }

  // ---------- Game actions ----------
  function addKnowledge(amount){
    if (amount <= 0) return;
    state.knowledge += amount;
    state.totalKnowledge += amount;
    state.elixir = (state.elixir + amount) % 100;
    syncHUD();
  }

  function pulseHero(){
    heroLayer.classList.remove('pop');
    void heroLayer.offsetWidth;
    heroLayer.classList.add('pop');
  }

  function spawnFloat(x, y, text){
    const el = document.createElement('div');
    el.className = 'float';
    el.textContent = text;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    forest.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  function spawnSprout(x, y){
    if (state.sprouts >= 7) return;
    state.sprouts++;
    const el = document.createElement('div');
    el.className = 'sprout';
    const scale = 0.55 + Math.random()*0.35;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.width = (52*scale) + 'px';
    const tiny = ['dihuene','changle','ostra','amanita'][Math.floor(Math.random()*4)];
    el.innerHTML = ART[tiny]();
    forest.appendChild(el);
  }

  function burstCelebration(){
    const rect = forest.getBoundingClientRect();
    for (let i=0;i<9;i++){
      setTimeout(() => spawnFloat(rect.width*(.2+Math.random()*.6), rect.height*(.25+Math.random()*.4), '✦'), i*65);
    }
  }

  function maybeRotateTip(){
    const idx = Math.floor(state.totalKnowledge / 80) % TIPS.length;
    if (idx !== state.tipIndex){
      state.tipIndex = idx;
      elixirNote.innerHTML = '<b>¿Sabías que?</b> ' + TIPS[idx];
    }
  }

  function syncHUD(){
    kVal.textContent = fmt(state.knowledge);
    spsVal.textContent = fmt(state.sps);
    guideVal.innerHTML = discoveredCount() + '<small>/' + SPECIES.length + '</small>';
    guidePill.textContent = discoveredCount() + ' / ' + SPECIES.length + ' descubiertos';
    tapPowerPill.textContent = '+' + fmt(5*state.tapPower) + ' por acierto';
    const pct = Math.min(100, Math.floor(state.elixir));
    elixirBar.style.width = pct + '%';
    elixirTxt.textContent = pct + '%';
    refreshUpgradeAfford();
    refreshGuideCards();
    syncModal();
  }

  function tick(now){
    const dt = Math.min(0.5, (now - state.lastTick) / 1000);
    state.lastTick = now;
    if (state.started && state.sps > 0) addKnowledge(state.sps * dt);
    requestAnimationFrame(tick);
  }

  // ---------- Overlay ----------
  const overlay=$('overlay'), ovTitle=$('ovTitle'), ovText=$('ovText'), startBtn=$('startBtn');

  function startGame(){
    overlay.classList.remove('show');
    Audio.unlock();
    newRound();
    Audio.setActive(true);
    if (!state.started){ state.started = true; emit('start', {}); }
  }
  function showWin(){
    Audio.win();
    ovTitle.textContent = '¡Completaste tu Guía Fungi!';
    ovText.innerHTML = 'Descubriste las <b>' + SPECIES.length + ' especies</b> y aprendiste cómo vive el Reino Fungi: descomponedores, micorrizas, parásitos, líquenes y levaduras. Recuerda: no es flora ni fauna, ¡es <b>funga</b>!';
    startBtn.textContent = 'Seguir explorando';
    overlay.classList.add('show','won');
    emit('win', { discovered:discoveredCount(), total:SPECIES.length, knowledge:Math.floor(state.totalKnowledge) });
  }
  startBtn.addEventListener('click', () => {
    if (state.won) overlay.classList.remove('show');
    else startGame();
  });

  const clues = {
    dihuene:'Soy una bolita anaranjada. Crezco en ramas de árboles nativos y mi recolección es una tradición mapuche.',
    gargal:'Parezco un ramo de abanicos claros en la base de ñirres y lengas viejas.',
    oreja:'Soy una repisa dura sobre un tronco. Al descomponer madera devuelvo nutrientes al suelo.',
    changle:'Parezco un coral ramificado, pero vivo en el suelo e intercambio nutrientes con raíces.',
    ostra:'Crezco en racimos sobre madera. Mi sombrero parece una concha y tengo láminas por debajo.',
    amanita:'Tengo sombrero rojo con manchas blancas. Me asocio con raíces y soy tóxica.',
    liquen:'Parezco una costra sobre roca. Soy una alianza entre un hongo y un organismo que hace fotosíntesis.',
    levadura:'Soy microscópica. Al fermentar azúcares produzco el gas que hace subir la masa del pan.'
  };
  const targets=$('targets'), quiz=$('quiz'), steady=$('steady'), signal=$('signal');
  let sequence=[], step=0, reverse=false, streak=0, roundSpecies;
  function shuffle(items){
    const list=items.slice();
    for(let i=list.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [list[i],list[j]]=[list[j],list[i]];
    }
    return list;
  }
  function setStill(still){
    forest.classList.toggle('still',still);
    steady.textContent=still?'Mover esporas':'Fijar esporas';
    steady.setAttribute('aria-pressed',String(still));
  }
  setStill(matchMedia('(prefers-reduced-motion: reduce)').matches);
  steady.onclick=()=>setStill(!forest.classList.contains('still'));
  function newRound(){
    const n=discoveredCount();
    step=0;
    reverse=n%2===1;
    roundSpecies=SPECIES.find(sp=>!state.discovered[sp.id]) || shuffle(SPECIES)[0];
    sequence=shuffle([1,2,3]);
    while(sequence.length<3+Math.min(2,Math.floor(n/3))){
      sequence.push(shuffle([1,2,3].filter(x=>x!==sequence.at(-1)))[0]);
    }
    $('rule').textContent=reverse?'Lee al revés ←':'Sigue el orden →';
    $('pattern').innerHTML=sequence.map(x=>'<span>'+x+'</span>').join('');
    signal.textContent='Toca las esporas o usa las teclas 1, 2 y 3.';
    quiz.hidden=true;
    quiz.replaceChildren();
    steady.hidden=false;
    targets.hidden=false;
    targets.replaceChildren();
    shuffle([1,2,3]).forEach((value,i)=>{
      const btn=document.createElement('button');
      btn.className='orb';
      btn.textContent=value;
      btn.setAttribute('aria-label','Espora '+value);
      btn.style.left=(8+32*i)+'%';
      btn.style.setProperty('--rest',[30,56,23][i]+'%');
      btn.style.setProperty('--speed',(2.6-Math.min(n,7)*.18)+'s');
      btn.style.setProperty('--phase',(-i*1.37)+'s');
      btn.onclick=()=>hit(value,btn);
      targets.append(btn);
    });
    if(overlay.classList.contains('show')){ startBtn.focus(); return; }
    targets.firstChild.focus({preventScroll:true});
    const hud = kVal.closest('.hud');
    const fits = forest.getBoundingClientRect().bottom - hud.getBoundingClientRect().top < innerHeight - 12;
    (fits ? hud : $('rule')).scrollIntoView({block:'start'});
  }
  function hit(value,btn){
    if(targets.hidden || !state.started || modal.classList.contains('show') || overlay.classList.contains('show')) return;
    const index=reverse?sequence.length-1-step:step;
    if(value!==sequence[index]){
      streak=0;
      signal.textContent='Prueba con el '+sequence[index]+'. Conservas tu avance.';
      return;
    }
    step++;
    streak++;
    const gain=state.tapPower*5*Math.min(streak,4);
    addKnowledge(gain);
    Audio.tap();
    pulseHero();
    maybeRotateTip();
    $('pattern').children[index].className='done';
    const b=btn.getBoundingClientRect(), r=forest.getBoundingClientRect();
    spawnFloat(b.left-r.left+b.width/2,b.top-r.top,'+'+gain);
    signal.textContent='+'+gain+' de conocimiento · Racha de '+streak+' aciertos';
    if(step===sequence.length) showClue();
  }
  forest.addEventListener('click',e=>{
    if (!targets.hidden && !e.target.closest('.orb') && quiz.hidden){
      streak=0;
      signal.textContent='Apunta al centro de la espora. También puedes fijarlas.';
    }
  });
  document.addEventListener('keydown',e=>{
    if(!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[123]$/.test(e.key) && !targets.hidden){
      [...targets.children].find(b=>b.textContent===e.key)?.click();
    }
  });
  function showClue(){
    quiz.scrollTop=0;
    targets.hidden=true;
    steady.hidden=true;
    $('rule').textContent='¿Qué hongo soy?';
    signal.textContent='Elige una ilustración. Puedes volver a intentarlo.';
    const sp=roundSpecies;
    quiz.hidden=false;
    quiz.innerHTML='<b>Pista de campo</b><div>'+clues[sp.id]+'</div><div id="choices"></div><div id="answer" role="status"></div>';
    const others=shuffle(SPECIES.filter(item=>item!==sp)).slice(0,2);
    shuffle([...others,sp]).forEach(item=>{
      const btn=document.createElement('button');
      btn.innerHTML=ART[item.id]()+item.name;
      btn.onclick=()=>{
        if(item!==sp){
          btn.disabled=true;
          streak=0;
          $('answer').textContent=item.name+': '+clues[item.id]+' Intenta otra vez.';
          return;
        }
        if(!state.discovered[sp.id]) recordSpecies(sp);
        else addKnowledge(50);
        $('choices').replaceChildren();
        $('answer').innerHTML='<b>¡Correcto! '+sp.name+'</b><div>'+sp.life+'</div><button id="nextRound">Seguir explorando →</button>';
        $('nextRound').onclick=newRound;
        signal.textContent=discoveredCount()+' de 8 hallazgos · Racha: '+streak;
        if(!overlay.classList.contains('show')) $('nextRound').focus({preventScroll:true});
        else startBtn.focus();
      };
      $('choices').append(btn);
    });
    $('choices').firstChild.focus({preventScroll:true});
  }

  // ---------- Audio toggles ----------
  const btnMusic = $('btnMusic'), btnSfx = $('btnSfx');
  btnMusic.addEventListener('click', () => {
    const on = Audio.toggleMusic();
    btnMusic.setAttribute('aria-pressed', String(on));
    btnMusic.innerHTML = `<span class="dot"></span> ${on ? '🎵' : '🔇'} Música`;
  });
  btnSfx.addEventListener('click', () => {
    const on = Audio.toggleSfx();
    btnSfx.setAttribute('aria-pressed', String(on));
    btnSfx.innerHTML = `<span class="dot"></span> ${on ? '🔊' : '🔕'} Efectos`;
  });

  const advice = {
    field: '¿Prefieres desplegar una lámina para comparar o llevar un libro pequeño en el bolsillo?',
    region: 'Elige según el lugar que vas a recorrer: zona central, sur de Chile o región austral.',
    study: 'Explora la diversidad de hongos de Chile con los dos volúmenes de la guía de campo.',
    all: 'Abre cada guía en Tienda El Viaje para consultar su precio y disponibilidad.'
  };
  function filterBooks(kind){
    document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===kind)));
    document.querySelectorAll('.books a').forEach(a=>a.hidden=kind!=='all' && a.dataset.kind!==kind);
    $('advice').textContent=advice[kind];
  }
  document.querySelectorAll('#filters button').forEach(b=>b.onclick=()=>filterBooks(b.dataset.kind));
  filterBooks('field');
  $('chooseAfterWin').onclick=()=>{
    overlay.classList.remove('show');
    document.querySelector('#filters [aria-pressed=true]').focus({preventScroll:true});
    document.querySelector('.shop').scrollIntoView();
  };

  // ---------- Init ----------
  renderUpgrades();
  renderGuide();
  syncHUD();
  requestAnimationFrame(t => { state.lastTick = t; requestAnimationFrame(tick); });
})();
