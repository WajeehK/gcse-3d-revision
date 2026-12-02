{
cat partials/head.html
cat <<'EOT'
<title>Circle theorems · Maths · Folio</title>
<meta name="description" content="Interactive GCSE/IGCSE circle theorems with draggable points and live angles.">
</head>
<body class="s-maths" data-topic="m-circle-theorems">
EOT
topbar maths Maths "Circle theorems"
cat <<'EOT'
<main class="topic">
<article class="notes">
  <p class="eyebrow">Maths · Geometry</p>
  <h1>Circle theorems</h1>
  <p class="lede">Drag the points round the circle. The angles change, but the relationships between them stay the same. Use the timeline to step through three theorems.</p>

  <h2><span class="n">01</span>Angle at the centre</h2>
  <p>The <span class="term" data-part="angleCentre">angle at the centre</span> is twice the <span class="term" data-part="angleCirc">angle at the circumference</span> when both are subtended by the same arc. O is the <span class="term" data-part="centre">centre</span>, and P can be anywhere on the <span class="term" data-part="circumference">circumference</span> on the opposite side of the arc.</p>
  <div class="eq-card"><div class="eq-row"><span class="tex">\angle AOB = 2 \times \angle APB</span><small>look for an<br>“arrowhead” shape</small></div></div>
  <p>OA and OB are both <span class="term" data-part="radius">radii</span>, so triangle AOB is isosceles. That fact comes up a lot in longer questions.</p>

  <h2><span class="n">02</span>Angle in a semicircle</h2>
  <p>If AB is a <span class="term" data-part="diameter">diameter</span>, the angle at P is always 90°. It's a special case of theorem 1: the angle at the centre is a straight line (180°), and half of 180° is 90°.</p>
  <div class="eq-card"><div class="eq-row"><span class="tex">AB \text{ diameter} \;\Rightarrow\; \angle APB = 90^\circ</span><small>triangle drawn<br>in a semicircle</small></div></div>

  <h2><span class="n">03</span>Angles in the same segment</h2>
  <p>A <span class="term" data-part="chord">chord</span> AB splits the circle into two <span class="term" data-part="segment">segments</span>. Angles at the circumference subtended by the same chord in the same segment are equal.</p>
  <div class="eq-card"><div class="eq-row"><span class="tex">\angle APB = \angle AQB</span><small>look for a<br>“bow-tie” shape</small></div></div>
  <div class="callout"><strong>Try it:</strong> drag Q into the other segment. The two angles now add up to 180°. That's the cyclic quadrilateral theorem: opposite angles sum to 180°.</div>

  <div class="worked">
    <span class="lbl">Worked example</span>
    <p><b>a)</b> O is the centre and ∠AOB = 130°. P is on the major arc. Find ∠APB.</p>
    <p><span class="tex">\angle APB = 130^\circ \div 2 = 65^\circ</span>, because the angle at the centre is twice the angle at the circumference.</p>
    <p><b>b)</b> AB is a diameter and ∠PAB = 34°. Find ∠PBA.</p>
    <p>∠APB = 90° (angle in a semicircle), so <span class="tex">\angle PBA = 180^\circ - 90^\circ - 34^\circ = 56^\circ</span> (angles in a triangle add up to 180°).</p>
  </div>

  <h2><span class="n">04</span>Checklist</h2>
  <ul class="checklist">
    <li>State the angle at the centre theorem and spot the arrowhead shape.</li>
    <li>Recognise a triangle in a semicircle and use the 90° angle.</li>
    <li>Spot the bow-tie shape for angles in the same segment.</li>
    <li>Write a correct reason in words for every step.</li>
    <li>Combine circle theorems with other angle facts, such as isosceles triangles made by radii.</li>
  </ul>
  <nav class="pager"><a href="./"><span>← Home</span>All subjects</a><a href="physics.html"><span>Next →</span>Energy transfers</a></nav>
</article>
EOT
stagehead maths
cat <<EOT
    <div class="hud hud-tl" id="thm">
      <h3><span id="thm-n">Theorem 1</span></h3>
      <div class="thm-vals" id="thm-vals"></div>
      <div class="sub" id="thm-check"></div>
    </div>
    <div class="hud hud-tr"><span class="hint">Drag the points</span>$RESET</div>
EOT
stagefoot "Fig. 2 · r = 3 · angles snap to 1°"
cat <<'EOT'
</main>
<script type="module" src="/src/topics/maths.js"></script>
</body>
</html>
EOT
} > maths.html
