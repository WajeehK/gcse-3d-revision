{
cat partials/head.html
cat <<'EOT'
<title>The animal cell · Biology · Folio</title>
<meta name="description" content="Interactive 3D GCSE/IGCSE biology: explore the parts of an animal cell and what they do.">
</head>
<body class="s-biology" data-topic="b-animal-cell">
EOT
topbar biology Biology "The animal cell"
cat <<'EOT'
<main class="topic">
<article class="notes">
  <p class="eyebrow">Biology · Cell biology</p>
  <h1>The animal cell</h1>
  <p class="lede">Animal cells are eukaryotic, which means their genetic material is enclosed in a nucleus. Turn the cell over, cut it open with the timeline and find out what each part does.</p>

  <h2><span class="n">01</span>Parts and their functions</h2>
  <dl class="organelles">
    <div><dt><i style="--c:#6a4fc9"></i><span class="term" data-part="nucleus">Nucleus</span></dt><dd>Contains genetic material (DNA, arranged in chromosomes) that controls the activities of the cell.</dd></div>
    <div><dt><i style="--c:#c2417f"></i><span class="term" data-part="membrane">Cell membrane</span></dt><dd>Controls which substances move into and out of the cell. It is partially permeable.</dd></div>
    <div><dt><i style="--c:#e9b8a6"></i><span class="term" data-part="cytoplasm">Cytoplasm</span></dt><dd>A jelly-like liquid where most of the cell's chemical reactions happen. It contains enzymes that control these reactions.</dd></div>
    <div><dt><i style="--c:#ff8a3d"></i><span class="term" data-part="mito">Mitochondria</span></dt><dd>Where aerobic respiration happens, releasing energy for the cell.</dd></div>
    <div><dt><i style="--c:#2b3a55"></i><span class="term" data-part="ribo">Ribosomes</span></dt><dd>Where proteins are made (protein synthesis).</dd></div>
  </dl>
  <div class="callout"><strong>More energy, more mitochondria:</strong> cells that need lots of energy, such as muscle cells and sperm cells, contain many more mitochondria.</div>

  <h2><span class="n">02</span>Animal vs plant cells</h2>
  <p>Plant cells have all five of these parts as well. They also have three structures animal cells don't have.</p>
  <table class="ptable cmp">
    <thead><tr><th>Structure</th><th>Animal</th><th>Plant</th></tr></thead>
    <tbody>
      <tr><td>Nucleus, cell membrane, cytoplasm, mitochondria, ribosomes</td><td class="y">✓</td><td class="y">✓</td></tr>
      <tr><td>Cell wall (made of cellulose, strengthens the cell)</td><td class="x">✗</td><td class="y">✓</td></tr>
      <tr><td>Chloroplasts (absorb light for photosynthesis)</td><td class="x">✗</td><td class="y">✓</td></tr>
      <tr><td>Permanent vacuole (filled with cell sap)</td><td class="x">✗</td><td class="y">✓</td></tr>
    </tbody>
  </table>

  <h2><span class="n">03</span>Size and magnification</h2>
  <p>A typical animal cell is about 10–30&nbsp;µm across. You can see the nucleus with a light microscope, but ribosomes are far too small. You need an electron microscope, which has a much higher resolution.</p>
  <div class="eq-card">
    <div class="eq-row"><span class="tex">\text{magnification} = \dfrac{\text{image size}}{\text{real size}}</span><small>use the same<br>units for both</small></div>
    <div class="eq-row"><span class="tex">1\ \text{mm} = 1000\ \mu\text{m}</span><small>micrometres</small></div>
  </div>
  <div class="worked">
    <span class="lbl">Worked example</span>
    <p>The image of a cell is 25&nbsp;mm across at ×1000 magnification. What is its real size in µm?</p>
    <p><span class="tex">\text{real size} = \dfrac{25\ \text{mm}}{1000} = 0.025\ \text{mm} = 25\ \mu\text{m}</span></p>
  </div>

  <h2><span class="n">04</span>Checklist</h2>
  <ul class="checklist">
    <li>Label the nucleus, cell membrane, cytoplasm, mitochondria and ribosomes on a diagram.</li>
    <li>Give the function of each part.</li>
    <li>Name three structures found in plant cells but not animal cells.</li>
    <li>Explain why ribosomes can only be seen with an electron microscope.</li>
    <li>Use magnification = image size ÷ real size and convert between mm and µm.</li>
  </ul>
  <nav class="pager"><a href="./"><span>← Home</span>All subjects</a><a href="maths.html"><span>Next →</span>Circle theorems</a></nav>
</article>
EOT
stagehead biology
cat <<EOT
    <div class="hud hud-tl legend">
      <h3><span>Organelles</span></h3>
      <button type="button" data-part="nucleus"><i style="--c:#6a4fc9"></i>Nucleus</button>
      <button type="button" data-part="membrane"><i style="--c:#c2417f"></i>Cell membrane</button>
      <button type="button" data-part="cytoplasm"><i style="--c:#e9b8a6"></i>Cytoplasm</button>
      <button type="button" data-part="mito"><i style="--c:#ff8a3d"></i>Mitochondria</button>
      <button type="button" data-part="ribo"><i style="--c:#2b3a55"></i>Ribosomes</button>
    </div>
    <div class="hud hud-tr"><button class="btn" id="labels" type="button" aria-pressed="false"><span class="switch"></span><span class="lbl">Labels</span></button>$RESET</div>
EOT
INFO_CLS=info-wide stagefoot "Fig. 4 · animal cell · ≈ 20 µm across"
cat <<'EOT'
</main>
<script type="module" src="/src/topics/biology.js"></script>
</body>
</html>
EOT
} > biology.html
