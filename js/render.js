(function () {
  var C = Roak.colors;

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }

  function fill(ctx, color) { ctx.fillStyle = color; ctx.fill(); }

  function ellipse(ctx, x, y, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    fill(ctx, color);
  }

  function rect(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function roundRect(ctx, x, y, w, h, r, color) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    fill(ctx, color);
  }

  function wash(ctx, x, y, w, h, color, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function glow(ctx, x, y, r, color, a) {
    var g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function sky(ctx, dusk, smokeHeavy) {
    var g = ctx.createLinearGradient(0, 0, 0, 280);
    if (dusk) {
      g.addColorStop(0, "#3A342C");
      g.addColorStop(0.35, "#6A5344");
      g.addColorStop(0.7, "#B18458");
      g.addColorStop(1, "#D4B48A");
    } else {
      g.addColorStop(0, "#6A736C");
      g.addColorStop(0.45, "#A89878");
      g.addColorStop(1, "#C9B48A");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, Roak.W, 300);
    glow(ctx, 790, 118, 70, "rgba(242,180,53,0.55)", 0.9);
    ellipse(ctx, 790, 118, 22, 22, "#F2D59A");
    if (smokeHeavy) {
      wash(ctx, 0, 0, 420, 180, "#2E2A26", 0.18);
    }
  }

  function hills(ctx, y) {
    ctx.beginPath();
    ctx.moveTo(0, y + 40);
    ctx.quadraticCurveTo(180, y - 18, 360, y + 16);
    ctx.quadraticCurveTo(560, y + 48, 760, y + 8);
    ctx.quadraticCurveTo(880, y - 10, 960, y + 24);
    ctx.lineTo(960, y + 90);
    ctx.lineTo(0, y + 90);
    ctx.closePath();
    fill(ctx, "#7A7368");
    ctx.beginPath();
    ctx.moveTo(0, y + 58);
    ctx.quadraticCurveTo(220, y + 20, 480, y + 50);
    ctx.quadraticCurveTo(740, y + 78, 960, y + 42);
    ctx.lineTo(960, y + 110);
    ctx.lineTo(0, y + 110);
    ctx.closePath();
    fill(ctx, "#8A8578");
  }

  function wheat(ctx, y, t, depth) {
    var x, h, sway;
    for (x = 0; x < Roak.W; x += depth > 2 ? 7 : 10) {
      sway = reduced() ? 0 : Math.sin(t * 1.2 + x * 0.04) * 3;
      h = 10 + ((x * 13) % 16) + depth * 3;
      ctx.strokeStyle = (x + depth) % 3 ? "#C9A84C" : "#A67B3C";
      ctx.lineWidth = depth > 2 ? 2.2 : 1.4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + sway, y - h * 0.6, x + sway * 1.4, y - h);
      ctx.stroke();
    }
  }

  function hedges(ctx, y) {
    var i, x;
    for (i = 0; i < 9; i++) {
      x = 20 + i * 108;
      ellipse(ctx, x + 28, y + 10, 34, 16, C.mossDeep);
      ellipse(ctx, x + 28, y, 28, 14, C.moss);
      ellipse(ctx, x + 34, y - 6, 16, 10, "#6A7848");
    }
  }

  function ground(ctx, y, color) {
    var g = ctx.createLinearGradient(0, y, 0, Roak.H);
    g.addColorStop(0, color);
    g.addColorStop(1, "#3A322C");
    ctx.fillStyle = g;
    ctx.fillRect(0, y, Roak.W, Roak.H - y);
  }

  function road(ctx, y, h) {
    ctx.fillStyle = "#5A4E42";
    ctx.beginPath();
    ctx.moveTo(0, y + 8);
    ctx.quadraticCurveTo(480, y - 6, 960, y + 10);
    ctx.lineTo(960, y + h);
    ctx.quadraticCurveTo(480, y + h + 10, 0, y + h - 4);
    ctx.closePath();
    ctx.fill();
    wash(ctx, 0, y, Roak.W, 4, "#3A322C", 0.35);
  }

  function smoke(ctx, x, y, t, amount, dark) {
    var i, k, sx, sy, r;
    for (i = 0; i < amount; i++) {
      k = reduced() ? (i / amount) * 0.7 : ((t * 0.28 + i / amount) % 1);
      sy = y - k * 78;
      sx = x + Math.sin(k * 6 + i) * 8 + k * 18;
      r = 6 + k * 16;
      ctx.save();
      ctx.globalAlpha = 0.28 * (1 - k);
      ellipse(ctx, sx, sy, r, r * 0.72, dark ? "#2E2A26" : "#8A8578");
      ctx.restore();
    }
  }

  function fire(ctx, x, y, t, strong) {
    var flick = reduced() ? 1 : 0.86 + Math.sin(t * 9) * 0.14;
    glow(ctx, x, y - 10, strong ? 46 : 32, "rgba(242,180,53,0.55)", 0.7);
    ellipse(ctx, x, y, 16, 6, "#3A322C");
    ctx.beginPath();
    ctx.moveTo(x - 8, y);
    ctx.quadraticCurveTo(x - 4, y - 18 * flick, x, y - 28 * flick);
    ctx.quadraticCurveTo(x + 6, y - 16 * flick, x + 9, y);
    ctx.closePath();
    fill(ctx, flick > 0.95 ? "#F6D27A" : C.flame);
    ctx.beginPath();
    ctx.moveTo(x - 3, y);
    ctx.quadraticCurveTo(x, y - 16 * flick, x + 3, y);
    ctx.closePath();
    fill(ctx, "#F6D27A");
  }

  function shadow(ctx, x, foot, w) {
    ellipse(ctx, x, foot + 2, w, 6, "rgba(20,16,12,0.28)");
  }

  function idle(t, seed) {
    if (reduced()) return 0;
    return Math.sin(t * 2.1 + seed) * 2.2;
  }

  function pose(unit, t) {
    var bob = idle(t, (unit && unit.row) || 0);
    var lunge = 0;
    var knock = 0;
    if (unit && unit.lunge > 0) lunge = (unit.team === "hero" ? 1 : -1) * (unit.lunge / 0.16) * 16;
    if (unit && unit.hurt > 0) knock = (unit.team === "hero" ? -1 : 1) * (unit.hurt / 0.18) * 8;
    return { bob: bob, x: lunge + knock };
  }

  function body(ctx, x, y, w, h, color) {
    roundRect(ctx, x, y, w, h, 6, color);
  }

  function head(ctx, x, y, skin, hair, hairH) {
    ellipse(ctx, x, y, 11, 12, skin);
    ctx.beginPath();
    ctx.ellipse(x, y - 6, 12, hairH || 8, 0, Math.PI, 0);
    fill(ctx, hair);
    ellipse(ctx, x - 3.5, y + 1, 1.3, 1.6, C.ink);
    ellipse(ctx, x + 3.5, y + 1, 1.3, 1.6, C.ink);
  }

  function grain(ctx) {
    var i, x, y;
    ctx.save();
    ctx.globalAlpha = 0.05;
    for (i = 0; i < 180; i++) {
      x = (i * 97) % Roak.W;
      y = (i * 53) % Roak.H;
      ctx.fillStyle = i % 2 ? "#D8CFBA" : "#2E2A26";
      ctx.fillRect(x, y, 18, 2);
    }
    ctx.restore();
  }

  function drawVallen(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 16 : 0);
    var down = unit && unit.down;
    shadow(ctx, X + 18, foot, 22);
    ctx.save();
    if (down) ctx.globalAlpha = 0.55;
    body(ctx, X + 8, y - 34, 10, 18, C.soot);
    body(ctx, X + 20, y - 34, 10, 18, "#3A322C");
    body(ctx, X + 6, y - 68, 28, 36, "#5A4636");
    rect(ctx, X + 6, y - 68, 28, 7, C.rust);
    rect(ctx, X + 16, y - 58, 6, 14, C.mail);
    head(ctx, X + 20, y - 80, C.skin, "#C9A84C", 9);
    ellipse(ctx, X + 38, y - 52, 13, 16, "#8D5A32");
    ellipse(ctx, X + 38, y - 52, 7, 9, C.steel);
    if (!down) {
      ctx.save();
      ctx.translate(X + 40, y - 48);
      ctx.rotate(unit && unit.lunge > 0 ? -0.7 : -0.2);
      roundRect(ctx, 0, -22, 5, 34, 2, C.steel);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawRunlan(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 16 : 0);
    var down = unit && unit.down;
    shadow(ctx, X + 16, foot, 18);
    ctx.save();
    if (down) ctx.globalAlpha = 0.55;
    body(ctx, X + 10, y - 36, 8, 22, C.soot);
    body(ctx, X + 20, y - 36, 8, 22, "#3A322C");
    body(ctx, X + 8, y - 74, 24, 40, C.green);
    rect(ctx, X + 10, y - 70, 8, 16, C.greenLit);
    head(ctx, X + 20, y - 86, C.skin, "#8A8578", 10);
    ellipse(ctx, X + 20, y - 96, 14, 8, C.green);
    if (!down) {
      ctx.strokeStyle = C.ochre;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(X + 34, y - 78);
      ctx.quadraticCurveTo(X + (unit && unit.lunge > 0 ? 52 : 44), y - 52, X + 34, y - 26);
      ctx.stroke();
      ctx.strokeStyle = C.bone;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(X + 34, y - 78);
      ctx.lineTo(X + 34, y - 26);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawCalypsa(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 14 : 0);
    var down = unit && unit.down;
    shadow(ctx, X + 16, foot, 18);
    ctx.save();
    if (down) ctx.globalAlpha = 0.55;
    body(ctx, X + 10, y - 32, 9, 18, "#3E4A4C");
    body(ctx, X + 20, y - 32, 9, 18, C.slate);
    ctx.beginPath();
    ctx.moveTo(X + 6, y - 30);
    ctx.lineTo(X + 34, y - 30);
    ctx.lineTo(X + 30, y - 68);
    ctx.lineTo(X + 10, y - 68);
    ctx.closePath();
    fill(ctx, "#6E7C78");
    rect(ctx, X + 8, y - 68, 24, 8, C.bone);
    head(ctx, X + 20, y - 80, C.skin, "#C9A84C", 11);
    ellipse(ctx, X + 20, y - 90, 13, 6, "#E6D59A");
    roundRect(ctx, X + 32, y - 48, 8, 10, 2, "#5E5348");
    if (unit && unit.lunge > 0 && !down) {
      glow(ctx, X + 40, y - 58, 16, "rgba(138,160,162,0.8)", 0.8);
    }
    ctx.restore();
  }

  function drawVan(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 16 : 0);
    var down = unit && unit.down;
    var lit = reduced() || Math.sin(t * 4) > -0.2;
    shadow(ctx, X + 20, foot, 24);
    ctx.save();
    if (down) ctx.globalAlpha = 0.55;
    body(ctx, X + 8, y - 32, 12, 18, C.char);
    body(ctx, X + 22, y - 32, 12, 18, "#241E1A");
    body(ctx, X + 4, y - 72, 36, 42, "#2E2A28");
    rect(ctx, X + 8, y - 68, 28, 28, "#3A342E");
    glow(ctx, X + 22, y - 54, 14, "rgba(242,180,53,0.7)", lit ? 0.85 : 0.4);
    ellipse(ctx, X + 22, y - 54, 5, 6, lit ? C.flame : "#A67B3C");
    head(ctx, X + 22, y - 86, "#A07858", "#2A241E", 10);
    rect(ctx, X + 14, y - 78, 16, 5, "#6A5438");
    if (!down) {
      roundRect(ctx, X + 40, y - (unit && unit.lunge > 0 ? 86 : 70), 6, 42, 2, "#6A5A4A");
      roundRect(ctx, X + 34, y - (unit && unit.lunge > 0 ? 90 : 74), 18, 8, 2, C.steel);
    }
    ctx.restore();
  }

  function drawOutrider(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 14 : 0);
    shadow(ctx, X + 16, foot, 18);
    ctx.save();
    if (unit && unit.down) ctx.globalAlpha = 0.45;
    body(ctx, X + 10, y - 30, 8, 16, "#3A322C");
    body(ctx, X + 20, y - 30, 8, 16, C.char);
    body(ctx, X + 8, y - 60, 24, 32, "#5A3A32");
    rect(ctx, X + 8, y - 60, 24, 6, C.rust);
    head(ctx, X + 20, y - 72, C.skinDeep, C.char, 8);
    if (!(unit && unit.down)) roundRect(ctx, X - 4, y - 56, 18, 4, 2, C.steel);
    ctx.restore();
  }

  function drawHound(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob * 0.4 + (unit && unit.down ? 8 : 0);
    shadow(ctx, X + 20, foot, 22);
    ctx.save();
    if (unit && unit.down) ctx.globalAlpha = 0.45;
    ellipse(ctx, X + 20, y - 16, 22, 10, "#5A4636");
    ellipse(ctx, X + 36, y - 22, 9, 8, "#4A3A2E");
    rect(ctx, X + 8, y - 12, 5, 10, C.char);
    rect(ctx, X + 28, y - 12, 5, 10, C.char);
    ctx.restore();
  }

  function drawBrute(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 14 : 0);
    shadow(ctx, X + 20, foot, 24);
    ctx.save();
    if (unit && unit.down) ctx.globalAlpha = 0.45;
    body(ctx, X + 8, y - 30, 12, 16, C.char);
    body(ctx, X + 22, y - 30, 12, 16, "#241C18");
    body(ctx, X + 4, y - 70, 36, 42, "#3A3834");
    rect(ctx, X + 8, y - 64, 12, 16, "#5A5E60");
    head(ctx, X + 22, y - 82, C.skinDeep, "#1C1916", 8);
    if (!(unit && unit.down)) roundRect(ctx, X - 6, y - (unit && unit.lunge > 0 ? 86 : 64), 5, 48, 2, "#8A8178");
    ctx.restore();
  }

  function drawBearer(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 14 : 0);
    shadow(ctx, X + 16, foot, 18);
    ctx.save();
    if (unit && unit.down) ctx.globalAlpha = 0.45;
    body(ctx, X + 10, y - 32, 8, 18, C.char);
    body(ctx, X + 20, y - 32, 8, 18, "#2A2420");
    body(ctx, X + 8, y - 74, 24, 44, "#2C2628");
    rect(ctx, X + 8, y - 74, 24, 10, "#4A3048");
    head(ctx, X + 20, y - 86, C.skinDeep, C.ink, 8);
    glow(ctx, X + 16, y - 52, 10, "rgba(110,90,138,0.8)", 0.7);
    ellipse(ctx, X + 16, y - 52, 3, 3, C.violet);
    if (!(unit && unit.down)) {
      roundRect(ctx, X - 4, y - 96, 4, 70, 2, C.soot);
      roundRect(ctx, X - 16, y - 92, 16, 12, 2, "#3A3044");
      glow(ctx, X - 8, y - 86, 10, "rgba(110,90,138,0.7)", 0.65);
    }
    ctx.restore();
  }

  function drawKael(ctx, x, foot, unit, t) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 18 : 0);
    var phase2 = unit && unit.phase === 2;
    shadow(ctx, X + 24, foot, 30);
    ctx.save();
    if (unit && unit.down) ctx.globalAlpha = 0.45;
    body(ctx, X + 10, y - 38, 12, 22, "#3A3834");
    body(ctx, X + 26, y - 38, 12, 22, "#2A2824");
    body(ctx, X + 4, y - 92, 42, 56, "#4A4844");
    rect(ctx, X + 8, y - 88, 34, 18, "#5A5854");
    ellipse(ctx, X + 25, y - 78, 8, 8, "#2E2A26");
    ctx.strokeStyle = "#1A1714";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(X + 25, y - 78, 8, 0, Math.PI * 2);
    ctx.stroke();
    head(ctx, X + 25, y - 108, "#B8A898", "#2A2420", 8);
    if (phase2) {
      glow(ctx, X + 25, y - 108, 16, "rgba(110,90,138,0.85)", 0.8);
      ellipse(ctx, X + 21, y - 108, 2.2, 2.2, C.violet);
      ellipse(ctx, X + 29, y - 108, 2.2, 2.2, C.violet);
    }
    ctx.beginPath();
    ctx.moveTo(X + 2, y - 70);
    ctx.lineTo(X + 48, y - 70);
    ctx.lineTo(X + 44, y - 28);
    ctx.lineTo(X + 6, y - 28);
    ctx.closePath();
    fill(ctx, "#6A6460");
    if (!(unit && unit.down)) {
      ctx.save();
      ctx.translate(X + 48, y - 70);
      ctx.rotate(unit && unit.lunge > 0 ? -0.9 : -0.35);
      roundRect(ctx, 0, -8, 8, 62, 2, phase2 ? "#6E5A8A" : "#8A8680");
      if (phase2) glow(ctx, 4, 20, 18, "rgba(110,90,138,0.7)", 0.7);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawFollower(ctx, x, foot, unit, t, pool) {
    var p = pose(unit, t);
    var X = x + p.x;
    var y = foot + p.bob + (unit && unit.down ? 12 : 0);
    var cloak = pool === "bow" ? C.moss : pool === "herb" ? C.slate : pool === "ward" ? "#5A4636" : "#6A5340";
    shadow(ctx, X + 14, foot, 16);
    ctx.save();
    if (unit && (unit.down || unit.dead)) ctx.globalAlpha = 0.4;
    body(ctx, X + 8, y - 28, 7, 16, C.soot);
    body(ctx, X + 16, y - 28, 7, 16, "#3A322C");
    body(ctx, X + 6, y - 58, 22, 32, cloak);
    head(ctx, X + 17, y - 70, C.skin, C.hair, 8);
    if (!(unit && unit.down)) {
      if (pool === "spear") roundRect(ctx, X + 28, y - 78, 3, 52, 1, C.timber);
      if (pool === "bow") {
        ctx.strokeStyle = C.ochre;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(X + 28, y - 64);
        ctx.quadraticCurveTo(X + 38, y - 46, X + 28, y - 28);
        ctx.stroke();
      }
      if (pool === "herb") roundRect(ctx, X + 26, y - 42, 8, 8, 2, C.bone);
      if (pool === "ward") roundRect(ctx, X + 26, y - 52, 4, 22, 1, C.steel);
    }
    ctx.restore();
  }

  var drawers = {
    vallen: drawVallen,
    runlan: drawRunlan,
    calypsa: drawCalypsa,
    van: drawVan,
    outrider: drawOutrider,
    hound: drawHound,
    brute: drawBrute,
    bearer: drawBearer,
    kael: drawKael
  };

  function drawActor(ctx, id, x, foot, unit, t) {
    var fn = drawers[id];
    if (fn) fn(ctx, x, foot, unit, t);
    else if (id === "spear" || id === "bow" || id === "herb" || id === "ward") drawFollower(ctx, x, foot, unit, t, id);
  }

  function bar(ctx, x, y, w, frac, down) {
    roundRect(ctx, x, y, w, 7, 2, "#1A1714");
    roundRect(ctx, x, y, Math.max(0, w * frac), 7, 2, down ? C.ash : "#6E8A48");
  }

  function drawMotes(ctx) {
    var i, m;
    if (!Roak.motes) return;
    for (i = 0; i < Roak.motes.length; i++) {
      m = Roak.motes[i];
      ctx.save();
      ctx.globalAlpha = 0.35 + m.s * 0.3;
      ellipse(ctx, m.x, m.y, m.r, m.r * 0.7, m.s > 0.7 ? "#D8CFBA" : C.ash);
      ctx.restore();
    }
  }

  function fernRuin(ctx, t) {
    var houses = [
      [36, 168, 70, 42], [120, 156, 48, 54], [184, 172, 80, 38],
      [286, 150, 54, 60], [360, 168, 90, 42], [470, 176, 60, 34],
      [552, 158, 50, 52], [624, 170, 76, 40], [730, 162, 58, 48],
      [812, 174, 52, 36], [870, 156, 70, 50]
    ];
    var i, h, lit;
    for (i = 0; i < houses.length; i++) {
      h = houses[i];
      ctx.fillStyle = C.char;
      ctx.beginPath();
      ctx.moveTo(h[0], h[1] + h[3]);
      ctx.lineTo(h[0], h[1] + 10);
      ctx.lineTo(h[0] + h[2] * 0.5, h[1]);
      ctx.lineTo(h[0] + h[2], h[1] + 12);
      ctx.lineTo(h[0] + h[2], h[1] + h[3]);
      ctx.closePath();
      ctx.fill();
      if (i % 3 === 1) {
        lit = reduced() || Math.sin(t * 3 + i) > 0;
        glow(ctx, h[0] + 16, h[1] + 24, 10, lit ? "rgba(168,90,66,0.7)" : "rgba(90,48,40,0.4)", 0.6);
      }
      if (i % 2 === 0) smoke(ctx, h[0] + 20, h[1], t + i, 3, true);
    }
  }

  function foundation(ctx, plot) {
    ctx.fillStyle = "#241C16";
    ctx.beginPath();
    ctx.ellipse(plot.x + plot.w / 2, plot.y + plot.h - 18, plot.w * 0.32, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function ruinPlot(ctx, plot, i, t) {
    var cx = plot.x + plot.w / 2;
    var base = plot.y + plot.h - 24;
    var k, h;
    ctx.beginPath();
    ctx.moveTo(cx - 58, base);
    ctx.lineTo(cx - 52, base - 34);
    ctx.lineTo(cx - 20, base - 48);
    ctx.lineTo(cx + 8, base - 22);
    ctx.lineTo(cx + 50, base - 40);
    ctx.lineTo(cx + 58, base);
    ctx.closePath();
    fill(ctx, "#2A2420");
    wash(ctx, cx - 58, base - 18, 116, 18, "#1A1714", 0.45);
    for (k = 0; k < 4; k++) {
      h = 42 + ((k + i) % 3) * 16;
      roundRect(ctx, cx - 48 + k * 28, base - h, 9, h, 2, k % 2 ? "#1C1916" : "#3A2E26");
    }
    ctx.strokeStyle = "#2E2A26";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx - 50, base - 30);
    ctx.lineTo(cx + 46, base - 16);
    ctx.stroke();
    if (i % 2 === 0) smoke(ctx, cx - 10, base - 54, t + i, 4, true);
  }

  function scaffold(ctx, x, base, w, h, t) {
    var sway = reduced() ? 0 : Math.sin(t * 2) * 1.2;
    ctx.strokeStyle = C.timberDark;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x - 8, base);
    ctx.lineTo(x - 8 + sway, base - h - 16);
    ctx.moveTo(x + w + 8, base);
    ctx.lineTo(x + w + 8 - sway, base - h - 16);
    ctx.stroke();
    ctx.strokeStyle = C.timber;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 12, base - 22);
    ctx.lineTo(x + w + 12, base - 22);
    ctx.moveTo(x - 12, base - 52);
    ctx.lineTo(x + w + 12, base - 52);
    ctx.stroke();
  }

  function house(ctx, o) {
    var x = o.cx - o.w / 2;
    var top = o.base - o.wall;
    if (o.phase === "raising") {
      roundRect(ctx, x, top + o.wall * 0.45, o.w, o.wall * 0.55, 4, C.timber);
      wash(ctx, x, o.base - 16, o.w, 16, "#2A2420", 0.45);
      ctx.strokeStyle = C.timber;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(o.cx, top - o.roof);
      ctx.lineTo(x - 6, top + 4);
      ctx.lineTo(x + o.w + 6, top + 4);
      ctx.stroke();
      scaffold(ctx, x, o.base, o.w, o.wall, o.t);
      return false;
    }
    roundRect(ctx, x, top, o.w, o.wall, 4, o.wallTone);
    wash(ctx, x, o.base - 14, o.w, 14, "#2A2420", 0.28);
    ctx.beginPath();
    ctx.moveTo(o.cx, top - o.roof);
    ctx.lineTo(x - 10, top + 4);
    ctx.lineTo(x + o.w + 10, top + 4);
    ctx.closePath();
    fill(ctx, o.roofTone);
    return true;
  }

  function windowLit(ctx, x, y, t, seed) {
    var lit = reduced() || Math.sin(t * 3.4 + seed) > -0.2;
    roundRect(ctx, x, y, 18, 16, 2, lit ? C.flame : "#1A1714");
    if (lit) glow(ctx, x + 9, y + 8, 22, "rgba(242,180,53,0.55)", 0.55);
  }

  function drawHearth(ctx, plot, phase, t) {
    var cx = plot.x + plot.w / 2;
    var base = plot.y + plot.h - 24;
    var built = house(ctx, {
      cx: cx, base: base, w: 128, wall: 62, roof: 46, phase: phase, t: t,
      wallTone: "#7A6248", roofTone: "#8D7048"
    });
    if (phase === "built") {
      roundRect(ctx, cx + 28, base - 118, 16, 58, 2, "#6E675E");
      smoke(ctx, cx + 36, base - 120, t, 8, false);
    }
    if (!built) return;
    windowLit(ctx, cx - 46, base - 44, t, 1);
    windowLit(ctx, cx + 28, base - 44, t, 2);
    roundRect(ctx, cx - 10, base - 32, 20, 32, 3, "#4A3424");
  }

  function drawHerb(ctx, plot, phase, t) {
    var cx = plot.x + plot.w / 2;
    var base = plot.y + plot.h - 24;
    var built = house(ctx, {
      cx: cx, base: base, w: 112, wall: 50, roof: 36, phase: phase, t: t,
      wallTone: "#8A7A5E", roofTone: "#5A6844"
    });
    var i;
    if (!built) return;
    for (i = 0; i < 6; i++) ellipse(ctx, cx - 40 + i * 16, base - 52, 6, 8, i % 2 ? C.moss : C.ochre);
    windowLit(ctx, cx + 18, base - 36, t, 6);
    roundRect(ctx, cx - 36, base - 28, 16, 28, 3, "#4A3424");
  }

  function drawSmith(ctx, plot, phase, t) {
    var cx = plot.x + plot.w / 2;
    var base = plot.y + plot.h - 24;
    var glowOn = reduced() || Math.sin(t * 5) > 0;
    var built = house(ctx, {
      cx: cx, base: base, w: 124, wall: 54, roof: 28, phase: phase, t: t,
      wallTone: "#4E4842", roofTone: "#4A3F33"
    });
    if (phase === "built") {
      roundRect(ctx, cx + 32, base - 112, 18, 62, 2, "#5C564E");
      smoke(ctx, cx + 40, base - 114, t + 1.4, 7, true);
    }
    if (!built) return;
    roundRect(ctx, cx - 48, base - 38, 48, 38, 3, C.char);
    glow(ctx, cx - 24, base - 18, 28, glowOn ? "rgba(242,180,53,0.7)" : "rgba(168,90,42,0.5)", 0.8);
    roundRect(ctx, cx + 16, base - 18, 28, 8, 2, "#2E2A26");
    windowLit(ctx, cx + 28, base - 42, t, 4);
  }

  function drawGranary(ctx, plot, phase, t) {
    var cx = plot.x + plot.w / 2;
    var base = plot.y + plot.h - 24;
    var lift = phase === "built" ? 12 : 0;
    var i;
    if (lift) {
      for (i = 0; i < 4; i++) roundRect(ctx, cx - 48 + i * 30, base - lift, 8, lift, 2, C.timberDark);
    }
    var built = house(ctx, {
      cx: cx, base: base - lift, w: 116, wall: 54, roof: 42, phase: phase, t: t,
      wallTone: "#8D7048", roofTone: C.wheat
    });
    if (!built) return;
    roundRect(ctx, cx - 12, base - lift - 40, 24, 28, 3, "#2A2118");
    ellipse(ctx, cx - 52, base - 16, 10, 12, C.bone);
    ellipse(ctx, cx + 54, base - 16, 10, 12, "#C9B48A");
  }

  function drawBuilding(ctx, kind, phase, plot, t) {
    if (kind === "hearth") drawHearth(ctx, plot, phase, t);
    else if (kind === "herb") drawHerb(ctx, plot, phase, t);
    else if (kind === "smith") drawSmith(ctx, plot, phase, t);
    else if (kind === "granary") drawGranary(ctx, plot, phase, t);
  }

  function survivor(ctx, x, foot, tone, t, seed) {
    var bob = idle(t, seed);
    shadow(ctx, x + 10, foot, 12);
    body(ctx, x + 4, foot - 34 + bob, 14, 20, tone);
    head(ctx, x + 11, foot - 42 + bob, C.skin, C.hair, 7);
  }

  function drawCaravan(ctx, state, y) {
    if (!state.caravan) return;
    var now = Date.now();
    var p = 1 - (state.caravan.arrivesAt - now) / Roak.CARAVAN_MS;
    if (p < 0) p = 0;
    if (p > 1) p = 1;
    var goingParty = state.caravan.dir === "party";
    var x = goingParty ? 40 + p * 820 : 860 - p * 820;
    var bob = reduced() ? 0 : Math.sin(now / 180) * 2;
    roundRect(ctx, x, y + bob, 52, 18, 3, "#6A5340");
    roundRect(ctx, x + 4, y - 14 + bob, 36, 16, 3, C.bone);
    ellipse(ctx, x + 12, y + 20 + bob, 7, 7, C.char);
    ellipse(ctx, x + 40, y + 20 + bob, 7, 7, C.char);
    glow(ctx, x + 44, y - 4 + bob, 10, "rgba(201,168,76,0.6)", 0.6);
  }

  function drawHome(ctx, state, t) {
    var i, plot, p, builtCount;
    sky(ctx, true, true);
    hills(ctx, 168);
    fernRuin(ctx, t);
    wheat(ctx, 228, t, 1);
    hedges(ctx, 236);
    ground(ctx, 256, "#4A4034");
    wheat(ctx, 286, t, 2);
    road(ctx, 456, 36);
    wheat(ctx, 524, t, 3);
    builtCount = Roak.prosperity(state);
    for (i = 0; i < state.plots.length; i++) {
      plot = Roak.plots[i];
      foundation(ctx, plot);
      if (state.plots[i].kind) drawBuilding(ctx, state.plots[i].kind, state.plots[i].phase, plot, t);
      else ruinPlot(ctx, plot, i, t);
      if (state.selectedPlot === i && state.screen === "home") {
        ctx.strokeStyle = "rgba(201,168,76,0.85)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(plot.x + plot.w / 2, plot.y + plot.h - 16, plot.w * 0.34, 14, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    fire(ctx, 472, 448, t, builtCount >= 1);
    roundRect(ctx, 376, 428, 36, 16, 3, "#6A5340");
    roundRect(ctx, 640, 428, 28, 20, 3, "#5A4636");
    survivor(ctx, 412, 452, "#6A5C4C", t, 1);
    survivor(ctx, 504, 454, C.slate, t, 2);
    if (builtCount >= 2) survivor(ctx, 548, 450, "#5A4636", t, 3);
    if (builtCount >= 3) survivor(ctx, 600, 454, C.moss, t, 4);
    if (!state.partyAway) {
      drawRunlan(ctx, 336, 444, null, t);
      drawVallen(ctx, 292, 452, null, t);
      drawCalypsa(ctx, 540, 452, null, t);
      drawVan(ctx, 588, 454, null, t);
      (state.followers || []).forEach(function (f, n) {
        if (f.alive) drawFollower(ctx, 660 + n * 32, 456, null, t, f.pool);
      });
    }
    drawCaravan(ctx, state, 472);
    drawMotes(ctx);
    if (builtCount >= 1) wash(ctx, 0, 400, Roak.W, 140, "#C9A84C", 0.04 + builtCount * 0.015);
    grain(ctx);
  }

  function treeLine(ctx, y) {
    var i, x, w, h;
    ctx.fillStyle = C.mossDeep;
    ctx.fillRect(0, y, Roak.W, 18);
    for (i = 0; i < 22; i++) {
      x = i * 46 - 8;
      w = 28 + (i * 7) % 18;
      h = 28 + (i * 5) % 22;
      roundRect(ctx, x + w / 2 - 3, y - 8, 6, 16, 2, "#2E2A26");
      ellipse(ctx, x + w / 2, y - h / 2, w / 2, h / 2, C.mossDeep);
      ellipse(ctx, x + w / 2 + 6, y - h / 2 + 4, w / 3, h / 3, C.moss);
    }
  }

  function pennant(ctx, x, y, color, t) {
    var wave = reduced() ? 0 : Math.sin(t * 4 + x) * 4;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 18 + wave, y + 6);
    ctx.lineTo(x, y + 12);
    ctx.closePath();
    ctx.fill();
  }

  function drawNodeMarker(ctx, node, state, t) {
    var cleared = state.cleared.indexOf(node.id) !== -1;
    var next = Roak.nextNodeId(state);
    var x = node.x;
    var base = node.y + 24;
    var isNext = node.id === next;
    roundRect(ctx, x - 3, base - 52, 6, 52, 2, C.timberDark);
    roundRect(ctx, x - 18, base - 44, 36, 14, 2, cleared || isNext ? C.bone : C.ash);
    if (cleared) pennant(ctx, x + 4, base - 68, C.wheat, t);
    else if (isNext) {
      pennant(ctx, x + 4, base - 68, C.rust, t);
      drawActor(ctx, node.enemies[0].kind, x + 18, base, null, t);
      smoke(ctx, x - 16, base - 12, t, 3, true);
    }
    if (state.selectedNode === node.id) {
      glow(ctx, x, base + 8, 18, "rgba(242,180,53,0.7)", 0.7);
    }
  }

  function drawRoadScreen(ctx, state, t) {
    var i, down;
    sky(ctx, false, false);
    hills(ctx, 168);
    treeLine(ctx, 224);
    ground(ctx, 232, "#5A6844");
    hedges(ctx, 268);
    wheat(ctx, 324, t, 3);
    road(ctx, 336, 72);
    ground(ctx, 420, "#4A4034");
    for (i = 0; i < Roak.nodes.length; i++) drawNodeMarker(ctx, Roak.nodes[i], state, t);
    down = state.recoveringUntil > Date.now();
    drawVallen(ctx, 72, 460, down ? { down: true } : null, t);
    drawVan(ctx, 124, 464, down ? { down: true } : null, t);
    drawRunlan(ctx, 184, 452, down ? { down: true } : null, t);
    drawCalypsa(ctx, 236, 460, down ? { down: true } : null, t);
    (state.followers || []).forEach(function (f, n) {
      if (f.alive) drawFollower(ctx, 352 + n * 36, 500, down ? { down: true } : null, t, f.pool);
    });
    fire(ctx, 300, 472, t, !down);
    drawCaravan(ctx, state, 392);
    drawMotes(ctx);
    grain(ctx);
  }

  function battleAnchor(unit) {
    var y = 320 + unit.row * 48;
    if (unit.team === "hero") return { x: 392 - unit.col * 78 - unit.row * 10, y: y };
    return { x: 528 + unit.col * 78 + unit.row * 10, y: y };
  }

  function drawBattle(ctx, state, t) {
    var b = state.battle;
    var units, i, u, pos, id, kael;
    sky(ctx, true, true);
    hills(ctx, 168);
    treeLine(ctx, 224);
    ground(ctx, 232, "#545A3E");
    wheat(ctx, 268, t, 2);
    ground(ctx, 280, "#5A4E40");
    road(ctx, 300, 200);
    wheat(ctx, 528, t, 3);
    if (!b) return;
    kael = b.enemies.filter(function (e) { return e.kind === "kael"; })[0];
    if (kael && kael.phase === 2) wash(ctx, 480, 240, 480, 280, "#6E5A8A", 0.08);
    units = b.heroes.concat(b.enemies).slice().sort(function (a, c) { return a.row - c.row; });
    for (i = 0; i < units.length; i++) {
      u = units[i];
      pos = battleAnchor(u);
      id = u.team === "hero" ? u.kind : u.kind;
      if (u.kind === "kael") drawKael(ctx, pos.x - 8, pos.y + 8, u, t);
      else drawActor(ctx, id, pos.x, pos.y, u, t);
      if (u.flash > 0) glow(ctx, pos.x + 18, pos.y - 40, 16, "rgba(216,207,186,0.8)", u.flash * 4);
      bar(ctx, pos.x, pos.y - (u.kind === "kael" ? 128 : 108), u.kind === "kael" ? 52 : 40, u.max ? u.hp / u.max : 0, u.down);
    }
    ctx.font = "16px Palatino, Georgia, serif";
    for (i = 0; i < b.floats.length; i++) {
      var f = b.floats[i];
      var rise = (1 - f.ttl / f.max) * 18;
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y - rise);
    }
    drawMotes(ctx);
    grain(ctx);
  }

  function portraitBust(ctx, id) {
    var skin = id === "van" ? "#A07858" : id === "kael" ? "#B8A898" : C.skin;
    var hair = id === "vallen" ? "#C9A84C" : id === "runlan" ? "#8A8578" : id === "calypsa" ? "#C9A84C" : id === "van" ? "#2A241E" : "#2A2420";
    ctx.save();
    ctx.translate(210, 168);
    glow(ctx, 70, 90, 150, "rgba(26,23,20,0.45)", 0.8);
    if (id === "vallen") {
      roundRect(ctx, 18, 118, 110, 150, 18, "#5A4636");
      rect(ctx, 18, 118, 110, 18, C.rust);
      ellipse(ctx, 128, 168, 28, 36, "#8D5A32");
      ellipse(ctx, 128, 168, 14, 18, C.steel);
    } else if (id === "runlan") {
      roundRect(ctx, 22, 120, 104, 150, 18, C.green);
      ellipse(ctx, 74, 78, 46, 22, C.green);
    } else if (id === "calypsa") {
      ctx.beginPath();
      ctx.moveTo(16, 250);
      ctx.lineTo(128, 250);
      ctx.lineTo(112, 124);
      ctx.lineTo(32, 124);
      ctx.closePath();
      fill(ctx, "#6E7C78");
      rect(ctx, 28, 124, 88, 16, C.bone);
    } else if (id === "van") {
      roundRect(ctx, 10, 118, 128, 156, 16, "#2E2A28");
      glow(ctx, 74, 188, 28, "rgba(242,180,53,0.75)", 0.85);
      ellipse(ctx, 74, 188, 10, 12, C.flame);
    } else if (id === "kael") {
      roundRect(ctx, 8, 124, 136, 156, 12, "#4A4844");
      rect(ctx, 18, 132, 116, 28, "#5A5854");
      ellipse(ctx, 76, 168, 16, 16, "#2E2A26");
    }
    ellipse(ctx, 74, 86, 38, 42, skin);
    ctx.beginPath();
    ctx.ellipse(74, 62, 42, 28, 0, Math.PI, 0);
    fill(ctx, hair);
    if (id === "runlan") ellipse(ctx, 74, 48, 48, 18, C.green);
    if (id === "calypsa") ellipse(ctx, 74, 50, 44, 16, "#E6D59A");
    if (id === "van") rect(ctx, 40, 108, 68, 16, "#6A5438");
    ellipse(ctx, 60, 88, 4, 5, C.ink);
    ellipse(ctx, 88, 88, 4, 5, C.ink);
    if (id === "kael") {
      glow(ctx, 74, 88, 28, "rgba(110,90,138,0.7)", 0.7);
      ellipse(ctx, 60, 88, 4, 5, C.violet);
      ellipse(ctx, 88, 88, 4, 5, C.violet);
    }
    ctx.restore();
  }

  function portrait(ctx, id) {
    portraitBust(ctx, id);
  }

  Roak.drawStory = function (ctx, state, t) {
    var beat = state.story && Roak.story[state.story.id];
    var line = beat && beat.lines[state.story.line];
    var bg = (beat && beat.bg) || "camp";
    if (bg === "fernfield") {
      sky(ctx, true, true);
      hills(ctx, 168);
      fernRuin(ctx, t);
      wheat(ctx, 250, t, 2);
      ground(ctx, 280, "#3A322C");
    } else if (bg === "watch") {
      sky(ctx, false, false);
      hills(ctx, 168);
      treeLine(ctx, 224);
      ground(ctx, 232, "#3C4632");
      road(ctx, 360, 80);
    } else if (bg === "kael") {
      sky(ctx, true, true);
      hills(ctx, 168);
      treeLine(ctx, 224);
      ground(ctx, 232, "#4A4034");
      road(ctx, 340, 90);
      drawKael(ctx, 620, 430, { phase: 1 }, t);
    } else if (bg === "road") {
      sky(ctx, false, false);
      hills(ctx, 168);
      treeLine(ctx, 224);
      ground(ctx, 232, "#5A6844");
      road(ctx, 336, 72);
    } else {
      sky(ctx, true, true);
      hills(ctx, 168);
      fernRuin(ctx, t);
      ground(ctx, 256, "#4A4034");
      fire(ctx, 472, 448, t, true);
    }
    if (line && (drawers[line.portrait] || line.portrait === "kael")) portrait(ctx, line.portrait);
    wash(ctx, 0, 0, Roak.W, Roak.H, "#1A1714", 0.18);
    grain(ctx);
  };

  Roak.battleAnchor = battleAnchor;
  Roak.draw = function (ctx, state, t) {
    Roak.time = t;
    if (state.screen === "road" || state.screen === "prepare") drawRoadScreen(ctx, state, t);
    else if (state.screen === "battle" || state.screen === "result") drawBattle(ctx, state, t);
    else drawHome(ctx, state, t);
  };

  Roak.hitHome = function (x, y) {
    var i, p;
    for (i = Roak.plots.length - 1; i >= 0; i--) {
      p = Roak.plots[i];
      if (x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h) return i;
    }
    return -1;
  };

  Roak.hitNode = function (x, y) {
    var i, n;
    for (i = 0; i < Roak.nodes.length; i++) {
      n = Roak.nodes[i];
      if (Math.abs(x - n.x) <= 28 && Math.abs(y - (n.y + 8)) <= 32) return n.id;
    }
    return null;
  };
})();
