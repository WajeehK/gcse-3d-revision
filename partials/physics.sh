{
cat partials/head.html
cat <<'EOT'
<title>Energy transfers · Physics · Folio</title>
<meta name="description" content="Interactive 3D GCSE/IGCSE physics: gravitational potential and kinetic energy on a track.">
</head>
<body class="s-physics" data-topic="p-energy-transfers">
EOT
topbar physics Physics "Energy transfers"
cat <<'EOT'
<main class="topic">
<article class="notes">
  <p class="eyebrow">Physics · Energy</p>
  <h1>Energy transfers</h1>
  <p class="lede">Energy is never used up, it is transferred between stores. Watch a ball on a track empty its gravitational potential energy store into its kinetic energy store, and back again.</p>

  <h2><span class="n">01</span>Two energy stores</h2>
  <p>As the ball falls, its <span class="term" data-part="gpe">gravitational potential energy store</span> decreases and its <span class="term" data-part="ke">kinetic energy store</span> increases. GPE depends on <span class="term" data-part="gpe">height</span> above the lowest point of the <span class="term" data-part="track">track</span>; KE depends on <span class="term" data-part="ke">speed</span>. The <span class="term" data-part="ball">ball</span> turns from blue to orange as its energy shifts from GPE to KE.</p>
  <div class="eq-card">
    <div class="eq-row"><span class="tex">E_p = mgh</span><small>GPE (J)<br>m in kg · g in N/kg · h in m</small></div>
    <div class="eq-row"><span class="tex">E_k = \tfrac{1}{2}mv^2</span><small>KE (J)<br>v in m/s</small></div>
    <div class="eq-row"><span class="tex">\Delta E_p\ \text{lost} = \Delta E_k\ \text{gained}</span><small>no friction<br>or air resistance</small></div>
  </div>

  <h2><span class="n">02</span>Conservation of energy</h2>
  <p>Energy cannot be created or destroyed, only transferred, stored or dissipated. In a <strong>closed system</strong> the total energy stays the same. With no friction the ball always climbs back to its release height of 5.0&nbsp;m, so the total stays at 98&nbsp;J throughout.</p>
  <div class="callout"><strong>Model assumption:</strong> the ball slides without rolling, so all the energy lost from the GPE store goes into the KE store.</div>

  <h2><span class="n">03</span>Friction dissipates energy</h2>
  <p>Switch on <span class="term" data-part="thermal">friction</span> in the model. Work done against friction transfers energy to the <span class="term" data-part="thermal">thermal energy store</span> of the ball, track and surroundings. That energy is dissipated (wasted), so each swing is lower than the last until the ball stops.</p>
  <div class="eq-card">
    <div class="eq-row"><span class="tex">\text{efficiency} = \dfrac{\text{useful output energy}}{\text{total input energy}}</span><small>× 100 for %</small></div>
  </div>

  <div class="worked">
    <span class="lbl">Worked example</span>
    <p>A 2.0&nbsp;kg ball is released from rest 5.0&nbsp;m above the bottom of a frictionless track. Find its maximum speed. (g = 9.8&nbsp;N/kg)</p>
    <p><span class="tex">E_p = mgh = 2.0 \times 9.8 \times 5.0 = 98\ \text{J}</span></p>
    <p>At the bottom all 98&nbsp;J is kinetic: <span class="tex">\tfrac{1}{2}(2.0)v^2 = 98 \Rightarrow v = \sqrt{98} \approx 9.9\ \text{m/s}</span></p>
    <p>Mass cancels, so <span class="tex">v = \sqrt{2gh}</span>: the speed at the bottom doesn't depend on mass.</p>
  </div>
  <p style="font-size:14px;color:var(--ink-3)">This page uses g = 9.8&nbsp;N/kg. Some boards (for example Edexcel IGCSE) use 10&nbsp;N/kg, so always use the value the question gives.</p>

  <h2><span class="n">04</span>Checklist</h2>
  <ul class="checklist">
    <li>Name the energy stores involved when an object falls or is thrown upwards.</li>
    <li>Use E<sub>p</sub> = mgh and E<sub>k</sub> = ½mv², and rearrange them for h, m or v.</li>
    <li>Explain why GPE lost = KE gained when there is no friction.</li>
    <li>Describe how friction dissipates energy to thermal stores.</li>
    <li>Calculate efficiency as a decimal and as a percentage.</li>
  </ul>
  <nav class="pager"><a href="./"><span>← Home</span>All subjects</a><a href="chemistry.html"><span>Next →</span>Atomic structure &amp; ionic bonding</a></nav>
</article>
EOT
stagehead physics
cat <<EOT
    <div class="hud hud-tr"><button class="btn" id="friction" type="button" aria-pressed="false"><span class="switch"></span><span class="lbl">Friction</span></button>$RESET</div>
EOT
DOCK='<div class="dock" aria-label="Energy stores">
    <div class="bar" data-hud-part="gpe" style="--c:#2f6bff"><label><i></i>GPE</label><output id="v-gpe">98.0 J</output><div class="track"><div class="fill" id="b-gpe"></div></div></div>
    <div class="bar" data-hud-part="ke" style="--c:#ff5a36"><label><i></i>KE</label><output id="v-ke">0.0 J</output><div class="track"><div class="fill" id="b-ke"></div></div></div>
    <div class="bar" data-hud-part="thermal" id="row-th" style="--c:#d99a00;opacity:.4"><label><i></i>Thermal</label><output id="v-th">0.0 J</output><div class="track"><div class="fill" id="b-th"></div></div></div>
    <div class="dock-calc"><span class="tot" id="etot">Σ 98.0 J</span><span id="calc"></span></div>
  </div>'
stagefoot "Fig. 1 · m = 2.0 kg · g = 9.8 N/kg"
unset DOCK
cat <<'EOT'
</main>
<script type="module" src="/src/topics/physics.js"></script>
</body>
</html>
EOT
} > physics.html
