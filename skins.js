/* CAK3D_Creations — card skins.
   Every build in catalog.js names a `skin`. The card is tinted with the build's
   own theme colours (th.a → --sa, th.b → --sb) and gets a small animated corner
   icon showing what the build is. Add an icon here, then set `skin` in catalog.js. */
(function () {
  // Icons draw in a 64×48 box. Classes: a/b fill with --sa/--sb, sa/sb stroke with them,
  // w = light fill, d = dark fill, ln = round line. Animation classes are in CSS below.
  const I = {
    subghz: '<path class="a" d="M10 33c3-8 13-11 20-7l7-4-3 7c2 6-3 11-10 11H16l-7 4 2-6c-3-1-3-4-1-5z"/><circle class="w" cx="29" cy="28" r="1.6"/><path class="sb ln dash" d="M36 14q4-9 8 0t8 0t8 0"/>',
    flock: '<g class="dr"><path class="sa ln fl" d="M6 20q5-7 10 0q5-7 10 0"/><path class="sb ln fl d2" d="M28 12q4-6 8 0q4-6 8 0"/><path class="sa ln fl d3" d="M40 28q4-6 8 0q4-6 8 0"/></g>',
    radar: '<circle class="sa ln" cx="32" cy="24" r="20" opacity=".5"/><circle class="sa ln" cx="32" cy="24" r="12" opacity=".4"/><g class="vb spin" style="transform-origin:32px 24px"><path class="a" opacity=".45" d="M32 24L32 4A20 20 0 0 1 49 14z"/></g><circle class="b blink" cx="42" cy="17" r="2.6"/><circle class="w" cx="32" cy="24" r="2"/>',
    wifi: '<circle class="a" cx="32" cy="38" r="3"/><path class="sa ln pul" d="M24 30a11 11 0 0 1 16 0"/><path class="sa ln pul d2" d="M18 24a19 19 0 0 1 28 0"/><path class="sb ln pul d3" d="M12 18a27 27 0 0 1 40 0"/>',
    jar: '<path class="sb ln" d="M4 40h56"/><rect class="a" x="8" y="22" width="12" height="17" rx="3"/><rect class="b" x="8" y="19" width="12" height="4" rx="1"/><g class="bob"><rect class="a" x="26" y="14" width="13" height="25" rx="3" opacity=".8"/><rect class="b" x="26" y="11" width="13" height="4" rx="1"/></g><rect class="a" x="45" y="26" width="11" height="13" rx="3" opacity=".6"/><rect class="b" x="45" y="23" width="11" height="4" rx="1"/>',
    boxes: '<path class="sa ln" d="M8 22L32 6l24 16"/><rect class="b" x="14" y="28" width="16" height="13" rx="2"/><rect class="a" x="32" y="28" width="16" height="13" rx="2"/><g class="bob"><rect class="a" x="23" y="15" width="16" height="12" rx="2" opacity=".85"/></g><path class="w" opacity=".5" d="M20 32h4M38 32h4M29 19h4" stroke="#fff" stroke-width="2"/>',
    alarm: '<path class="sb ln" d="M29 6a3 3 0 1 1 6 0"/><rect class="b" x="29.5" y="7" width="5" height="4" rx="1"/><circle class="a" cx="32" cy="28" r="17"/><circle class="d" cx="32" cy="28" r="13.5"/><g class="vb spin" style="transform-origin:32px 28px"><path class="sb ln" d="M32 28V18"/></g><path class="sa ln" d="M32 28l6 4"/><circle class="w" cx="32" cy="28" r="1.6"/><path class="sa ln pul" d="M9 18q-5 10 0 20"/><path class="sa ln pul" d="M55 18q5 10 0 20"/>',
    beacon: '<g class="pul"><path class="a" d="M32 14L4 5v18z" opacity=".45"/><path class="a" d="M32 14l28-9v18z" opacity=".45"/></g><path class="w" d="M28 19h8l3 22H25z"/><path class="a" d="M27.300 24h9.400l.9 6h-11.200zM25.700 35h12.600l.8 6H24.900z"/><path class="a" d="M26 10q6-8 12 0z"/><rect class="b" x="28" y="10" width="8" height="9"/><path class="sb ln" d="M4 44q7-6 14 0t14 0 14 0 14 0"/><circle class="w blink" cx="10" cy="33" r="1.300"/><circle class="w blink d2" cx="54" cy="31" r="1.300"/>',
    family: '<circle class="sa ln" cx="32" cy="27" r="19" opacity=".35" style="stroke-dasharray:4 5"/><circle class="b ping" cx="32" cy="38" r="3"/><g class="bob"><path class="a" d="M32 38c-7-9-10-13-10-18a10 10 0 0 1 20 0c0 5-3 9-10 18z"/><circle class="d" cx="32" cy="20" r="5.5"/><path class="w" d="M32 23.5l-3.200-3a2 2 0 0 1 3.200-2.300a2 2 0 0 1 3.200 2.300z"/></g><circle class="b blink" cx="10" cy="30" r="4"/><circle class="b blink d2" cx="54" cy="30" r="4"/>',
    iso: '<path class="a" d="M32 24l17 8-17 8-17-8z" opacity=".5"/><path class="a" d="M15 32l17 8v7l-17-8z" opacity=".75"/><path class="b" d="M49 32l-17 8v7l17-8z" opacity=".6"/><g class="dangle"><path class="w" d="M32 5l13 6-13 6-13-6z"/><path class="a" d="M19 11l13 6v9l-13-6z"/><path class="b" d="M45 11l-13 6v9l13-6z"/></g>',
    clipboard: '<rect class="b" x="14" y="6" width="36" height="40" rx="5" opacity=".85"/><rect class="a" x="24" y="3" width="16" height="7" rx="3"/><path class="w-ln" d="M28 18h16M28 28h16M28 38h10"/><path class="sa ln tick" d="M19 18l2 2 4-4"/><path class="sa ln tick d2" d="M19 28l2 2 4-4"/><path class="sa ln tick d3" d="M19 38l2 2 4-4"/>',
    map: '<path class="a" opacity=".55" d="M6 40l8-14 6 8 6-12 10 18z"/><path class="sb ln dash" d="M10 44q14-10 22-4t22-20"/><g class="bob"><path class="b" d="M52 4a7 7 0 0 1 7 7c0 6-7 13-7 13s-7-7-7-13a7 7 0 0 1 7-7z"/><circle class="w" cx="52" cy="11" r="2.4"/></g>',
    fold: '<rect class="a" x="10" y="8" width="20" height="34" rx="4"/><g class="fold"><rect class="b" x="31" y="8" width="20" height="34" rx="4"/></g><path class="w" d="M17 30a3 3 0 1 0 3 3V19l7-2v11" opacity=".9"/><circle class="w" cx="24" cy="31" r="2.6" opacity=".9"/>',
    wheel: '<rect class="d" x="16" y="2" width="32" height="44" rx="6"/><rect class="b" x="20" y="6" width="24" height="15" rx="2" opacity=".85"/><circle class="a" cx="32" cy="33" r="10"/><circle class="d" cx="32" cy="33" r="4"/><g class="vb spin" style="transform-origin:32px 33px"><circle class="w" cx="32" cy="25.5" r="1.8"/></g>',
    watch: '<rect class="b" x="25" y="1" width="14" height="10" rx="2" opacity=".7"/><rect class="b" x="25" y="37" width="14" height="10" rx="2" opacity=".7"/><circle class="a" cx="32" cy="24" r="15"/><circle class="d" cx="32" cy="24" r="12"/><g class="vb spin" style="transform-origin:32px 24px"><path class="sb ln" d="M32 24V14"/></g><path class="sa ln" d="M32 24h6" opacity=".8"/><circle class="w" cx="32" cy="24" r="1.6"/>',
    sensor: '<circle class="sa ln" cx="32" cy="10" r="5" stroke-dasharray="2 2.5"/><path class="sa ln" stroke-dasharray="2 2.5" d="M32 15v16M22 22h20M32 31l-7 13M32 31l7 13"/><g class="scan"><rect class="b" x="12" y="4" width="40" height="3" rx="1.5" opacity=".75"/></g>',
    globe: '<circle class="a" opacity=".25" cx="32" cy="24" r="18"/><circle class="sa ln" cx="32" cy="24" r="18"/><path class="sa ln" opacity=".6" d="M14 24h36M17 15h30M17 33h30"/><ellipse class="sa ln squish" cx="32" cy="24" rx="8" ry="18"/><g class="orbit"><circle class="b" cx="32" cy="2" r="2.8"/></g>',
    tv: '<path class="sb ln" d="M24 4l8 8 8-8"/><rect class="b" x="8" y="12" width="48" height="32" rx="6" opacity=".8"/><rect class="d" x="12" y="16" width="32" height="24" rx="4"/><g class="scan2"><rect class="a" x="12" y="16" width="32" height="3" opacity=".6"/></g><circle class="a" cx="50" cy="22" r="2.4"/><circle class="a" cx="50" cy="31" r="2.4" opacity=".6"/>',
    ghost: '<g class="bob"><path class="a" d="M18 44V22a14 14 0 0 1 28 0v22l-5-4-4 4-5-4-5 4-4-4z"/><g class="blink2"><circle class="d" cx="27" cy="23" r="3"/><circle class="d" cx="37" cy="23" r="3"/></g><path class="sb ln" d="M27 31q5 4 10 0"/></g>',
    gauge: '<path class="sa ln" d="M10 38a22 22 0 0 1 44 0" opacity=".55"/><path class="sb ln" d="M44 21a22 22 0 0 1 10 17"/><path class="sa ln" opacity=".7" d="M14 30l3 1M20 21l2 2M32 16v3M44 21l-2 2"/><g class="needle"><path class="sb ln" d="M32 38L32 20"/></g><circle class="a" cx="32" cy="38" r="4"/>',
    phones: '<rect class="a" x="4" y="6" width="18" height="34" rx="4"/><rect class="d" x="7" y="10" width="12" height="22" rx="2"/><rect class="b" x="42" y="6" width="18" height="34" rx="4"/><rect class="d" x="45" y="10" width="12" height="22" rx="2"/><path class="sa ln dash" d="M24 22h16"/><circle class="w blink" cx="51" cy="21" r="2"/>',
    cube: '<g class="bob"><path class="a" d="M32 6l18 9-18 9-18-9z"/><path class="b" d="M14 15l18 9v20l-18-9z" opacity=".85"/><path class="b" d="M50 15l-18 9v20l18-9z" opacity=".6"/></g>',
    truck: '<g class="bump"><rect class="a" x="6" y="16" width="30" height="16" rx="3"/><path class="b" d="M36 20h10l8 8v4H36z"/><rect class="w" x="40" y="22" width="6" height="5" rx="1" opacity=".7"/></g><g class="spin"><circle class="d" cx="16" cy="34" r="5"/><path class="sb ln" d="M16 30v8"/></g><g class="spin"><circle class="d" cx="46" cy="34" r="5"/><path class="sb ln" d="M46 30v8"/></g><path class="sa ln dash" d="M2 45h60" opacity=".6"/>',
    monitor: '<rect class="b" x="6" y="4" width="52" height="32" rx="4" opacity=".85"/><rect class="d" x="10" y="8" width="44" height="24" rx="2"/><path class="sa ln" d="M15 15h14M15 21h20M15 27h8"/><rect class="a blink" x="25" y="24" width="5" height="6"/><path class="sb ln" d="M32 36v6M22 44h20"/>',
    paper: '<rect class="w" x="10" y="6" width="40" height="38" rx="3" opacity=".9"/><rect class="b" x="14" y="10" width="32" height="6" rx="1"/><path class="sa ln" d="M14 22h14M14 28h14M14 34h14M32 22h14M32 28h14M32 34h10" stroke-width="2.2"/><circle class="a pul" cx="50" cy="8" r="6"/>',
    pulse: '<rect class="d" x="4" y="6" width="56" height="36" rx="5"/><path class="sa ln" opacity=".25" d="M4 24h56"/><path class="sb ln dash2" d="M6 24h12l4-10 6 22 5-16 3 4h22"/>',
    pet: '<path class="a" d="M32 3c12 0 20 12 20 24s-9 19-20 19-20-7-20-19S20 3 32 3z"/><rect class="d" x="20" y="16" width="24" height="18" rx="3"/><g class="blink2"><rect class="b" x="26" y="21" width="3" height="4"/><rect class="b" x="35" y="21" width="3" height="4"/></g><path class="sb ln" d="M28 29h8"/><circle class="b" cx="25" cy="40" r="2"/><circle class="b" cx="32" cy="42" r="2"/><circle class="b" cx="39" cy="40" r="2"/>',
    ball: '<g class="wobble"><path class="a" d="M14 24a18 18 0 0 1 36 0z"/><path class="w" d="M14 24a18 18 0 0 0 36 0z"/><path class="d-ln" d="M14 24h36"/><circle class="w" cx="32" cy="24" r="5.5" stroke="#1a1a1a" stroke-width="3"/></g>',
    eyes: '<rect class="b" x="6" y="6" width="52" height="36" rx="5" opacity=".85"/><rect class="d" x="10" y="10" width="44" height="28" rx="3"/><g class="look"><g class="blink2"><rect class="a" x="18" y="16" width="10" height="16" rx="5"/><rect class="a" x="36" y="16" width="10" height="16" rx="5"/></g></g>',
    wrench: '<path class="b" opacity=".85" d="M8 8h48a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H24l-10 8v-8H8a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4z"/><g class="tilt"><path class="w" d="M38 12a8 8 0 0 0-7 11L20 34l4 4 11-11a8 8 0 0 0 11-7l-5 3-4-1-1-4z"/></g>',
    team: '<rect class="d" x="18" y="2" width="28" height="44" rx="5"/><rect class="sa ln" x="18" y="2" width="28" height="44" rx="5" fill="none"/><circle class="a" cx="25" cy="16" r="3.5"/><circle class="b bob" cx="32" cy="14" r="4"/><circle class="a" cx="39" cy="16" r="3.5"/><path class="sa ln" d="M23 28h18M23 34h12"/><rect class="b" x="23" y="38" width="10" height="3" rx="1.5"/>',
    bag: '<path class="sb ln" d="M24 16v-4a8 8 0 0 1 16 0v4"/><path class="a" d="M14 16h36l-3 28H17z"/><path class="w" opacity=".9" d="M32 25l1.6 3.4 3.4 1.6-3.4 1.6L32 35l-1.6-3.4L27 30l3.4-1.6z"/><path class="b tw" d="M54 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/><path class="b tw d2" d="M8 10l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"/>',
    kvm: '<rect class="a" x="2" y="10" width="26" height="20" rx="3" opacity=".85"/><rect class="b" x="36" y="10" width="26" height="20" rx="3" opacity=".85"/><path class="sa ln" d="M15 30v6M9 38h12M49 30v6M43 38h12"/><g class="glide"><path class="w" d="M12 14v11l3-3 2 5 2-1-2-5h4z"/></g>',
    bot: '<path class="sb ln" d="M32 10V4"/><circle class="b blink" cx="32" cy="4" r="3"/><rect class="a" x="14" y="10" width="36" height="28" rx="8"/><rect class="d" x="19" y="16" width="26" height="14" rx="5"/><g class="blink2"><circle class="b" cx="26" cy="23" r="3"/><circle class="b" cx="38" cy="23" r="3"/></g><rect class="a" x="8" y="20" width="5" height="10" rx="2"/><rect class="a" x="51" y="20" width="5" height="10" rx="2"/><path class="sa ln" d="M24 42h16"/>',
    hole: '<circle class="b pul" cx="32" cy="24" r="14" opacity=".35"/><circle class="d" cx="32" cy="24" r="9"/><circle class="sb ln" cx="32" cy="24" r="10" stroke-width="2"/><ellipse class="sa ln dash" cx="32" cy="26" rx="28" ry="7"/><circle class="w tw" cx="6" cy="8" r="1.6"/><circle class="w tw d2" cx="56" cy="6" r="1.4"/><circle class="w tw d3" cx="52" cy="42" r="1.4"/>',
    zen: '<rect class="a" x="3" y="12" width="58" height="32" rx="5" opacity=".28"/><path class="sa ln rake" d="M7 20q7-4 14 0t14 0t14 0t10 0M7 28q7-4 14 0t14 0t14 0t10 0M7 36q7-4 14 0t14 0t14 0t10 0" stroke-width="2"/><ellipse class="d" cx="41" cy="28" rx="8" ry="5.5"/><ellipse class="sa ln" cx="41" cy="28" rx="12" ry="8.5" stroke-width="1.5" opacity=".7"/><ellipse class="b fall" cx="16" cy="4" rx="3" ry="2"/><ellipse class="b fall d3" cx="54" cy="2" rx="2.6" ry="1.8"/>',
    spider: '<path class="sa ln" opacity=".5" stroke-width="1.3" d="M2 2L34 2M2 2L2 34M2 2L26 26M2 2L32 15M2 2L15 32M11 2Q10 10 2 11M20 2Q18 13 13 18Q10 21 2 20M30 2Q28 18 20 23Q14 29 2 30"/><g class="dangle"><path class="sa ln" stroke-width="1.2" d="M46 -10v18"/><path class="sb ln" stroke-width="2.2" d="M39 16l-8-7M38 21h-10M39 26l-8 6M40 30l-5 8M53 16l8-7M54 21h10M53 26l8 6M52 30l5 8"/><ellipse cx="46" cy="25" rx="7.5" ry="9" style="fill:#191b1e;stroke:var(--sa);stroke-width:1.6"/><circle cx="46" cy="13" r="4.5" style="fill:#191b1e;stroke:var(--sa);stroke-width:1.6"/><path class="b" d="M46 19l3 5-3 5-3-5z"/></g>',
    node: '<rect class="a" x="16" y="20" width="28" height="24" rx="4" opacity=".85"/><rect class="d" x="23" y="26" width="14" height="12" rx="2"/><path class="w-ln" stroke-width="1.5" d="M20 24v16M40 24v16"/><path class="sa ln" d="M30 20V8"/><path class="sa ln pul" d="M24 10a8 8 0 0 1 12 0"/><path class="sb ln pul d2" d="M19 5a15 15 0 0 1 22 0"/><path class="sb ln dash" stroke-width="2" d="M46 30q3-6 6 0t6 0"/><path class="sb ln dash" stroke-width="2" d="M2 30q3-6 6 0t6 0"/>',
    threat: '<rect class="d" x="2" y="6" width="60" height="36" rx="4"/><path class="sb ln" opacity=".3" style="stroke-width:.8" d="M2 18h60M2 30h60M17 6v36M32 6v36M47 6v36"/><path class="sb" opacity=".45" style="fill:var(--sb)" d="M8 14q6-4 12 0l2 6-6 4-6-3zM28 12q8-3 14 1l-2 8-8 1zM44 22q6-2 10 2l-2 8-6 2-3-6zM24 28l6 2-2 8-5-3z"/><circle class="a" cx="36" cy="17" r="2.6"/><circle class="sa ln ping" cx="36" cy="17" r="3" style="stroke-width:1.2"/><circle class="a" cx="50" cy="29" r="2"/><circle class="sa ln ping d2" cx="50" cy="29" r="3" style="stroke-width:1.2"/><circle class="a" cx="14" cy="18" r="2"/><circle class="sa ln ping d3" cx="14" cy="18" r="3" style="stroke-width:1.2"/>',
  };
  // ZeeT's typing bubble + voice-note reply is HTML rather than SVG.
  const CHAT = '<span class="skin-ic skin-chat-ic" aria-hidden="true"><span class="cb a"><i></i><i></i><i></i></span><span class="cb b"><b></b><b></b><b></b><b></b></span></span>';

  const icon = (k) => k === 'chat' ? CHAT : (I[k] ? `<svg class="skin-ic" viewBox="0 0 64 48" aria-hidden="true">${I[k]}</svg>` : '');

  const css = `
  .skin-ic{position:absolute;top:14px;right:12px;width:62px;height:48px;pointer-events:none;overflow:visible}
  .skin-ic .a{fill:var(--sa)}.skin-ic .b{fill:var(--sb)}.skin-ic .w{fill:#f4f1ea}.skin-ic .d{fill:#0a0d10}
  .skin-ic .sa,.skin-ic .sb,.skin-ic .ln,.skin-ic .w-ln,.skin-ic .d-ln{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
  .skin-ic .sa{stroke:var(--sa)}.skin-ic .sb{stroke:var(--sb)}.skin-ic .w-ln{stroke:#f4f1ea;opacity:.8}.skin-ic .d-ln{stroke:#1a1a1a}
  .skin-ic g,.skin-ic path,.skin-ic circle,.skin-ic rect,.skin-ic ellipse{transform-box:fill-box;transform-origin:center}
  .skin-ic .d2{animation-delay:.25s!important}.skin-ic .d3{animation-delay:.5s!important}
  .skin-ic .bob{animation:sk-bob 2.4s ease-in-out infinite}
  .skin-ic .spin{animation:sk-spin 3s linear infinite}
  .skin-ic .blink{animation:sk-blink 1.4s ease-in-out infinite}
  .skin-ic .blink2{animation:sk-blink2 4s infinite}
  .skin-ic .pul{animation:sk-pul 1.8s ease-in-out infinite}
  .skin-ic .fl{animation:sk-fl .7s ease-in-out infinite}
  .skin-ic .dr{animation:sk-dr 5s ease-in-out infinite}
  .skin-ic .dash{stroke-dasharray:4 5;animation:sk-dash 1.2s linear infinite}
  .skin-ic .dash2{stroke-dasharray:90;animation:sk-ekg 2.2s linear infinite}
  .skin-ic .tick{animation:sk-tick 2.6s ease-in-out infinite}
  .skin-ic .fold{transform-origin:left center;animation:sk-fold 2.8s ease-in-out infinite}
  .skin-ic .scan{animation:sk-scan 2.4s ease-in-out infinite alternate}
  .skin-ic .scan2{animation:sk-scan2 2s linear infinite}
  .skin-ic .squish{animation:sk-squish 3s ease-in-out infinite}
  .skin-ic .orbit{transform-box:view-box;transform-origin:32px 24px;animation:sk-spin 5s linear infinite}
  .skin-ic .needle{transform-origin:center bottom;animation:sk-needle 2.6s ease-in-out infinite}
  .skin-ic .bump{animation:sk-bump .5s ease-in-out infinite}
  .skin-ic .wobble{transform-origin:center bottom;animation:sk-wob 2.4s ease-in-out infinite}
  .skin-ic .look{animation:sk-look 5s ease-in-out infinite}
  .skin-ic .tilt{animation:sk-tilt 2.2s ease-in-out infinite}
  .skin-ic .tw{animation:sk-tw 1.6s ease-in-out infinite}
  .skin-ic .glide{animation:sk-glide 3.2s ease-in-out infinite}
  .skin-ic .vb{transform-box:view-box}
  .skin-ic .rake{stroke-dasharray:6 3;animation:sk-dash 4s linear infinite}
  .skin-ic .dangle{animation:sk-dangle 3s ease-in-out infinite}
  .skin-ic .ping{animation:sk-ping 2s ease-out infinite}
  .skin-ic .fall{animation:sk-fall 3.4s ease-in infinite}
  @keyframes sk-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  @keyframes sk-spin{to{transform:rotate(360deg)}}
  @keyframes sk-blink{0%,100%{opacity:1}50%{opacity:.2}}
  @keyframes sk-blink2{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
  @keyframes sk-pul{0%,100%{opacity:.35}50%{opacity:1}}
  @keyframes sk-fl{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.4)}}
  @keyframes sk-dr{0%,100%{transform:translateX(-3px)}50%{transform:translateX(4px)}}
  @keyframes sk-dash{to{stroke-dashoffset:-18}}
  @keyframes sk-ekg{from{stroke-dashoffset:90}to{stroke-dashoffset:-90}}
  @keyframes sk-tick{0%,15%{opacity:0}35%,85%{opacity:1}100%{opacity:0}}
  @keyframes sk-fold{0%,25%,100%{transform:scaleX(1)}55%,75%{transform:scaleX(.12)}}
  @keyframes sk-scan{from{transform:translateY(0)}to{transform:translateY(36px)}}
  @keyframes sk-scan2{from{transform:translateY(0)}to{transform:translateY(21px)}}
  @keyframes sk-squish{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.15)}}
  @keyframes sk-needle{0%,100%{transform:rotate(-65deg)}60%{transform:rotate(55deg)}75%{transform:rotate(45deg)}}
  @keyframes sk-bump{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}
  @keyframes sk-wob{0%,60%,100%{transform:rotate(0)}68%{transform:rotate(-14deg)}76%{transform:rotate(12deg)}84%{transform:rotate(-6deg)}}
  @keyframes sk-look{0%,35%,100%{transform:translateX(0)}45%,60%{transform:translateX(-5px)}70%,85%{transform:translateX(5px)}}
  @keyframes sk-tilt{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(10deg)}}
  @keyframes sk-tw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.1)}}
  @keyframes sk-glide{0%,10%{transform:translateX(0)}45%,60%{transform:translateX(34px)}95%,100%{transform:translateX(0)}}
  @keyframes sk-dangle{0%,100%{transform:translateY(-4px)}50%{transform:translateY(4px)}}
  @keyframes sk-ping{0%{transform:scale(.6);opacity:1}100%{transform:scale(3.2);opacity:0}}
  @keyframes sk-fall{0%{transform:translate(0,0) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(6px,14px) rotate(160deg);opacity:0}}
  @media (prefers-reduced-motion:reduce){.skin-ic *{animation:none!important}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  window.CAK3D_SKINS = { icon };
})();
