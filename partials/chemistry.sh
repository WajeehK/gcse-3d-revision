{
cat partials/head.html
cat <<'EOT'
<title>Atomic structure &amp; ionic bonding · Chemistry · Folio</title>
<meta name="description" content="Interactive 3D GCSE/IGCSE chemistry: Bohr models of sodium and chlorine forming Na+ and Cl- ions.">
</head>
<body class="s-chemistry" data-topic="c-ionic-bonding">
EOT
topbar chemistry Chemistry "Atomic structure &amp; ionic bonding"
cat <<'EOT'
<main class="topic">
<article class="notes">
  <p class="eyebrow">Chemistry · Bonding</p>
  <h1>Atomic structure &amp; ionic bonding</h1>
  <p class="lede">Sodium gives its outer electron to chlorine. Scrub the timeline to watch two neutral atoms become oppositely charged ions held together by an ionic bond.</p>

  <h2><span class="n">01</span>Inside an atom</h2>
  <p>An atom has a tiny <span class="term" data-part="nucleus">nucleus</span> made of protons and neutrons. Electrons sit around it in <span class="term" data-part="shells">electron shells</span>. Atoms are neutral because they have equal numbers of protons and electrons.</p>
  <table class="ptable">
    <thead><tr><th>Particle</th><th>Relative mass</th><th>Relative charge</th></tr></thead>
    <tbody>
      <tr><td><i class="sw" style="--c:#e5484d"></i>Proton</td><td>1</td><td>+1</td></tr>
      <tr><td><i class="sw" style="--c:#bdb6a6"></i>Neutron</td><td>1</td><td>0</td></tr>
      <tr><td><i class="sw" style="--c:#24314b"></i>Electron</td><td>very small (about 1/1836)</td><td>−1</td></tr>
    </tbody>
  </table>
  <div class="eq-card">
    <div class="eq-row"><span class="tex">{}^{23}_{11}\text{Na}:\ 11p,\ 12n,\ 11e^- \to 2,8,1</span><small>neutrons =<br>mass no. − atomic no.</small></div>
    <div class="eq-row"><span class="tex">{}^{35}_{17}\text{Cl}:\ 17p,\ 18n,\ 17e^- \to 2,8,7</span><small>shells hold<br>2, then 8, then 8</small></div>
  </div>

  <h2><span class="n">02</span>Electron transfer</h2>
  <p>Sodium is in Group 1, so it has one <span class="term" data-part="outer">outer electron</span>. Chlorine is in Group 7 and has seven. When they react, sodium transfers its outer electron to chlorine. Both end up with a full outer shell, the same electron arrangement as a noble gas.</p>
  <div class="eq-card">
    <div class="eq-row"><span class="tex">\text{Na} \rightarrow \text{Na}^{+} + e^{-}</span><small>loses an electron<br>(oxidised)</small></div>
    <div class="eq-row"><span class="tex">\text{Cl} + e^{-} \rightarrow \text{Cl}^{-}</span><small>gains an electron<br>(reduced)</small></div>
  </div>
  <p style="font-size:14.5px">Chlorine really exists as Cl<sub>2</sub> molecules, so the full equation is <span class="tex">2\text{Na} + \text{Cl}_2 \rightarrow 2\text{NaCl}</span>. The model shows one atom of each so the transfer is easy to follow.</p>

  <h2><span class="n">03</span>Ions and the ionic bond</h2>
  <p>Sodium becomes a <span class="term" data-part="naion">positive ion</span>, Na⁺ [2,8]. Chlorine becomes a <span class="term" data-part="clion">negative ion</span>, Cl⁻ [2,8,8], called a chloride ion. The oppositely charged ions are held together by strong <span class="term" data-part="attraction">electrostatic attraction</span>. That attraction is the ionic bond.</p>
  <p>In solid sodium chloride the ions form a giant ionic lattice, with these forces acting in all directions. Lots of energy is needed to overcome them, so NaCl has a high melting point.</p>
  <div class="callout"><strong>Dot-and-cross diagrams:</strong> draw one atom's electrons as dots and the other's as crosses. In the model sodium's electrons are orange and chlorine's are green, so you can see where the transferred electron came from.</div>

  <div class="worked">
    <span class="lbl">Exam question · 4 marks</span>
    <p>Describe what happens when sodium reacts with chlorine to form sodium chloride. Answer in terms of electrons.</p>
    <p>1. Each sodium atom loses one electron, its outer electron.<br>2. Each chlorine atom gains one electron.<br>3. This forms Na⁺ and Cl⁻ ions, each with a full outer shell.<br>4. The oppositely charged ions are attracted by strong electrostatic forces.</p>
  </div>

  <h2><span class="n">04</span>Checklist</h2>
  <ul class="checklist">
    <li>Work out protons, neutrons and electrons from the atomic number and mass number.</li>
    <li>Write electron arrangements for the first 20 elements.</li>
    <li>Explain why Group 1 metals form 1+ ions and Group 7 non-metals form 1− ions.</li>
    <li>Draw dot-and-cross diagrams for ionic compounds such as NaCl and MgO.</li>
    <li>Describe the ionic bond as electrostatic attraction between oppositely charged ions.</li>
  </ul>
  <nav class="pager"><a href="./"><span>← Home</span>All subjects</a><a href="biology.html"><span>Next →</span>The animal cell</a></nav>
</article>
EOT
stagehead chemistry
cat <<EOT
    <div class="hud hud-tc" id="eqs"><span id="eq1">Na → Na⁺ + e⁻</span><span class="dotsep"></span><span id="eq2">Cl + e⁻ → Cl⁻</span></div>
    <div class="hud hud-tr">$RESET</div>
EOT
stagefoot "Fig. 3 · Bohr model · not to scale"
cat <<'EOT'
</main>
<script type="module" src="/src/topics/chemistry.js"></script>
</body>
</html>
EOT
} > chemistry.html
