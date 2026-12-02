# usage: topbar <subject-key> <Subject> <Topic>
topbar() {
  local cur="$1"
  nav=""
  for s in maths:Maths physics:Physics chemistry:Chemistry biology:Biology; do
    k=${s%%:*}; n=${s##*:}
    if [ "$k" = "$cur" ]; then nav+="<a href=\"subject.html?s=$k\" aria-current=\"page\">$n</a>"; else nav+="<a href=\"subject.html?s=$k\">$n</a>"; fi
  done
  cat <<EOT
<header class="topbar">
  <a class="brand" href="./" aria-label="Folio home"><svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1c2333"/><path d="M16 6l9 5v10l-9 5-9-5V11z" fill="none" stroke="#f4f0e7" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 16l9-5M16 16v10M16 16l-9-5" stroke="#f4f0e7" stroke-width="1.2" opacity=".55"/><path d="M16 16l9-5v10l-9 5z" fill="var(--accent)"/></svg>Folio<small>GCSE · IGCSE</small></a>
  <div class="crumbs"><span class="sep">/</span><span class="dot"></span><a class="subj" href="subject.html?s=$1">$2</a><span class="sep subj">/</span><b>$3</b></div>
  <nav class="subnav" aria-label="Subjects">$nav</nav>
</header>
EOT
}
stagehead() {
  cat <<EOT
<div class="stage-col"><div class="stage-wrap">
  <div class="stage" id="stage" style="--vt: art-$1">
    <div class="stage-canvas"></div>
    <span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>
EOT
}
stagefoot() {
  cat <<EOT
    <div class="hud info ${INFO_CLS:-}" aria-live="polite"></div>
    <div class="stage-title">$1</div>
  </div>
${DOCK:-}
  <div id="timeline"></div>
</div></div>
EOT
}
RESET='<button class="btn" data-reset type="button" title="Reset view"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9"/><path d="M2.5 2.5v3h3"/></svg><span class="lbl">Reset view</span></button>'
