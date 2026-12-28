(function () {
  var C = Roak.colors;
  var images = {};
  var keyed = {};
  var footPad = {};
  var bodyBox = {};
  var meshCache = {};
  var meshStamp = 1;
  var ready = false;

  var files = {
    fernfield: "art/scenes/fernfield.jpg?v=4",
    fernfieldRebuilt: "art/scenes/fernfield_rebuilt.jpg?v=12",
    fernfieldIso: "art/scenes/fernfield_iso.jpg?v=36",
    hartwickIso: "art/scenes/hartwick_iso.jpg?v=38",
    crownhavenIso: "art/scenes/crownhaven_iso.jpg?v=38",
    bHearth: "art/buildings/hearth.jpg?v=36",
    bHerb: "art/buildings/herb.jpg?v=36",
    bSmith: "art/buildings/smith.jpg?v=36",
    bGranary: "art/buildings/granary.jpg?v=36",
    bChapel: "art/buildings/chapel.jpg?v=38",
    bMarket: "art/buildings/market.jpg?v=38",
    bHiring: "art/buildings/hiring.jpg?v=38",
    bStores: "art/buildings/stores.jpg?v=38",
    bCathedral: "art/buildings/cathedral.jpg?v=38",
    bHall: "art/buildings/hall.jpg?v=38",
    bHavenstores: "art/buildings/havenstores.jpg?v=38",
    bStreets: "art/buildings/streets.jpg?v=38",
    road: "art/scenes/road.jpg?v=4",
    roadEast: "art/scenes/road_east.jpg?v=40",
    hartwickOutskirts: "art/scenes/hartwick_outskirts.jpg?v=40",
    crownhaven: "art/scenes/crownhaven.jpg?v=40",
    watch: "art/scenes/watch.jpg?v=4",
    kaelScene: "art/scenes/kael.jpg?v=12",
    battle: "art/scenes/battle.jpg?v=4",
    forest: "art/scenes/forest.jpg?v=13",
    moors: "art/scenes/moors.jpg?v=13",
    spires: "art/scenes/spires.jpg?v=13",
    pit: "art/scenes/pit.jpg?v=13",
    pRunlan: "art/portraits/runlan.jpg?v=4",
    pCalypsa: "art/portraits/calypsa.jpg?v=4",
    pVallen: "art/portraits/vallen.jpg?v=4",
    pVan: "art/portraits/van.jpg?v=4",
    pKael: "art/portraits/kael.jpg?v=12",
    cRunlan: "art/cutouts/runlan.jpg?v=4",
    cCalypsa: "art/cutouts/calypsa.jpg?v=4",
    cVallen: "art/cutouts/vallen.jpg?v=4",
    cVan: "art/cutouts/van.jpg?v=4",
    cKael: "art/cutouts/kael.jpg?v=11",
    cOutrider: "art/cutouts/outrider.jpg?v=4",
    cHound: "art/cutouts/hound.jpg?v=12",
    cBrute: "art/cutouts/brute.jpg?v=4",
    cReeve: "art/cutouts/reeve.jpg?v=12",
    cBearer: "art/cutouts/bearer.jpg?v=4",
    cHusk: "art/cutouts/husk.jpg?v=12",
    cFollower: "art/cutouts/follower.jpg?v=4",
    cSeraphiel: "art/cutouts/seraphiel.jpg?v=13",
    cAetherion: "art/cutouts/aetherion.jpg?v=13",
    cVorthak: "art/cutouts/vorthak.jpg?v=13",
    cDurgan: "art/cutouts/durgan.jpg?v=13",
    cRoak: "art/cutouts/roak.jpg?v=13",
    cNoctheris: "art/cutouts/noctheris.jpg?v=13",
    cWarden: "art/cutouts/warden.jpg?v=25",
    cBladesinger: "art/cutouts/bladesinger.jpg?v=25",
    cThorn: "art/cutouts/thorn.jpg?v=25",
    cBriar: "art/cutouts/briar.jpg?v=25",
    cReaver: "art/cutouts/reaver.jpg?v=25",
    cStalker: "art/cutouts/stalker.jpg?v=25",
    cThrall: "art/cutouts/thrall.jpg?v=25",
    cGolem: "art/cutouts/golem.jpg?v=25",
    cBellows: "art/cutouts/bellows.jpg?v=25",
    cIronboar: "art/cutouts/ironboar.jpg?v=25",
    cBlackwarden: "art/cutouts/blackwarden.jpg?v=25",
    cSpirewitch: "art/cutouts/spirewitch.jpg?v=25",
    cPatrol: "art/cutouts/patrol.jpg?v=25",
    uRunlan: "art/gear/runlan-unarmed.jpg?v=29",
    uCalypsa: "art/gear/calypsa-unarmed.jpg?v=29",
    uVallen: "art/gear/vallen-unarmed.jpg?v=29",
    uVan: "art/gear/van-unarmed.jpg?v=29",
    gBlade: "art/gear/blade.jpg?v=29",
    gBow: "art/gear/bow.jpg?v=29",
    gStaff: "art/gear/staff.jpg?v=29",
    gSun: "art/gear/sun.jpg?v=29",
    gCompanyblade: "art/gear/companyblade.jpg?v=29",
    gMoonbow: "art/gear/moonbow.jpg?v=29",
    gMoonblade: "art/gear/moonblade.jpg?v=29",
    gAetherfang: "art/gear/aetherfang.jpg?v=29",
    gMoonwhisper: "art/gear/moonwhisper.jpg?v=29",
    gReaverblade: "art/gear/reaverblade.jpg?v=29",
    gVorthakfang: "art/gear/vorthakfang.jpg?v=29",
    gBlacksteel: "art/gear/blacksteel.jpg?v=29",
    gDurganhammer: "art/gear/durganhammer.jpg?v=29",
    gRoakaxe: "art/gear/roakaxe.jpg?v=29",
    gMace: "art/gear/mace.jpg?v=29",
    gMail: "art/gear/mail.jpg?v=29",
    gShield: "art/gear/shield.jpg?v=29",
    gCompanymail: "art/gear/companymail.jpg?v=29",
    gBarkcloak: "art/gear/barkcloak.jpg?v=29",
    gHeartwood: "art/gear/heartwood.jpg?v=29",
    gWyrmhide: "art/gear/wyrmhide.jpg?v=29",
    gValplate: "art/gear/valplate.jpg?v=29",
    gHookmail: "art/gear/hookmail.jpg?v=29",
    gCrimsonscale: "art/gear/crimsonscale.jpg?v=29",
    gWardenplate: "art/gear/wardenplate.jpg?v=29",
    gCinderapron: "art/gear/cinderapron.jpg?v=29",
    gKingsrobe: "art/gear/kingsrobe.jpg?v=29",
    iSalves: "art/items/salve.jpg?v=62",
    iBandages: "art/items/bandage.jpg?v=62",
    iSigil: "art/items/sigil.jpg?v=62",
    iOath: "art/items/oath.jpg?v=62",
    iEmber: "art/items/ember.jpg?v=62",
    iReevestaff: "art/items/reevestaff.jpg?v=62",
    iSoulglass: "art/items/soulglass.jpg?v=62",
    iGrovetoken: "art/items/grovetoken.jpg?v=62",
    iThroatscale: "art/items/throatscale.jpg?v=62",
    iHeartscale: "art/items/heartscale.jpg?v=62",
    iCirclet: "art/items/circlet.jpg?v=62",
    iLetter: "art/items/letter.jpg?v=62",
    iShortblade: "art/items/shortblade.jpg?v=62",
    iSigilring: "art/items/sigilring.jpg?v=62",
    iRunlanletter: "art/items/runlanletter.jpg?v=62",
    iVorthakscale: "art/items/vorthakscale.jpg?v=62",
    iMothersiron: "art/items/mothersiron.jpg?v=62",
    iRagorpendant: "art/items/ragorpendant.jpg?v=62",
    iObsidian: "art/items/obsidian.jpg?v=62",
    iBrokenchain: "art/items/brokenchain.jpg?v=62"
  };

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

  function keyGreen(img) {
    var canvas = document.createElement("canvas");
    var ctx, data, i, r, g, b;
    canvas.width = img.width;
    canvas.height = img.height;
    ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (i = 0; i < data.data.length; i += 4) {
      r = data.data[i];
      g = data.data[i + 1];
      b = data.data[i + 2];
      if (g >= 108 && r <= 50 && b <= 50 && g >= r + 70 && g >= b + 70) {
        data.data[i] = 0;
        data.data[i + 1] = 0;
        data.data[i + 2] = 0;
        data.data[i + 3] = 0;
      } else if (data.data[i + 3] && g >= 80 && r <= 60 && b <= 60 && g >= r + 35 && g >= b + 35) data.data[i + 1] = Math.max(r, b) + 10;
    }
    ctx.putImageData(data, 0, 0);
    return defringeCanvas(shrinkCanvas(canvas, 384));
  }

  function defringeCanvas(src) {
    var ctx, data, p, i, r, g, b, a, x, y, w, h, edge, n, alpha;
    if (!src || !src.getContext) return src;
    ctx = src.getContext("2d");
    w = src.width;
    h = src.height;
    data = ctx.getImageData(0, 0, w, h);
    p = data.data;
    alpha = new Uint8Array(w * h);
    for (i = 0; i < w * h; i++) alpha[i] = p[i * 4 + 3];
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = (y * w + x) * 4;
        r = p[i];
        g = p[i + 1];
        b = p[i + 2];
        a = p[i + 3];
        if (a < 18) {
          p[i] = 0;
          p[i + 1] = 0;
          p[i + 2] = 0;
          p[i + 3] = 0;
          continue;
        }
        edge = 0;
        for (n = -1; n <= 1 && !edge; n++) {
          if (y + n < 0 || y + n >= h) edge = 1;
          else if (alpha[(y + n) * w + x] < 18) edge = 1;
          else if (x > 0 && alpha[y * w + x - 1] < 18) edge = 1;
          else if (x + 1 < w && alpha[y * w + x + 1] < 18) edge = 1;
        }
        if (edge && g >= 86 && r <= 78 && b <= 78 && g >= r + 28 && g >= b + 28) {
          if (a < 236 || g >= r + 40) {
            p[i] = 0;
            p[i + 1] = 0;
            p[i + 2] = 0;
            p[i + 3] = 0;
          } else {
            p[i + 1] = Math.max(r, b) + 8;
          }
        }
      }
    }
    ctx.putImageData(data, 0, 0);
    return src;
  }

  function trimCanvas(src) {
    var ctx, data, w, h, x, y, i, minX, minY, maxX, maxY, out, octx;
    if (!src || !src.getContext) return src;
    w = src.width;
    h = src.height;
    ctx = src.getContext("2d");
    data = ctx.getImageData(0, 0, w, h).data;
    minX = w;
    minY = h;
    maxX = 0;
    maxY = 0;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return src;
    out = document.createElement("canvas");
    out.width = Math.max(1, maxX - minX + 1);
    out.height = Math.max(1, maxY - minY + 1);
    octx = out.getContext("2d");
    octx.drawImage(src, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
    return out;
  }

  function measureFeet(canvas) {
    var ctx, data, y, x, i, count, minCount;
    if (!canvas || !canvas.getContext) return 0;
    ctx = canvas.getContext("2d");
    data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    minCount = Math.max(8, Math.round(canvas.width * 0.035));
    for (y = canvas.height - 1; y >= 0; y--) {
      count = 0;
      for (x = 0; x < canvas.width; x++) {
        i = (y * canvas.width + x) * 4;
        if (data[i + 3] > 24) count += 1;
      }
      if (count >= minCount) return (canvas.height - 1 - y) / canvas.height;
    }
    return 0;
  }

  function thickestSliceY(data, w, lx, rx, minY, maxY) {
    var x, y, i, run, sumY, bestN, bestY;
    bestN = 0;
    bestY = null;
    for (x = lx; x <= rx; x++) {
      run = 0;
      sumY = 0;
      for (y = minY; y <= maxY; y++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) {
          run += 1;
          sumY += y;
        } else if (run) {
          if (run > bestN) {
            bestN = run;
            bestY = sumY / run;
          }
          run = 0;
          sumY = 0;
        }
      }
      if (run > bestN) {
        bestN = run;
        bestY = sumY / run;
      }
    }
    return bestY;
  }

  function measureBody(canvas) {
    var ctx, data, w, h, x, y, i, a;
    var minX, minY, maxX, maxY, pad;
    var colMass, bandMass, rowMass;
    var coreX0, coreX1, corePeak, coreCut;
    var headX, headY, headN, chestX, chestY, chestN;
    var hipX, hipY, hipN, footX, footY, footN;
    var leftFootX, rightFootX, leftFootN, rightFootN;
    var leftMost, rightMost, leftMostY, rightMostY;
    var topY, botY, bw, bh, plant;
    var slice, sx, sy, sn, spine;
    var bandY0, bandY1, chestY0, chestY1, hipY0, hipY1;
    var lx, rx, ly, ry, ln, rn;
    if (!canvas || !canvas.getContext) return null;
    w = canvas.width;
    h = canvas.height;
    ctx = canvas.getContext("2d");
    data = ctx.getImageData(0, 0, w, h).data;
    minX = w;
    minY = h;
    maxX = 0;
    maxY = 0;
    colMass = [];
    rowMass = [];
    for (x = 0; x < w; x++) colMass[x] = 0;
    for (y = 0; y < h; y++) rowMass[y] = 0;
    for (y = 0; y < h; y++) {
      for (x = 0; x < w; x++) {
        i = (y * w + x) * 4;
        a = data[i + 3];
        if (a > 24) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
          colMass[x] += 1;
          rowMass[y] += 1;
        }
      }
    }
    if (maxX < minX || maxY < minY) {
      return {
        x0: 0, y0: 0, x1: w - 1, y1: h - 1, w: w, h: h,
        plant: 1, coreX0: 0.28, coreX1: 0.72, coreCx: 0.5,
        headX: 0.5, headY: 0.1, chestX: 0.5, chestY: 0.34,
        hipX: 0.5, hipY: 0.58, footX: 0.5, footY: 0.96,
        leftFootX: 0.38, rightFootX: 0.62,
        leftMost: 0.08, rightMost: 0.92, leftMostY: 0.42, rightMostY: 0.42,
        weaponSide: 1, spine: null, cloak: false,
        handLX: 0.28, handLY: 0.5, handRX: 0.72, handRY: 0.5,
        elbowLX: 0.32, elbowLY: 0.4, elbowRX: 0.68, elbowRY: 0.4,
        weaponTipL: 0.08, weaponTipR: 0.92
      };
    }
    pad = 2;
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad);
    maxY = Math.min(h - 1, maxY + pad);
    bw = Math.max(1, maxX - minX);
    bh = Math.max(1, maxY - minY);
    plant = (maxY + 0.5) / h;
    bandY0 = minY + Math.round(bh * 0.22);
    bandY1 = minY + Math.round(bh * 0.46);
    chestY0 = minY + Math.round(bh * 0.26);
    chestY1 = minY + Math.round(bh * 0.48);
    hipY0 = minY + Math.round(bh * 0.5);
    hipY1 = minY + Math.round(bh * 0.66);
    bandMass = [];
    corePeak = 1;
    for (x = minX; x <= maxX; x++) {
      bandMass[x] = 0;
      for (y = bandY0; y <= bandY1; y++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) bandMass[x] += 1;
      }
      if (bandMass[x] > corePeak) corePeak = bandMass[x];
    }
    coreCut = Math.max(3, corePeak * 0.34);
    coreX0 = maxX;
    coreX1 = minX;
    for (x = minX; x <= maxX; x++) {
      if (bandMass[x] >= coreCut) {
        if (x < coreX0) coreX0 = x;
        if (x > coreX1) coreX1 = x;
      }
    }
    if (coreX1 < coreX0) {
      coreX0 = minX + Math.round(bw * 0.28);
      coreX1 = minX + Math.round(bw * 0.72);
    }
    headX = 0;
    headY = 0;
    headN = 0;
    chestX = 0;
    chestY = 0;
    chestN = 0;
    hipX = 0;
    hipY = 0;
    hipN = 0;
    footX = 0;
    footY = 0;
    footN = 0;
    leftFootX = 0;
    rightFootX = 0;
    leftFootN = 0;
    rightFootN = 0;
    leftMost = maxX;
    rightMost = minX;
    leftMostY = minY + bh * 0.42;
    rightMostY = minY + bh * 0.42;
    topY = minY + Math.round(bh * 0.2);
    botY = minY + Math.round(bh * 0.86);
    for (y = minY; y <= maxY; y++) {
      for (x = minX; x <= maxX; x++) {
        i = (y * w + x) * 4;
        if (data[i + 3] <= 24) continue;
        if (y <= topY && x >= coreX0 - bw * 0.08 && x <= coreX1 + bw * 0.08) {
          headX += x;
          headY += y;
          headN += 1;
        }
        if (y >= chestY0 && y <= chestY1 && x >= coreX0 && x <= coreX1) {
          chestX += x;
          chestY += y;
          chestN += 1;
        }
        if (y >= hipY0 && y <= hipY1 && x >= coreX0 && x <= coreX1) {
          hipX += x;
          hipY += y;
          hipN += 1;
        }
        if (y >= botY) {
          footX += x;
          footY += y;
          footN += 1;
          if (x < (coreX0 + coreX1) * 0.5) {
            leftFootX += x;
            leftFootN += 1;
          } else {
            rightFootX += x;
            rightFootN += 1;
          }
        }
        if (y >= chestY0 && y <= hipY1) {
          if (x < leftMost) {
            leftMost = x;
            leftMostY = y;
          }
          if (x > rightMost) {
            rightMost = x;
            rightMostY = y;
          }
        }
      }
    }
    spine = [];
    for (slice = 0; slice <= 8; slice++) {
      sx = minX + (bw * slice) / 8;
      lx = Math.max(minX, Math.round(sx - bw * 0.04));
      rx = Math.min(maxX, Math.round(sx + bw * 0.04));
      sy = thickestSliceY(data, w, lx, rx, minY, maxY);
      spine.push({
        x: (sx - minX) / bw,
        y: sy == null ? 0.5 : (sy - minY) / bh
      });
    }
    lx = 0;
    ly = 0;
    ln = 0;
    rx = 0;
    ry = 0;
    rn = 0;
    for (y = minY; y <= minY + Math.round(bh * 0.42); y++) {
      for (x = minX; x <= minX + Math.round(bw * 0.28); x++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) {
          lx += x;
          ly += y;
          ln += 1;
        }
      }
      for (x = maxX - Math.round(bw * 0.28); x <= maxX; x++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) {
          rx += x;
          ry += y;
          rn += 1;
        }
      }
    }
    return finishBodyBox(data, w, {
      x0: minX,
      y0: minY,
      x1: maxX,
      y1: maxY,
      w: bw,
      h: bh,
      plant: plant,
      coreX0: (coreX0 - minX) / bw,
      coreX1: (coreX1 - minX) / bw,
      coreCx: (((coreX0 + coreX1) * 0.5) - minX) / bw,
      headX: headN ? ((headX / headN) - minX) / bw : (((coreX0 + coreX1) * 0.5) - minX) / bw,
      headY: headN ? ((headY / headN) - minY) / bh : 0.1,
      chestX: chestN ? ((chestX / chestN) - minX) / bw : (((coreX0 + coreX1) * 0.5) - minX) / bw,
      chestY: chestN ? ((chestY / chestN) - minY) / bh : 0.36,
      hipX: hipN ? ((hipX / hipN) - minX) / bw : (((coreX0 + coreX1) * 0.5) - minX) / bw,
      hipY: hipN ? ((hipY / hipN) - minY) / bh : 0.58,
      footX: footN ? ((footX / footN) - minX) / bw : 0.5,
      footY: footN ? ((footY / footN) - minY) / bh : 0.96,
      leftFootX: leftFootN ? ((leftFootX / leftFootN) - minX) / bw : 0.38,
      rightFootX: rightFootN ? ((rightFootX / rightFootN) - minX) / bw : 0.62,
      leftMost: (leftMost - minX) / bw,
      rightMost: (rightMost - minX) / bw,
      leftMostY: (leftMostY - minY) / bh,
      rightMostY: (rightMostY - minY) / bh,
      leftTipX: ln ? ((lx / ln) - minX) / bw : 0.12,
      leftTipY: ln ? ((ly / ln) - minY) / bh : 0.22,
      rightTipX: rn ? ((rx / rn) - minX) / bw : 0.88,
      rightTipY: rn ? ((ry / rn) - minY) / bh : 0.22,
      weaponSide: (rightMost - coreX1) >= (coreX0 - leftMost) ? 1 : -1,
      spine: spine
    }, coreX0, coreX1, corePeak);
  }

  function opaqueAt(data, w, x, y) {
    return data[(y * w + x) * 4 + 3] > 24;
  }

  function runThickness(data, w, x, y, dir, maxX) {
    var n = 0;
    var i;
    for (i = 0; i < 8; i++) {
      if (x + dir * i < 0 || x + dir * i > maxX) break;
      if (opaqueAt(data, w, x + dir * i, y)) n += 1;
    }
    return n;
  }

  function findHandJoint(data, w, minX, maxX, y0, y1, coreEdge, side) {
    var y, x, i, thick, tipX, tipY, handX, handY, elbowX, elbowY, foundHand;
    var dir = side < 0 ? -1 : 1;
    tipX = coreEdge;
    tipY = (y0 + y1) * 0.5;
    handX = coreEdge + dir * 4;
    handY = tipY;
    elbowX = coreEdge + dir * 2;
    elbowY = y0 + (y1 - y0) * 0.28;
    foundHand = 0;
    for (y = y0; y <= y1; y++) {
      x = coreEdge;
      if (!opaqueAt(data, w, x, y)) {
        for (i = 1; i <= 12; i++) {
          if (coreEdge - dir * i >= minX && coreEdge - dir * i <= maxX && opaqueAt(data, w, coreEdge - dir * i, y)) {
            x = coreEdge - dir * i;
            break;
          }
        }
      }
      while (x >= minX && x <= maxX && opaqueAt(data, w, x, y)) {
        thick = runThickness(data, w, x, y, dir, maxX);
        if (side < 0 ? x < tipX : x > tipX) {
          tipX = x;
          tipY = y;
        }
        if (thick >= 4) {
          if (!foundHand || (side < 0 ? x < handX : x > handX)) {
            handX = x;
            handY = y;
            foundHand = 1;
          }
        }
        x += dir;
      }
    }
    if (!foundHand) {
      handX = coreEdge + dir * Math.max(6, Math.round((maxX - minX) * 0.06));
      handY = y0 + (y1 - y0) * 0.55;
    }
    elbowX = (coreEdge + handX) * 0.5;
    elbowY = (y0 + handY) * 0.5;
    return { handX: handX, handY: handY, elbowX: elbowX, elbowY: elbowY, tipX: tipX, tipY: tipY };
  }

  function finishBodyBox(data, w, box, coreX0, coreX1, corePeak) {
    var minX = box.x0;
    var maxX = box.x1;
    var minY = box.y0;
    var bh = box.h;
    var bw = box.w;
    var y0 = minY + Math.round(bh * 0.36);
    var y1 = minY + Math.round(bh * 0.6);
    var left = findHandJoint(data, w, minX, maxX, y0, y1, coreX0, -1);
    var right = findHandJoint(data, w, minX, maxX, y0, y1, coreX1, 1);
    var hemY = minY + Math.round(bh * 0.78);
    var hemW = 0;
    var x, y, i;
    var coreW = Math.max(1, coreX1 - coreX0);
    for (y = hemY; y <= box.y1; y++) {
      for (x = minX; x <= maxX; x++) {
        i = (y * w + x) * 4;
        if (data[i + 3] > 24) hemW += 1;
      }
    }
    box.cloak = hemW / Math.max(1, box.y1 - hemY + 1) > coreW * 1.28;
    if (box.cloak) {
      if (left.handX < coreX0 - coreW * 0.22) {
        left.handX = coreX0 - Math.round(coreW * 0.08);
        left.handY = minY + Math.round(bh * 0.5);
        left.elbowX = coreX0 - Math.round(coreW * 0.03);
      }
      if (right.handX > coreX1 + coreW * 0.22) {
        right.handX = coreX1 + Math.round(coreW * 0.08);
        right.handY = minY + Math.round(bh * 0.5);
        right.elbowX = coreX1 + Math.round(coreW * 0.03);
      }
    }
    box.handLX = (left.handX - minX) / bw;
    box.handLY = (left.handY - minY) / bh;
    box.handRX = (right.handX - minX) / bw;
    box.handRY = (right.handY - minY) / bh;
    box.elbowLX = (left.elbowX - minX) / bw;
    box.elbowLY = (left.elbowY - minY) / bh;
    box.elbowRX = (right.elbowX - minX) / bw;
    box.elbowRY = (right.elbowY - minY) / bh;
    box.weaponTipL = (left.tipX - minX) / bw;
    box.weaponTipR = (right.tipX - minX) / bw;
    if (Math.abs(box.weaponTipR - box.handRX) > Math.abs(box.weaponTipL - box.handLX) + 0.04) box.weaponSide = 1;
    else if (Math.abs(box.weaponTipL - box.handLX) > Math.abs(box.weaponTipR - box.handRX) + 0.04) box.weaponSide = -1;
    return box;
  }

  var overlayBoxes = {};

  function figureBox(img, key) {
    if (key && bodyBox[key] && keyed[key] === img) return bodyBox[key];
    return measureBody(img);
  }

  function overlayBox(figure, id, load) {
    var key = id + ":" + ((load && load.weaponId) || "") + ":" + ((load && load.armorId) || "") + ":" + figure.width + "x" + figure.height;
    if (!overlayBoxes[key]) overlayBoxes[key] = measureBody(figure);
    return overlayBoxes[key];
  }

  function meshKeyId(img) {
    if (!img._meshId) {
      img._meshId = meshStamp;
      meshStamp += 1;
    }
    return img._meshId;
  }

  function shrinkCanvas(src, maxH) {
    var scale, out, octx;
    if (!src || src.height <= maxH) return src;
    scale = maxH / src.height;
    out = document.createElement("canvas");
    out.width = Math.max(1, Math.round(src.width * scale));
    out.height = maxH;
    octx = out.getContext("2d");
    octx.imageSmoothingEnabled = true;
    octx.drawImage(src, 0, 0, out.width, out.height);
    return out;
  }

  function loadOne(key, src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        images[key] = img;
        resolve(key);
      };
      img.onerror = function () { resolve(key); };
      img.src = src;
    });
  }

  function keyNext(keys, index) {
    return new Promise(function (resolve) {
      function step(i) {
        var key = keys[i];
        if (i >= keys.length) {
          resolve();
          return;
        }
        if (key && (key.charAt(0) === "c" || key.charAt(0) === "u" || key.charAt(0) === "g" || key.charAt(0) === "b" || key.charAt(0) === "i") && images[key]) {
          keyed[key] = keyGreen(images[key]);
          if (key.charAt(0) === "g" || key.charAt(0) === "b" || key.charAt(0) === "i") keyed[key] = trimCanvas(keyed[key]);
          if (key.charAt(0) !== "g" && key.charAt(0) !== "b" && key.charAt(0) !== "i") {
            footPad[key] = measureFeet(keyed[key]);
            bodyBox[key] = measureBody(keyed[key]);
          }
        }
        window.setTimeout(function () { step(i + 1); }, 0);
      }
      step(index || 0);
    });
  }

  Roak.loadArt = function () {
    var jobs = [];
    var key;
    var cutKeys = [];
    var i, piece;
    if (Roak.gear) {
      for (i = 0; i < Roak.gear.length; i++) {
        piece = Roak.gear[i];
        key = gearKey(piece.id);
        if (!files[key]) files[key] = "art/gear/" + piece.id + ".jpg?v=77";
      }
    }
    for (key in files) {
      jobs.push(loadOne(key, files[key]));
      if (key.charAt(0) === "c" || key.charAt(0) === "u" || key.charAt(0) === "g" || key.charAt(0) === "b" || key.charAt(0) === "i") cutKeys.push(key);
    }
    return Promise.all(jobs).then(function () {
      return keyNext(cutKeys, 0);
    }).then(function () {
      makeBeastThumbs();
      makeItemIcons();
      warmMeshes();
      ready = true;
    });
  };

  function cover(ctx, img, t, still) {
    var scale, w, h, x, y, drift, zoom;
    if (!img) {
      ctx.fillStyle = C.char;
      ctx.fillRect(0, 0, Roak.W, Roak.H);
      return;
    }
    zoom = still || reduced() ? 1 : 1.045 + Math.sin((t || 0) * 0.07) * 0.012;
    drift = still || reduced() ? 0 : Math.sin((t || 0) * 0.11) * 12;
    scale = Math.max(Roak.W / img.width, Roak.H / img.height) * zoom;
    w = img.width * scale;
    h = img.height * scale;
    x = (Roak.W - w) / 2 + drift;
    y = (Roak.H - h) / 2 + (still || reduced() ? 0 : Math.sin((t || 0) * 0.09) * 6);
    ctx.drawImage(img, x, y, w, h);
  }

  function drawAir(ctx, t, mood) {
    var i, m, x, y, a;
    if (reduced()) return;
    ctx.save();
    for (i = 0; i < 5; i++) {
      x = ((t * (8 + i * 3) + i * 180) % (Roak.W + 220)) - 110;
      y = 36 + i * 22 + Math.sin(t * 0.4 + i) * 6;
      ctx.fillStyle = mood === "pit" ? "rgba(110,90,138,0.10)" : "rgba(216,207,186,0.10)";
      ctx.beginPath();
      ctx.ellipse(x, y, 70 + i * 8, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (Roak.motes) {
      for (i = 0; i < Roak.motes.length; i++) {
        m = Roak.motes[i];
        a = 0.18 + m.s * 0.28;
        ctx.fillStyle = mood === "home" ? "rgba(201,168,76," + a + ")" : mood === "pit" ? "rgba(110,90,138," + a + ")" : "rgba(216,207,186," + a + ")";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = "rgba(46,42,38,0.08)";
    for (i = 0; i < 7; i++) {
      x = (i * 150 + Math.sin(t * 1.3 + i) * 18) % Roak.W;
      ctx.fillRect(x, 430 + Math.sin(t * 1.8 + i) * 5, 90, 18);
    }
    ctx.restore();
  }

  function drawSmoke(ctx, x, y, t) {
    var i, rise, a;
    if (reduced()) return;
    ctx.save();
    for (i = 0; i < 6; i++) {
      rise = ((t * 18 + i * 16) % 70);
      a = 0.28 * (1 - rise / 70);
      ctx.fillStyle = "rgba(138,133,120," + a + ")";
      ctx.beginPath();
      ctx.ellipse(x + Math.sin(t + i) * 6, y - rise, 10 + rise * 0.16, 7 + rise * 0.1, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBird(ctx, x, y, flap, scale) {
    var s = scale || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = "rgba(46,42,38,0.72)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-7, 0);
    ctx.quadraticCurveTo(-3, -4 - flap * 5, 0, 0);
    ctx.quadraticCurveTo(3, -4 - flap * 5, 7, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawWheatBand(ctx, t, x0, x1, yBase, rows, tint) {
    var i, x, h, sway, n;
    if (reduced()) return;
    ctx.save();
    ctx.strokeStyle = tint || "rgba(201,168,76,0.55)";
    ctx.lineWidth = 1.8;
    n = Math.max(8, Math.floor((x1 - x0) / 14));
    for (i = 0; i < n; i++) {
      x = x0 + (i + 0.5) * ((x1 - x0) / n);
      h = 16 + (i % 5) * 3;
      sway = Math.sin(t * 1.7 + i * 0.55) * 5;
      ctx.beginPath();
      ctx.moveTo(x, yBase);
      ctx.quadraticCurveTo(x + sway * 0.4, yBase - h * 0.55, x + sway, yBase - h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDust(ctx, t, y) {
    var i, x, a;
    if (reduced()) return;
    ctx.save();
    for (i = 0; i < 10; i++) {
      x = ((t * (18 + i * 3) + i * 92) % (Roak.W + 40)) - 20;
      a = 0.10 + (i % 3) * 0.04;
      ctx.fillStyle = "rgba(166,123,60," + a + ")";
      ctx.beginPath();
      ctx.ellipse(x, y + Math.sin(t * 1.4 + i) * 4, 10 + i, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawClouds(ctx, t, mood) {
    var i, x, y;
    if (reduced()) return;
    ctx.save();
    for (i = 0; i < 4; i++) {
      x = ((t * (6 + i * 2) + i * 240) % (Roak.W + 280)) - 140;
      y = 28 + i * 18;
      ctx.fillStyle = mood === "pit" ? "rgba(110,90,138,0.12)" : mood === "winter" ? "rgba(216,207,186,0.16)" : "rgba(216,207,186,0.14)";
      ctx.beginPath();
      ctx.ellipse(x, y, 86 + i * 10, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRiverSheen(ctx, t, pts) {
    var i, p, shift;
    if (reduced() || !pts) return;
    ctx.save();
    ctx.strokeStyle = "rgba(138,160,162,0.38)";
    ctx.lineWidth = 2;
    for (i = 0; i < pts.length; i++) {
      p = pts[i];
      shift = Math.sin(t * 1.3 + i) * 6;
      ctx.beginPath();
      ctx.moveTo(p.x + shift, p.y);
      ctx.quadraticCurveTo(p.x + 18 + shift, p.y + 4, p.x + 36 + shift, p.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWindowFlicker(ctx, t, spots) {
    var i, s, a;
    if (!spots) return;
    ctx.save();
    for (i = 0; i < spots.length; i++) {
      s = spots[i];
      a = reduced() ? 0.22 : 0.16 + Math.sin(t * 2.1 + i * 1.7) * 0.08;
      glow(ctx, s.x, s.y, s.r || 16, "rgba(242,180,53,0.85)", a);
    }
    ctx.restore();
  }

  function drawBannerCloth(ctx, t, x, y, w, h) {
    var flap = reduced() ? 0 : Math.sin(t * 2.4) * 4;
    ctx.save();
    ctx.fillStyle = "rgba(90,70,54,0.55)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.5, y + 4 + flap, x + w, y + flap);
    ctx.lineTo(x + w, y + h + flap * 0.4);
    ctx.quadraticCurveTo(x + w * 0.5, y + h + 3, x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFireGlow(ctx, t, x, y) {
    var pulse = reduced() ? 0.42 : 0.34 + Math.sin(t * 3.2) * 0.12;
    glow(ctx, x, y, 58, "rgba(242,180,53,0.85)", pulse);
    glow(ctx, x + 18, y + 10, 36, "rgba(126,59,44,0.7)", pulse * 0.85);
  }

  function drawRiverFlow(ctx, t, pts, tint) {
    var i, p, q, s, x, y, drift;
    if (reduced() || !pts || pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = tint || "rgba(168,196,198,0.32)";
    ctx.lineWidth = 1.7;
    ctx.lineCap = "round";
    for (i = 0; i < pts.length - 1; i++) {
      p = pts[i];
      q = pts[i + 1];
      for (s = 0; s < 1; s += 0.16) {
        drift = ((t * 0.18 + i * 0.11 + s) % 1);
        x = p.x + (q.x - p.x) * ((s + drift * 0.16) % 1);
        y = p.y + (q.y - p.y) * ((s + drift * 0.16) % 1);
        ctx.globalAlpha = 0.28 + 0.18 * Math.sin(t * 1.4 + i + s * 8);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + 8, y + 2.4, x + 16, y + 0.4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawWheatPatch(ctx, t, x0, x1, y0, y1, tint) {
    var i, n, x, y, h, sway, rows, r;
    if (reduced()) return;
    ctx.save();
    ctx.strokeStyle = tint || "rgba(201,168,76,0.42)";
    ctx.lineWidth = 1.5;
    rows = Math.max(2, Math.round((y1 - y0) / 18));
    n = Math.max(7, Math.floor((x1 - x0) / 13));
    for (r = 0; r < rows; r++) {
      y = y0 + (r + 0.7) * ((y1 - y0) / rows);
      for (i = 0; i < n; i++) {
        x = x0 + (i + 0.45) * ((x1 - x0) / n) + ((r % 2) * 5);
        h = 11 + ((i + r) % 5) * 2.4;
        sway = Math.sin(t * 1.55 + i * 0.48 + r * 0.7) * (3.2 + r * 0.4);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + sway * 0.35, y - h * 0.55, x + sway, y - h);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawPlantSway(ctx, t, spots, tint) {
    var i, s, sway;
    if (reduced() || !spots) return;
    ctx.save();
    ctx.strokeStyle = tint || "rgba(74,92,48,0.42)";
    ctx.lineWidth = 1.6;
    for (i = 0; i < spots.length; i++) {
      s = spots[i];
      sway = Math.sin(t * 1.35 + i * 0.8) * 4.5;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.quadraticCurveTo(s.x + sway * 0.4, s.y - s.h * 0.55, s.x + sway, s.y - s.h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAshHaze(ctx, t) {
    var i, x, y, a;
    if (reduced()) return;
    ctx.save();
    for (i = 0; i < 6; i++) {
      x = ((t * (7 + i) + i * 150) % (Roak.W + 180)) - 90;
      y = 70 + i * 18 + Math.sin(t * 0.35 + i) * 8;
      a = 0.07 + (i % 3) * 0.02;
      ctx.fillStyle = "rgba(138,133,120," + a + ")";
      ctx.beginPath();
      ctx.ellipse(x, y, 78 + i * 8, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawCanopyLight(ctx, t, warm) {
    var shift, i, x;
    if (reduced()) return;
    shift = Math.sin(t * 0.28) * 22;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (i = 0; i < 4; i++) {
      x = 180 + i * 160 + shift * (i % 2 ? -1 : 1);
      ctx.fillStyle = warm ? "rgba(201,168,76,0.055)" : "rgba(216,207,186,0.05)";
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 46, 0);
      ctx.lineTo(x + 18, 320);
      ctx.lineTo(x - 28, 320);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLeafDrift(ctx, t, tint) {
    var i, x, y, rot;
    if (reduced()) return;
    ctx.save();
    ctx.fillStyle = tint || "rgba(122,92,42,0.55)";
    for (i = 0; i < 11; i++) {
      x = ((t * (12 + i) + i * 86) % (Roak.W + 40)) - 20;
      y = 40 + ((t * (18 + i * 2) + i * 47) % 360);
      rot = t * 1.4 + i;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, 4.2, 1.8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMistBanks(ctx, t, y, tint, count) {
    var i, x;
    if (reduced()) return;
    ctx.save();
    ctx.fillStyle = tint || "rgba(216,207,186,0.12)";
    for (i = 0; i < (count || 7); i++) {
      x = ((t * (8 + i * 1.4) + i * 130) % (Roak.W + 160)) - 80;
      ctx.beginPath();
      ctx.ellipse(x, y + Math.sin(t * 0.7 + i) * 8, 78 + i * 6, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSeaSwell(ctx, t) {
    var i, y, shift;
    if (reduced()) return;
    ctx.save();
    ctx.strokeStyle = "rgba(168,184,186,0.28)";
    ctx.lineWidth = 1.6;
    for (i = 0; i < 7; i++) {
      y = 392 + i * 16;
      shift = Math.sin(t * 1.15 + i * 0.7) * 10;
      ctx.beginPath();
      ctx.moveTo(18, y);
      ctx.quadraticCurveTo(90 + shift, y + 4, 170, y);
      ctx.quadraticCurveTo(250 - shift, y - 3, 340, y + 1);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRunePulse(ctx, t) {
    var i, a, spots;
    spots = [
      { x: 92, y: 168 }, { x: 168, y: 128 }, { x: 268, y: 104 }, { x: 392, y: 92 },
      { x: 520, y: 92 }, { x: 648, y: 108 }, { x: 760, y: 136 }, { x: 848, y: 176 },
      { x: 118, y: 430 }, { x: 250, y: 478 }, { x: 430, y: 502 }, { x: 620, y: 492 },
      { x: 790, y: 448 }, { x: 868, y: 392 }
    ];
    ctx.save();
    for (i = 0; i < spots.length; i++) {
      a = reduced() ? 0.16 : 0.12 + Math.sin(t * 1.7 + i * 0.55) * 0.08;
      glow(ctx, spots[i].x, spots[i].y, 18, "rgba(138,110,176,0.9)", a);
    }
    ctx.restore();
  }

  function drawClothSway(ctx, t, x, y, w, h, tint) {
    var flap = reduced() ? 0 : Math.sin(t * 2.1 + x * 0.01) * 3.4;
    ctx.save();
    ctx.fillStyle = tint || "rgba(168,154,122,0.28)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w * 0.5, y + 3 + flap, x + w, y + flap * 0.4);
    ctx.lineTo(x + w, y + h + flap * 0.3);
    ctx.quadraticCurveTo(x + w * 0.5, y + h + 2, x, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPaintedBirds(ctx, t, birds) {
    var i, b, flap;
    if (reduced() || !birds) return;
    for (i = 0; i < birds.length; i++) {
      b = birds[i];
      flap = Math.sin(t * 7.2 + i * 1.3);
      drawBird(ctx, b.x + Math.sin(t * 0.35 + i) * 6, b.y + Math.cos(t * 0.28 + i) * 2, flap, b.s || 0.7);
    }
  }

  function drawHeatherSway(ctx, t) {
    var i, x, y, sway;
    if (reduced()) return;
    ctx.save();
    ctx.strokeStyle = "rgba(110,90,118,0.38)";
    ctx.lineWidth = 1.5;
    for (i = 0; i < 18; i++) {
      x = 40 + (i % 9) * 28 + (i > 8 ? 520 : 0);
      y = 430 + (i % 4) * 18;
      sway = Math.sin(t * 1.4 + i * 0.6) * 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + sway * 0.4, y - 10, x + sway, y - 16);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMossHang(ctx, t) {
    var i, hang, sway;
    var hangs = [
      { x: 78, y: 54, h: 52 }, { x: 132, y: 42, h: 40 }, { x: 196, y: 68, h: 58 },
      { x: 268, y: 50, h: 36 }, { x: 704, y: 46, h: 48 }, { x: 768, y: 38, h: 42 },
      { x: 832, y: 62, h: 56 }, { x: 898, y: 50, h: 38 }
    ];
    if (reduced()) return;
    ctx.save();
    ctx.strokeStyle = "rgba(74,92,48,0.42)";
    ctx.lineWidth = 1.5;
    for (i = 0; i < hangs.length; i++) {
      hang = hangs[i];
      sway = Math.sin(t * 1.05 + i * 0.65) * 5.5;
      ctx.beginPath();
      ctx.moveTo(hang.x, hang.y);
      ctx.quadraticCurveTo(hang.x + sway * 0.35, hang.y + hang.h * 0.52, hang.x + sway, hang.y + hang.h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(hang.x + 7, hang.y + 6);
      ctx.quadraticCurveTo(hang.x + 7 + sway * 0.3, hang.y + hang.h * 0.48, hang.x + 5 + sway * 0.8, hang.y + hang.h * 0.82);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHorizonPulse(ctx, t) {
    var a = reduced() ? 0.08 : 0.07 + Math.sin(t * 0.9) * 0.04;
    glow(ctx, 480, 248, 90, "rgba(110,90,138,0.7)", a);
  }

  function drawSceneLife(ctx, t, key, extra) {
    extra = extra || {};
    if (key === "fernfieldIso") {
      drawWheatPatch(ctx, t, 0, 250, 430, 536, "rgba(186,154,72,0.38)");
      drawWheatPatch(ctx, t, 300, 660, 492, 538, "rgba(186,154,72,0.34)");
      drawWheatPatch(ctx, t, 710, 958, 430, 536, "rgba(186,154,72,0.38)");
      drawWheatPatch(ctx, t, 0, 70, 300, 410, "rgba(186,154,72,0.28)");
      drawWheatPatch(ctx, t, 890, 958, 300, 410, "rgba(186,154,72,0.28)");
      drawRiverFlow(ctx, t, [{ x: 292, y: 168 }, { x: 236, y: 248 }, { x: 168, y: 332 }, { x: 92, y: 430 }], "rgba(138,160,162,0.34)");
      drawRiverFlow(ctx, t, [{ x: 612, y: 78 }, { x: 690, y: 168 }, { x: 792, y: 268 }, { x: 888, y: 372 }], "rgba(138,160,162,0.34)");
      drawAshHaze(ctx, t);
      drawWindowFlicker(ctx, t, [{ x: 704, y: 168, r: 16 }]);
      if (extra.hearth) drawSmoke(ctx, extra.hearth.x, extra.hearth.y, t);
    } else if (key === "hartwickIso") {
      drawWheatPatch(ctx, t, 0, 168, 438, 536, "rgba(186,154,72,0.36)");
      drawWheatPatch(ctx, t, 800, 958, 438, 536, "rgba(186,154,72,0.36)");
      drawRiverFlow(ctx, t, [{ x: 78, y: 188 }, { x: 128, y: 278 }, { x: 176, y: 372 }, { x: 214, y: 478 }], "rgba(138,160,162,0.32)");
      drawRiverFlow(ctx, t, [{ x: 690, y: 168 }, { x: 768, y: 258 }, { x: 848, y: 352 }, { x: 910, y: 448 }], "rgba(138,160,162,0.32)");
      drawSmoke(ctx, 214, 92, t);
      drawSmoke(ctx, 468, 78, t);
      drawSmoke(ctx, 792, 72, t);
      drawSmoke(ctx, 318, 248, t);
      drawWindowFlicker(ctx, t, [
        { x: 168, y: 168, r: 12 }, { x: 292, y: 148, r: 12 }, { x: 508, y: 132, r: 14 },
        { x: 742, y: 168, r: 16 }, { x: 214, y: 392, r: 12 }, { x: 748, y: 404, r: 12 },
        { x: 118, y: 292, r: 11 }, { x: 812, y: 318, r: 11 }
      ]);
      drawClothSway(ctx, t, 118, 292, 34, 14, "rgba(168,154,122,0.26)");
      drawClothSway(ctx, t, 812, 318, 36, 16, "rgba(154,132,96,0.26)");
      drawClothSway(ctx, t, 248, 214, 28, 12, "rgba(120,92,64,0.24)");
      drawClothSway(ctx, t, 690, 228, 30, 13, "rgba(120,92,64,0.24)");
    } else if (key === "crownhavenIso") {
      drawWheatPatch(ctx, t, 0, 250, 430, 536, "rgba(186,154,72,0.34)");
      drawWheatPatch(ctx, t, 710, 958, 430, 536, "rgba(186,154,72,0.34)");
      drawRiverFlow(ctx, t, [{ x: 292, y: 168 }, { x: 236, y: 248 }, { x: 168, y: 332 }, { x: 92, y: 430 }], "rgba(138,160,162,0.3)");
      drawRiverFlow(ctx, t, [{ x: 612, y: 78 }, { x: 690, y: 168 }, { x: 792, y: 268 }, { x: 888, y: 372 }], "rgba(138,160,162,0.3)");
      drawSmoke(ctx, 742, 78, t);
      drawSmoke(ctx, 788, 92, t);
      drawSmoke(ctx, 818, 70, t);
      drawSmoke(ctx, 700, 110, t);
      drawFireGlow(ctx, t, 768, 118);
      drawFireGlow(ctx, t, 812, 96);
      drawWindowFlicker(ctx, t, [{ x: 742, y: 168, r: 18 }]);
    } else if (key === "roadEast" || key === "road") {
      drawClouds(ctx, t, "home");
      drawWheatPatch(ctx, t, 0, 300, 250, 536, "rgba(186,154,72,0.28)");
      drawWheatPatch(ctx, t, 660, 958, 250, 536, "rgba(186,154,72,0.28)");
      drawPlantSway(ctx, t, [
        { x: 268, y: 428, h: 30 }, { x: 312, y: 468, h: 34 }, { x: 352, y: 508, h: 28 },
        { x: 608, y: 434, h: 30 }, { x: 654, y: 474, h: 34 }, { x: 702, y: 510, h: 28 }
      ], "rgba(74,92,48,0.36)");
      if (key === "roadEast") {
        drawPaintedBirds(ctx, t, [{ x: 612, y: 78, s: 0.7 }, { x: 668, y: 62, s: 0.62 }, { x: 724, y: 86, s: 0.58 }]);
      }
    } else if (key === "battle") {
      drawClouds(ctx, t, "battle");
      drawWheatPatch(ctx, t, 0, 250, 168, 268, "rgba(186,154,72,0.26)");
      drawWheatPatch(ctx, t, 710, 958, 168, 268, "rgba(186,154,72,0.26)");
      drawPlantSway(ctx, t, [
        { x: 48, y: 500, h: 28 }, { x: 92, y: 518, h: 24 }, { x: 860, y: 504, h: 26 }, { x: 910, y: 522, h: 22 }
      ], "rgba(74,92,48,0.34)");
    } else if (key === "hartwickOutskirts") {
      drawWheatPatch(ctx, t, 0, 150, 430, 536, "rgba(186,154,72,0.34)");
      drawWheatPatch(ctx, t, 810, 958, 430, 536, "rgba(186,154,72,0.34)");
      drawRiverFlow(ctx, t, [{ x: 48, y: 248 }, { x: 92, y: 332 }, { x: 128, y: 420 }], "rgba(138,160,162,0.3)");
      drawRiverFlow(ctx, t, [{ x: 860, y: 268 }, { x: 910, y: 352 }, { x: 940, y: 430 }], "rgba(138,160,162,0.3)");
      drawClothSway(ctx, t, 78, 214, 92, 28, "rgba(168,154,122,0.18)");
      drawClothSway(ctx, t, 742, 228, 108, 30, "rgba(168,154,122,0.18)");
      drawSmoke(ctx, 168, 248, t);
      drawSmoke(ctx, 792, 262, t);
      drawFireGlow(ctx, t, 168, 268);
      drawFireGlow(ctx, t, 792, 282);
    } else if (key === "watch") {
      drawCanopyLight(ctx, t, true);
      drawLeafDrift(ctx, t, "rgba(122,92,42,0.5)");
      drawMossHang(ctx, t);
      drawPlantSway(ctx, t, [
        { x: 54, y: 468, h: 28 }, { x: 108, y: 502, h: 24 }, { x: 168, y: 486, h: 22 },
        { x: 792, y: 474, h: 26 }, { x: 848, y: 508, h: 22 }, { x: 906, y: 490, h: 24 }
      ], "rgba(74,92,48,0.32)");
    } else if (key === "forest") {
      drawCanopyLight(ctx, t, true);
      drawLeafDrift(ctx, t, "rgba(138,110,52,0.48)");
      drawMistBanks(ctx, t, 268, "rgba(138,110,176,0.10)", 5);
    } else if (key === "kael") {
      drawClouds(ctx, t, "winter");
      drawDust(ctx, t, 468);
      drawHorizonPulse(ctx, t);
    } else if (key === "moors") {
      drawMistBanks(ctx, t, 248, "rgba(216,207,186,0.13)", 8);
      drawMistBanks(ctx, t, 318, "rgba(186,180,168,0.10)", 6);
      drawSmoke(ctx, 612, 118, t);
      drawSmoke(ctx, 648, 108, t);
      drawHeatherSway(ctx, t);
    } else if (key === "spires") {
      drawSeaSwell(ctx, t);
      drawMistBanks(ctx, t, 292, "rgba(216,207,186,0.12)", 6);
      if (!reduced()) glow(ctx, 118, 92, 80, "rgba(216,207,186,0.55)", 0.08 + Math.sin(t * 0.6) * 0.03);
    } else if (key === "pit") {
      drawRunePulse(ctx, t);
      drawMistBanks(ctx, t, 318, "rgba(110,90,138,0.12)", 6);
    } else if (key === "fernfield" || key === "fernfieldRebuilt") {
      drawWheatPatch(ctx, t, 0, 280, 390, 536, "rgba(186,154,72,0.32)");
      drawWheatPatch(ctx, t, 700, 958, 430, 536, "rgba(186,154,72,0.28)");
      drawRiverFlow(ctx, t, [{ x: 248, y: 248 }, { x: 318, y: 318 }, { x: 402, y: 392 }, { x: 488, y: 468 }], "rgba(138,160,162,0.32)");
      drawAshHaze(ctx, t);
      drawWindowFlicker(ctx, t, [{ x: 704, y: 214, r: 16 }]);
      if (key === "fernfieldRebuilt") {
        drawSmoke(ctx, 742, 128, t);
        drawSmoke(ctx, 788, 118, t);
      }
    } else if (key === "crownhaven") {
      drawWheatPatch(ctx, t, 0, 220, 390, 536, "rgba(186,154,72,0.3)");
      drawWheatPatch(ctx, t, 740, 958, 390, 536, "rgba(186,154,72,0.3)");
      drawSmoke(ctx, 612, 92, t);
      drawSmoke(ctx, 668, 78, t);
      drawFireGlow(ctx, t, 430, 148);
      drawFireGlow(ctx, t, 612, 128);
      drawClouds(ctx, t, "winter");
    } else {
      drawClouds(ctx, t, "battle");
    }
  }

  function drawRoadScenery(ctx, t, regionId) {
    var key = "roadEast";
    if (regionId === "forest") key = "forest";
    else if (regionId === "demesne") key = "moors";
    else if (regionId === "spires") key = "spires";
    else if (regionId === "pit") key = "pit";
    drawSceneLife(ctx, t, key);
  }

  function drawHomeScenery(ctx, t, siteId, hearth) {
    var key = siteId === "hartwick" ? "hartwickIso" : siteId === "crownhaven" ? "crownhavenIso" : "fernfieldIso";
    drawSceneLife(ctx, t, key, hearth ? { hearth: hearth } : null);
  }

  function hashSeed(text) {
    var s = 0;
    var i;
    var str = String(text || "");
    for (i = 0; i < str.length; i++) s = (s * 33 + str.charCodeAt(i)) % 997;
    return s * 0.017;
  }

  function smooth01(u) {
    if (u <= 0) return 0;
    if (u >= 1) return 1;
    return u * u * (3 - 2 * u);
  }

  function idleBreath(t, rate, seed) {
    var s = Math.sin(t * rate + seed);
    return s < 0 ? -Math.pow(-s, 0.88) : Math.pow(s, 0.88);
  }

  function idleStance(t, seed, period) {
    var cycle = (t + seed * 2.4) / period;
    var f = cycle - Math.floor(cycle);
    if (f < 0.4) return -1;
    if (f < 0.5) return -1 + 2 * smooth01((f - 0.4) / 0.1);
    if (f < 0.9) return 1;
    return 1 - 2 * smooth01((f - 0.9) / 0.1);
  }

  function idleProfile(unit, id) {
    var kind = (unit && (unit.kind || unit.id)) || id || "";
    if (kind === "hound" || kind === "stalker" || kind === "ironboar" || kind === "bellows") {
      return { rate: 2.35, breath: 0.02, pant: 0.01, shift: 0.35, hold: 4.4, rot: 0.003 };
    }
    if (kind === "husk" || kind === "thrall") {
      return { rate: 0.92, breath: 0.012, shift: 0.4, hold: 6.8, rot: 0.004 };
    }
    if (kind === "golem" || kind === "briar") {
      return { rate: 0.68, breath: 0.01, shift: 0.2, hold: 7.6, rot: 0.002 };
    }
    if (kind === "aetherion" || kind === "vorthak") {
      return { rate: 1.02, breath: 0.018, shift: 0, hold: 8, rot: 0, hover: 1.3 };
    }
    if ((unit && unit.boss) || kind === "kael" || kind === "seraphiel" || kind === "durgan" || kind === "roak" || kind === "noctheris") {
      return { rate: 1.12, breath: 0.014, shift: 0.3, hold: 6.2, rot: 0.003 };
    }
    if (unit && unit.team === "enemy") return { rate: 1.32, breath: 0.016, shift: 0.4, hold: 5.4, rot: 0.0035 };
    return { rate: 1.28, breath: 0.015, shift: 0.35, hold: 5.8, rot: 0.003 };
  }

  function pose(unit, t, battle, id) {
    if (unit && unit.stagePose) return unit.stagePose;
    var seed = hashSeed((unit && (unit.id || unit.name)) || id) + ((unit && unit.row) || 0) * 0.4;
    var profile = idleProfile(unit, id);
    var y = profile.hover && !reduced() ? Math.sin(t * profile.rate * 0.62 + seed) * profile.hover : 0;
    if (unit && (unit.down || unit.dead)) {
      return { x: 0, y: 0, scaleX: 1, scaleY: 0.92, rot: 0, lean: 0 };
    }
    return { x: 0, y: y, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
  }

  function cutKey(id, name) {
    if (name === "Bellows-hound") return "cBellows";
    if (name === "Iron-boar") return "cIronboar";
    if (name === "Black patrol") return "cPatrol";
    if (name === "Black-steel warden") return "cBlackwarden";
    if (name === "Spire-witch") return "cSpirewitch";
    if (name === "Anvil sentinel") return "cGolem";
    if (id === "runlan") return "cRunlan";
    if (id === "calypsa") return "cCalypsa";
    if (id === "vallen") return "cVallen";
    if (id === "van") return "cVan";
    if (id === "kael") return "cKael";
    if (id === "outrider" || id === "whisper") return "cOutrider";
    if (id === "hound" || id === "crow" || id === "spider") return "cHound";
    if (id === "brute" || id === "boar") return "cBrute";
    if (id === "reeve") return "cReeve";
    if (id === "bearer") return "cBearer";
    if (id === "husk" || id === "hollow" || id === "strawman" || id === "sludge" || id === "hearthwraith") return "cHusk";
    if (id === "thrall") return "cThrall";
    if (id === "briar") return "cBriar";
    if (id === "warden") return "cWarden";
    if (id === "bladesinger") return "cBladesinger";
    if (id === "thorn") return "cThorn";
    if (id === "reaver") return "cReaver";
    if (id === "golem") return "cGolem";
    if (id === "stalker") return "cStalker";
    if (id === "seraphiel") return "cSeraphiel";
    if (id === "aetherion") return "cAetherion";
    if (id === "vorthak") return "cVorthak";
    if (id === "durgan") return "cDurgan";
    if (id === "roak") return "cRoak";
    if (id === "noctheris") return "cNoctheris";
    return "cFollower";
  }

  function battleBg(nodeId) {
    var node = Roak.nodeById ? Roak.nodeById(nodeId) : null;
    var region = node && node.region;
    if (nodeId === "kael") return images.kaelScene;
    if (nodeId === "greenwatch" || nodeId === "watch") return images.watch || images.forest;
    if (region === "forest") return images.forest;
    if (region === "demesne") return images.moors;
    if (region === "spires") return images.spires;
    if (region === "pit") return images.pit;
    return images.battle;
  }

  function battleSceneKey(nodeId) {
    var node = Roak.nodeById ? Roak.nodeById(nodeId) : null;
    var region = node && node.region;
    if (nodeId === "kael") return "kael";
    if (nodeId === "greenwatch" || nodeId === "watch") return "watch";
    if (region === "forest") return "forest";
    if (region === "demesne") return "moors";
    if (region === "spires") return "spires";
    if (region === "pit") return "pit";
    return "battle";
  }

  function unitHeight(kind) {
    if (kind === "roak") return 196;
    if (kind === "noctheris") return 188;
    if (kind === "kael" || kind === "seraphiel") return 176;
    if (kind === "aetherion" || kind === "vorthak") return 168;
    if (kind === "durgan") return 142;
    if (kind === "golem") return 156;
    if (kind === "briar") return 108;
    if (kind === "van") return 150;
    return 126;
  }

  function gearKey(id) {
    if (!id) return null;
    return "g" + id.charAt(0).toUpperCase() + id.slice(1);
  }

  function unarmedKey(id) {
    if (id === "runlan") return "uRunlan";
    if (id === "calypsa") return "uCalypsa";
    if (id === "vallen") return "uVallen";
    if (id === "van") return "uVan";
    return null;
  }

  function defaultWeapon(id) {
    if (id === "runlan") return "bow";
    if (id === "calypsa" || id === "vallen") return "blade";
    if (id === "van") return "mace";
    return null;
  }

  function heroLoadout(unit, id) {
    return {
      weaponId: unit && unit.weaponId,
      armorId: unit && unit.armorId,
      dressed: !!(unit && (unit.weaponId || unit.armorId))
    };
  }

  var lookState = {};
  var bladeWeapons = {
    blade: 1, sun: 1, companyblade: 1, moonblade: 1, aetherfang: 1,
    moonwhisper: 1, reaverblade: 1, vorthakfang: 1, blacksteel: 1
  };

  function lookFile(name) {
    return "art/looks/" + name + ".jpg?v=47";
  }

  function requestLook(name) {
    var img;
    if (!name || lookState[name]) return;
    lookState[name] = "loading";
    img = new Image();
    img.onload = function () {
      keyed["look:" + name] = keyGreen(img);
      footPad["look:" + name] = measureFeet(keyed["look:" + name]);
      bodyBox["look:" + name] = measureBody(keyed["look:" + name]);
      lookState[name] = "ready";
      warmMeshes();
    };
    img.onerror = function () {
      lookState[name] = "missing";
    };
    img.src = lookFile(name);
  }

  function lookReady(name) {
    if (!name) return false;
    if (lookState[name] === "ready" && keyed["look:" + name]) return true;
    requestLook(name);
    return false;
  }

  function dressedLookKey(id, load) {
    var names = [];
    var weapon = load.weaponId;
    var armor = load.armorId;
    var i;
    if (!load.dressed) return null;
    if (weapon && armor) names.push(id + "-" + weapon + "-" + armor);
    if (weapon && armor && bladeWeapons[weapon]) names.push(id + "-blade-" + armor);
    if (armor) names.push(id + "-" + armor);
    if (weapon) names.push(id + "-" + weapon);
    for (i = 0; i < names.length; i++) {
      if (lookReady(names[i])) return "look:" + names[i];
    }
    return null;
  }

  function drawGearPiece(ctx, key, x, y, h, rot, grip) {
    var img = keyed[key] || images[key];
    var w;
    if (!img) return;
    w = h * (img.width / img.height);
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    if (grip === "base") ctx.drawImage(img, -w / 2, -h, w, h);
    else ctx.drawImage(img, -w / 2, -h / 2, w, h);
    ctx.restore();
  }

  function drawHeroGear(ctx, id, w, h, load) {
    var armor = load.armorId;
    var weapon = load.weaponId || defaultWeapon(id);
    var hands = {
      runlan: { x: -w * 0.10, y: -h * 0.38 },
      vallen: { x: -w * 0.09, y: -h * 0.38 },
      calypsa: { x: -w * 0.10, y: -h * 0.38 },
      van: { x: -w * 0.22, y: -h * 0.40 }
    };
    var hand = hands[id] || { x: -w * 0.15, y: -h * 0.40 };
    var longArm = weapon === "bow" || weapon === "moonbow" || weapon === "staff";
    if (armor && armor !== "shield") {
      drawGearPiece(ctx, gearKey(armor), 0, -h * 0.54, armor === "kingsrobe" || armor === "barkcloak" ? h * 0.54 : h * 0.34, 0);
    }
    if (weapon) {
      drawGearPiece(ctx, gearKey(weapon), hand.x, hand.y, longArm ? h * 0.62 : h * 0.38, longArm ? 0.04 : 0.18, "base");
    }
    if (armor === "shield" || id === "calypsa" || id === "van") {
      drawGearPiece(ctx, "gShield", w * 0.12, -h * 0.46, h * 0.28, 0);
    }
  }

  function dressedHero(state, id, down) {
    var load = Roak.heldLoadout ? Roak.heldLoadout(state, id) : { weapon: null, armor: null };
    return {
      id: id,
      kind: id,
      team: "hero",
      down: !!down,
      weaponId: load.weapon ? load.weapon.id : null,
      armorId: load.armor ? load.armor.id : null
    };
  }

  function meshBody(key) {
    if (key === "cAetherion") return "serpent";
    if (key === "cVorthak") return "dragon";
    if (key === "cHound" || key === "cStalker" || key === "cIronboar" || key === "cBellows") return "beast";
    if (key === "cGolem") return "golem";
    if (key === "cBriar" || key === "cThorn") return "plant";
    if (key === "cNoctheris") return "many";
    return "human";
  }

  function clamp01(v) {
    if (v < 0.02) return 0.02;
    if (v > 0.98) return 0.98;
    return v;
  }

  function addBone(rig, id, parent, x, y) {
    rig.bones.push({ id: id, parent: parent, x: clamp01(x), y: clamp01(y) });
    rig.index[id] = rig.bones.length - 1;
    return rig.index[id];
  }

  function buildRig(body, box) {
    var rig = { body: body, bones: [], index: {}, weaponSide: box.weaponSide || 1, box: box };
    var cx = box.coreCx;
    var hx = box.headX;
    var hy = box.headY;
    var chestX = box.chestX;
    var chestY = box.chestY;
    var hipX = box.hipX;
    var hipY = box.hipY;
    var hips, chest, neck, i, spine;
    if (body === "serpent") {
      spine = box.spine || [];
      addBone(rig, "spine0", -1, spine[0] ? spine[0].x : 0.08, spine[0] ? spine[0].y : 0.42);
      for (i = 1; i <= 8; i++) {
        addBone(rig, "spine" + i, i - 1, spine[i] ? spine[i].x : i / 8, spine[i] ? spine[i].y : 0.5);
      }
      return rig;
    }
    if (body === "beast") {
      chest = addBone(rig, "chest", -1, chestX || 0.5, Math.max(0.42, chestY || 0.5));
      neck = addBone(rig, "neck", chest, (box.leftTipX + (chestX || 0.5)) * 0.5, (box.leftTipY + (chestY || 0.5)) * 0.5);
      addBone(rig, "head", neck, box.leftTipX, box.leftTipY);
      addBone(rig, "frontL", chest, box.leftFootX, 0.78);
      addBone(rig, "frontR", chest, Math.min(0.46, box.leftFootX + 0.12), 0.8);
      addBone(rig, "hindL", chest, Math.max(0.58, box.rightFootX - 0.1), 0.78);
      addBone(rig, "hindR", chest, box.rightFootX, 0.8);
      addBone(rig, "tail", chest, box.rightTipX, Math.max(0.38, box.rightTipY));
      return rig;
    }
    if (body === "dragon") {
      chest = addBone(rig, "chest", -1, chestX || 0.48, Math.max(0.46, chestY || 0.52));
      neck = addBone(rig, "neck", chest, (box.leftTipX + (chestX || 0.48)) * 0.5, (box.leftTipY + 0.4) * 0.5);
      addBone(rig, "head", neck, box.leftTipX, box.leftTipY);
      addBone(rig, "wingL", chest, 0.5, 0.18);
      addBone(rig, "wingR", chest, 0.68, 0.22);
      addBone(rig, "legL", chest, box.leftFootX, 0.86);
      addBone(rig, "legR", chest, box.rightFootX, 0.86);
      addBone(rig, "tail", chest, box.rightTipX, Math.max(0.42, box.spine && box.spine[7] ? box.spine[7].y : 0.55));
      return rig;
    }
    if (body === "golem") {
      hips = addBone(rig, "hips", -1, hipX, hipY);
      chest = addBone(rig, "chest", hips, chestX, chestY);
      addBone(rig, "head", chest, hx, Math.min(hy, 0.12));
      addBone(rig, "armL", chest, box.handLX || box.leftMost, box.handLY || box.leftMostY);
      addBone(rig, "armR", chest, box.handRX || box.rightMost, box.handRY || box.rightMostY);
      addBone(rig, "legL", hips, box.leftFootX, 0.9);
      addBone(rig, "legR", hips, box.rightFootX, 0.9);
      return rig;
    }
    if (body === "plant") {
      hips = addBone(rig, "hips", -1, hipX, Math.max(hipY, 0.62));
      chest = addBone(rig, "chest", hips, chestX, chestY);
      neck = addBone(rig, "neck", chest, hx, hy + 0.08);
      addBone(rig, "head", neck, hx, hy);
      addBone(rig, "armL", chest, box.handLX || box.leftMost, box.handLY || box.leftMostY);
      addBone(rig, "armR", chest, box.handRX || box.rightMost, box.handRY || box.rightMostY);
      addBone(rig, "feet", hips, box.footX, 0.96);
      return rig;
    }
    if (body === "many") {
      hips = addBone(rig, "hips", -1, cx, 0.62);
      chest = addBone(rig, "chest", hips, cx, 0.4);
      addBone(rig, "head", chest, hx, hy);
      addBone(rig, "armUL", chest, box.handLX || box.leftMost, 0.3);
      addBone(rig, "armML", chest, box.handLX || box.leftMost, 0.42);
      addBone(rig, "armLL", chest, box.handLX || box.leftMost, 0.54);
      addBone(rig, "armUR", chest, box.handRX || box.rightMost, 0.3);
      addBone(rig, "armMR", chest, box.handRX || box.rightMost, 0.42);
      addBone(rig, "armLR", chest, box.handRX || box.rightMost, 0.54);
      addBone(rig, "hem", hips, box.footX, 0.94);
      return rig;
    }
    hips = addBone(rig, "hips", -1, hipX, hipY);
    chest = addBone(rig, "chest", hips, chestX, chestY);
    neck = addBone(rig, "neck", chest, (hx + chestX) * 0.5, (hy + chestY) * 0.5);
    addBone(rig, "head", neck, hx, hy);
    addBone(rig, "upperArmL", chest, box.coreX0 + 0.02, chestY - 0.02);
    addBone(rig, "forearmL", rig.index.upperArmL, box.elbowLX || ((box.coreX0 + (box.handLX || box.leftMost)) * 0.5), box.elbowLY || ((chestY + (box.handLY || 0.5)) * 0.5));
    addBone(rig, "handL", rig.index.forearmL, box.handLX || box.leftMost, box.handLY || box.leftMostY);
    addBone(rig, "upperArmR", chest, box.coreX1 - 0.02, chestY - 0.02);
    addBone(rig, "forearmR", rig.index.upperArmR, box.elbowRX || ((box.coreX1 + (box.handRX || box.rightMost)) * 0.5), box.elbowRY || ((chestY + (box.handRY || 0.5)) * 0.5));
    addBone(rig, "handR", rig.index.forearmR, box.handRX || box.rightMost, box.handRY || box.rightMostY);
    addBone(rig, "thighL", hips, box.leftFootX, hipY + 0.14);
    addBone(rig, "shinL", rig.index.thighL, box.leftFootX, 0.93);
    addBone(rig, "thighR", hips, box.rightFootX, hipY + 0.14);
    addBone(rig, "shinR", rig.index.thighR, box.rightFootX, 0.93);
    addBone(rig, "hem", hips, box.footX, 0.94);
    return rig;
  }

  function distSeg(px, py, x0, y0, x1, y1) {
    var dx = x1 - x0;
    var dy = y1 - y0;
    var len2 = dx * dx + dy * dy;
    var t, qx, qy;
    if (len2 < 0.0000001) {
      dx = px - x0;
      dy = py - y0;
      return Math.sqrt(dx * dx + dy * dy);
    }
    t = ((px - x0) * dx + (py - y0) * dy) / len2;
    if (t < 0) t = 0;
    if (t > 1) t = 1;
    qx = x0 + dx * t;
    qy = y0 + dy * t;
    dx = px - qx;
    dy = py - qy;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function skinWeights(rig, u, v) {
    var i, bone, parent, d, w, best, n, j, tmp, sum;
    var list = [];
    var box = rig.box || {};
    var coreL = box.coreX0 != null ? box.coreX0 : 0.3;
    var coreR = box.coreX1 != null ? box.coreX1 : 0.7;
    var handL = box.handLX != null ? box.handLX : 0.28;
    var handR = box.handRX != null ? box.handRX : 0.72;
    var cloak = !!box.cloak;
    var armBone, cloakVert, weaponL, weaponR, nearHandL, nearHandR;
    for (i = 0; i < rig.bones.length; i++) {
      bone = rig.bones[i];
      parent = bone.parent >= 0 ? rig.bones[bone.parent] : bone;
      d = distSeg(u, v, parent.x, parent.y, bone.x, bone.y);
      w = 1 / (d * d + 0.01);
      armBone = bone.id.indexOf("Arm") >= 0 || bone.id.indexOf("arm") >= 0 || bone.id.indexOf("forearm") >= 0;
      cloakVert = cloak && v > 0.26 && v < 0.96 && (u < coreL - 0.02 || u > coreR + 0.02);
      weaponL = u < handL - 0.02 && v > 0.06 && v < 0.98;
      weaponR = u > handR + 0.02 && v > 0.06 && v < 0.98;
      nearHandL = Math.abs(u - handL) < 0.1 && Math.abs(v - (box.handLY || 0.5)) < 0.14;
      nearHandR = Math.abs(u - handR) < 0.1 && Math.abs(v - (box.handRY || 0.5)) < 0.14;
      if (rig.body === "human" || rig.body === "plant" || rig.body === "golem") {
        if (armBone && u > coreL && u < coreR && v > 0.24 && v < 0.58) w *= 0.12;
        if ((bone.id === "head" || bone.id === "neck") && v > 0.28) w *= 0.12;
        if ((bone.id.indexOf("thigh") >= 0 || bone.id.indexOf("shin") >= 0 || bone.id.indexOf("leg") >= 0 || bone.id === "feet") && v < 0.5) w *= 0.2;
        if (cloakVert && armBone && !nearHandL && !nearHandR && !weaponL && !weaponR) w *= 0.08;
        if (cloakVert && (bone.id === "chest" || bone.id === "hips" || bone.id === "hem")) w *= 2.1;
        if (weaponL && (bone.id === "handL" || bone.id === "forearmL")) w *= 3.4;
        if (weaponR && (bone.id === "handR" || bone.id === "forearmR")) w *= 3.4;
        if (weaponL && bone.id !== "handL" && bone.id !== "forearmL") w *= 0.08;
        if (weaponR && bone.id !== "handR" && bone.id !== "forearmR") w *= 0.08;
        if ((nearHandL && (bone.id === "handL" || bone.id === "forearmL")) || (nearHandR && (bone.id === "handR" || bone.id === "forearmR"))) w *= 1.8;
      }
      if (bone.id === "head" && v < 0.18) w *= 2.4;
      if ((bone.id.indexOf("shin") >= 0 || bone.id.indexOf("leg") >= 0 || bone.id === "feet") && v > 0.86) w *= 2.2;
      if (bone.id === "hem" && v > 0.72) w *= 2.8;
      if (cloak && v > 0.78 && (bone.id.indexOf("thigh") >= 0 || bone.id.indexOf("shin") >= 0)) w *= 0.35;
      list.push({ i: i, w: w });
    }
    best = [];
    for (n = 0; n < 3; n++) {
      tmp = 0;
      for (j = 1; j < list.length; j++) if (list[j].w > list[tmp].w) tmp = j;
      if (list[tmp].w <= 0) break;
      best.push({ i: list[tmp].i, w: list[tmp].w });
      list[tmp].w = 0;
    }
    sum = 0;
    for (i = 0; i < best.length; i++) sum += best[i].w;
    if (sum <= 0) return [{ i: 0, w: 1 }];
    for (i = 0; i < best.length; i++) best[i].w /= sum;
    return best;
  }

  function meshGrid(height) {
    if (height >= 250) return { cols: 20, rows: 30 };
    if (height >= 180) return { cols: 14, rows: 22 };
    return { cols: 9, rows: 14 };
  }

  function cellSolid(data, iw, ih, x0, y0, x1, y1) {
    var x, y, i, stepX, stepY;
    x0 = Math.max(0, Math.floor(x0));
    y0 = Math.max(0, Math.floor(y0));
    x1 = Math.min(iw - 1, Math.ceil(x1));
    y1 = Math.min(ih - 1, Math.ceil(y1));
    stepX = Math.max(1, Math.round((x1 - x0) / 6));
    stepY = Math.max(1, Math.round((y1 - y0) / 6));
    for (y = y0; y <= y1; y += stepY) {
      for (x = x0; x <= x1; x += stepX) {
        i = (y * iw + x) * 4;
        if (data[i + 3] > 18) return 1;
      }
    }
    i = (y1 * iw + x1) * 4;
    return data[i + 3] > 18 ? 1 : 0;
  }

  function meshImageData(img, live) {
    if (!img || !img.getContext) return null;
    if (!live && img._meshData && img._meshDataW === img.width && img._meshDataH === img.height) return img._meshData;
    img._meshData = img.getContext("2d").getImageData(0, 0, img.width, img.height).data;
    img._meshDataW = img.width;
    img._meshDataH = img.height;
    return img._meshData;
  }

  function pixThickness(data, iw, ih, x, y) {
    var n = 0;
    var xx, i;
    x = Math.max(0, Math.min(iw - 1, Math.round(x)));
    y = Math.max(0, Math.min(ih - 1, Math.round(y)));
    for (xx = Math.max(0, x - 7); xx <= Math.min(iw - 1, x + 7); xx++) {
      i = (y * iw + xx) * 4;
      if (data[i + 3] > 24) n += 1;
    }
    return n;
  }

  function weaponBoneIndex(rig, box, u) {
    var left = box && box.weaponSide ? box.weaponSide < 0 : u < 0.5;
    if (left) {
      if (rig.index.handL != null) return rig.index.handL;
      if (rig.index.forearmL != null) return rig.index.forearmL;
      if (rig.index.armL != null) return rig.index.armL;
    } else {
      if (rig.index.handR != null) return rig.index.handR;
      if (rig.index.forearmR != null) return rig.index.forearmR;
      if (rig.index.armR != null) return rig.index.armR;
    }
    return 0;
  }

  function isWeaponVert(data, img, box, u, v) {
    var tipU, handU, side, coreL, coreR, dx, dy, x, y, thick;
    if (!data || !box) return 0;
    side = box.weaponSide || 1;
    tipU = side < 0 ? box.weaponTipL : box.weaponTipR;
    handU = side < 0 ? box.handLX : box.handRX;
    coreL = box.coreX0 != null ? box.coreX0 : 0.3;
    coreR = box.coreX1 != null ? box.coreX1 : 0.7;
    x = box.x0 + u * box.w;
    y = box.y0 + v * box.h;
    for (dy = -2; dy <= 2; dy++) {
      for (dx = -3; dx <= 3; dx++) {
        thick = pixThickness(data, img.width, img.height, x + dx, y + dy);
        if (thick > 8 || thick < 1) continue;
        if (tipU != null && Math.abs(u - tipU) <= 0.1 && v > 0.04 && v < 0.995) return 1;
        if (side < 0 && u <= (handU || 0.32) + 0.03 && u < coreL - 0.005 && v > 0.08 && v < 0.88) return 1;
        if (side > 0 && u >= (handU || 0.68) - 0.03 && u > coreR + 0.005 && v > 0.08 && v < 0.88) return 1;
      }
    }
    return 0;
  }

  function buildMesh(img, box, body, cols, rows, live) {
    var key = meshKeyId(img) + ":" + body + ":" + cols + "x" + rows + ":" + box.x0 + ":" + box.y0 + ":" + box.w + ":" + box.h;
    var rig, pts, r, c, u, v, mesh, data, solid, weapon;
    if (!live && meshCache[key]) return meshCache[key];
    rig = buildRig(body, box);
    pts = [];
    solid = [];
    data = meshImageData(img, live);
    for (r = 0; r <= rows; r++) {
      pts[r] = [];
      for (c = 0; c <= cols; c++) {
        u = c / cols;
        v = r / rows;
        weapon = isWeaponVert(data, img, box, u, v);
        pts[r][c] = {
          u: u,
          v: v,
          sx: box.x0 + u * box.w,
          sy: box.y0 + v * box.h,
          weapon: weapon,
          weights: weapon ? [{ i: weaponBoneIndex(rig, box, u), w: 1 }] : skinWeights(rig, u, v)
        };
      }
    }
    for (r = 0; r < rows; r++) {
      solid[r] = [];
      for (c = 0; c < cols; c++) {
        solid[r][c] = !data || cellSolid(data, img.width, img.height, pts[r][c].sx, pts[r][c].sy, pts[r][c + 1].sx, pts[r + 1][c].sy);
        if (!solid[r][c] && r >= rows * 0.7) {
          solid[r][c] = cellSolid(data, img.width, img.height, pts[r][c].sx - 1, pts[r][c].sy - 1, pts[r][c + 1].sx + 1, pts[r + 1][c].sy + 1);
        }
      }
    }
    mesh = { rig: rig, pts: pts, cols: cols, rows: rows, box: box, solid: solid };
    if (!live) meshCache[key] = mesh;
    return mesh;
  }

  function warmMeshes() {
    var key, img, box, body, battle, large;
    battle = meshGrid(126);
    large = meshGrid(292);
    for (key in bodyBox) {
      img = keyed[key];
      box = bodyBox[key];
      if (!img || !box) continue;
      body = meshBody(key);
      buildMesh(img, box, body, battle.cols, battle.rows, false);
      buildMesh(img, box, body, 14, 22, false);
      buildMesh(img, box, body, large.cols, large.rows, false);
    }
  }

  function figureMotion(unit, id, t, battle, body, box) {
    var seed, profile, breath, shift, nod, look, armL, armR, leg, head, pant, flap, wave;
    var face, wind, strike, recover, hurt, acting, dash, still;
    still = reduced() || (unit && (unit.down || unit.dead));
    seed = hashSeed((unit && (unit.id || unit.name)) || id) + ((unit && unit.row) || 0) * 0.4;
    profile = idleProfile(unit, id);
    face = unit && unit.team === "enemy" ? -1 : 1;
    acting = battle && unit && battle.actor === unit.id;
    wind = unit && unit.ready > 0 ? Math.min(1, unit.ready / 0.56) : 0;
    strike = 0;
    recover = 0;
    hurt = unit && unit.hurt > 0 ? Math.min(1, unit.hurt / 0.4) : 0;
    if (acting && battle.phase === "strike") {
      dash = unit.travelDur ? Math.min(1, (unit.travel || 0) / unit.travelDur) : 1;
      strike = 0.55 + 0.45 * dash;
      if (battle.impact && battle.impact.landed) strike = 1;
    } else if (acting && battle.phase === "recover") {
      recover = 1;
    }
    if (still) {
      return {
        body: body, still: 1, face: face, amp: 1, weaponSide: box.weaponSide || 1,
        breath: 0, shift: 0, nod: 0, look: 0, armL: 0, armR: 0, leg: 0, head: 0,
        pant: 0, flap: 0, wave: 0, wind: 0, strike: 0, recover: 0, hurt: 0
      };
    }
    breath = idleBreath(t, profile.rate, seed);
    shift = Math.sin(t * 0.42 + seed);
    nod = Math.sin(t * profile.rate * 0.72 + seed * 1.3);
    look = Math.sin(t * 0.55 + seed * 1.7);
    armL = Math.sin(t * 1.08 + seed);
    armR = Math.sin(t * 1.08 + seed + 1.15);
    leg = Math.sin(t * 0.42 + seed + 0.4);
    head = holdPulse(t, 5.6 + (seed % 1.4), seed, 0.16);
    pant = profile.pant ? Math.sin(t * profile.rate * 2.05 + seed) : 0;
    flap = holdPulse(t, 3.8, seed, 0.28);
    wave = Math.sin(t * 1.35 + seed);
    return {
      body: body,
      still: 0,
      face: face,
      amp: (unit && unit.boss) || id === "kael" || id === "roak" ? 0.82 : 1,
      weaponSide: box.weaponSide || 1,
      breath: breath,
      shift: shift,
      nod: nod,
      look: look,
      armL: armL,
      armR: armR,
      leg: leg,
      head: head,
      pant: pant,
      flap: flap,
      wave: wave,
      wind: wind,
      strike: strike,
      recover: recover,
      hurt: hurt
    };
  }

  function localPose(rig, motion) {
    var pose = [];
    var i, id, amp, face, weaponR, quietL, quietR, wind, strike, recover, hurt;
    var armL, armR;
    for (i = 0; i < rig.bones.length; i++) pose[i] = { rot: 0, dx: 0, dy: 0 };
    if (!motion || motion.still) return pose;
    amp = motion.amp;
    face = motion.face;
    weaponR = motion.weaponSide >= 0;
    quietL = weaponR ? 1 : 0.42;
    quietR = weaponR ? 0.42 : 1;
    wind = motion.wind;
    strike = motion.strike;
    recover = motion.recover;
    hurt = motion.hurt;
    armL = motion.armL * quietL;
    armR = motion.armR * quietR;
    function set(name, rot, dx, dy) {
      var idx = rig.index[name];
      if (idx == null) return;
      pose[idx].rot += rot || 0;
      pose[idx].dx += dx || 0;
      pose[idx].dy += dy || 0;
    }
    if (rig.body === "serpent") {
      for (i = 0; i < rig.bones.length; i++) {
        pose[i].dy += motion.wave * 0.018 * Math.sin(i * 0.85 + motion.wave) * amp;
        pose[i].dx += motion.wave * 0.008 * Math.cos(i * 0.7) * amp;
        pose[i].rot += motion.wave * 0.034 * Math.sin(i * 0.9);
      }
      set("spine0", motion.nod * 0.07 * amp, motion.look * 0.018 * face * amp, motion.nod * 0.018 * amp);
      set("spine8", motion.wave * 0.08, motion.wave * 0.022, motion.flap * 0.016);
      set("spine0", -hurt * 0.1 * face, -hurt * 0.03 * face, hurt * 0.02);
      set("spine2", strike * 0.06 * face, strike * 0.03 * face, 0);
      set("spine1", -wind * 0.05 * face, -wind * 0.02 * face, 0);
      return pose;
    }
    if (rig.body === "beast") {
      set("chest", 0, motion.shift * 0.01 * amp, -motion.breath * 0.02 * amp);
      set("neck", motion.nod * 0.06 * amp, motion.look * 0.012 * amp, motion.pant * 0.01);
      set("head", (motion.nod * 0.1 + motion.pant * 0.036) * amp, motion.look * 0.024 * amp, motion.nod * 0.022 * amp);
      set("tail", motion.wave * 0.18 * amp, motion.wave * 0.034 * amp, motion.wave * 0.014);
      set("frontL", motion.leg * 0.06 * amp, 0, Math.abs(motion.leg) * 0.007);
      set("frontR", -motion.leg * 0.048 * amp, 0, 0);
      set("hindL", -motion.leg * 0.048 * amp, 0, 0);
      set("hindR", motion.leg * 0.042 * amp, 0, 0);
      set("chest", -wind * 0.06 * face, -wind * 0.02 * face, wind * 0.01);
      set("head", -wind * 0.05 * face, -wind * 0.015 * face, 0);
      set("chest", strike * 0.08 * face, strike * 0.03 * face, 0);
      set("head", strike * 0.1 * face, strike * 0.025 * face, strike * 0.01);
      set("head", -hurt * 0.12 * face, -hurt * 0.03 * face, hurt * 0.015);
      set("chest", -hurt * 0.08 * face, -hurt * 0.02 * face, hurt * 0.02);
      set("frontL", hurt * 0.08, 0, hurt * 0.01);
      set("hindR", hurt * 0.06, 0, hurt * 0.008);
      set("chest", recover * 0.02 * face, recover * 0.008 * face, 0);
      return pose;
    }
    if (rig.body === "dragon") {
      set("chest", 0, 0, -motion.breath * 0.014 * amp);
      set("neck", motion.nod * 0.05 * amp, motion.look * 0.01, 0);
      set("head", motion.nod * 0.08 * amp, motion.look * 0.02 * amp, motion.nod * 0.016 * amp);
      set("wingL", -motion.flap * 0.14 * amp, 0, -motion.flap * 0.03 * amp);
      set("wingR", -motion.flap * 0.12 * amp, 0, -motion.flap * 0.026 * amp);
      set("tail", motion.wave * 0.12 * amp, motion.wave * 0.028 * amp, motion.wave * 0.01);
      set("legL", motion.leg * 0.03, 0, 0);
      set("legR", -motion.leg * 0.025, 0, 0);
      set("chest", -wind * 0.05 * face, -wind * 0.018 * face, 0);
      set("head", strike * 0.1 * face, strike * 0.03 * face, 0);
      set("wingL", strike * 0.08, 0, -strike * 0.02);
      set("head", -hurt * 0.12 * face, -hurt * 0.028 * face, hurt * 0.012);
      set("chest", -hurt * 0.07 * face, -hurt * 0.018 * face, hurt * 0.016);
      return pose;
    }
    if (rig.body === "many") {
      set("chest", 0, motion.shift * 0.006, -motion.breath * 0.014 * amp);
      set("head", motion.nod * 0.05 * amp, motion.look * 0.016 * amp, motion.nod * 0.012);
      set("armUL", armL * 0.1, armL * 0.016, armL * 0.01);
      set("armML", motion.armL * 0.08, motion.armL * 0.014, 0);
      set("armLL", motion.wave * 0.07, motion.wave * 0.012, 0);
      set("armUR", armR * 0.1, armR * 0.016, armR * 0.01);
      set("armMR", motion.armR * 0.08, motion.armR * 0.014, 0);
      set("armLR", -motion.wave * 0.07, -motion.wave * 0.012, 0);
      set("hem", motion.wave * 0.04, motion.shift * 0.01, 0);
      set("chest", -wind * 0.05 * face, -wind * 0.016 * face, 0);
      set("armUR", -wind * 0.12 * face, -wind * 0.02 * face, 0);
      set("chest", strike * 0.06 * face, strike * 0.022 * face, 0);
      set("armUR", strike * 0.14 * face, strike * 0.03 * face, 0);
      set("head", -hurt * 0.1 * face, -hurt * 0.02 * face, hurt * 0.012);
      set("chest", -hurt * 0.07 * face, -hurt * 0.018 * face, hurt * 0.016);
      return pose;
    }
    set("hips", 0, motion.shift * 0.014 * amp, 0);
    set("chest", motion.shift * 0.024 * amp, motion.shift * 0.007 * amp, -motion.breath * 0.02 * amp);
    set("neck", motion.nod * 0.036 * amp, motion.look * 0.008 * amp, motion.breath * 0.005);
    set("head", (motion.look * 0.068 + motion.nod * 0.038) * amp, motion.look * 0.022 * amp, (motion.nod * 0.018 + motion.head * 0.01) * amp);
    if (rig.body === "golem") {
      set("head", motion.look * 0.03, motion.look * 0.01, motion.nod * 0.008);
      set("armL", armL * 0.05, armL * 0.012, armL * 0.01);
      set("armR", armR * 0.05, armR * 0.012, armR * 0.01);
      set("legL", motion.leg * 0.015, 0, 0);
      set("legR", -motion.leg * 0.012, 0, 0);
    } else if (rig.body === "plant") {
      set("chest", motion.wave * 0.05 * amp, motion.wave * 0.012 * amp, -motion.breath * 0.01);
      set("armL", armL * 0.09, armL * 0.016, armL * 0.01);
      set("armR", armR * 0.09, armR * 0.016, armR * 0.01);
    } else {
      set("upperArmL", armL * 0.125 * amp, armL * 0.014 * amp, armL * 0.012 * amp);
      set("forearmL", armL * 0.1 * amp, armL * 0.012 * amp, armL * 0.014 * amp);
      set("handL", armL * 0.024 * amp, 0, 0);
      set("upperArmR", armR * 0.125 * amp, armR * 0.014 * amp, armR * 0.012 * amp);
      set("forearmR", armR * 0.1 * amp, armR * 0.012 * amp, armR * 0.014 * amp);
      set("handR", armR * 0.024 * amp, 0, 0);
      set("thighL", motion.leg * 0.044 * amp, 0, 0);
      set("shinL", -motion.leg * 0.036 * amp, 0, Math.abs(motion.leg) * 0.007);
      set("thighR", -motion.leg * 0.038 * amp, 0, 0);
      set("shinR", motion.leg * 0.032 * amp, 0, Math.abs(motion.leg) * 0.006);
      set("hem", motion.shift * 0.034 * amp, motion.shift * 0.012 * amp, 0);
    }
    set("hips", 0, -wind * 0.018 * face, wind * 0.006);
    set("chest", -wind * 0.07 * face, -wind * 0.012 * face, wind * 0.008);
    if (weaponR) {
      set("upperArmR", -wind * 0.16 * face, -wind * 0.02 * face, -wind * 0.01);
      set("forearmR", -wind * 0.12 * face, -wind * 0.016 * face, 0);
      set("upperArmR", strike * 0.2 * face, strike * 0.03 * face, strike * 0.012);
      set("forearmR", strike * 0.16 * face, strike * 0.024 * face, 0);
    } else {
      set("upperArmL", -wind * 0.16 * face, -wind * 0.02 * face, -wind * 0.01);
      set("forearmL", -wind * 0.12 * face, -wind * 0.016 * face, 0);
      set("upperArmL", strike * 0.2 * face, strike * 0.03 * face, strike * 0.012);
      set("forearmL", strike * 0.16 * face, strike * 0.024 * face, 0);
    }
    set("chest", strike * 0.08 * face, strike * 0.02 * face, 0);
    set("head", -hurt * 0.12 * face, -hurt * 0.022 * face, hurt * 0.012);
    set("chest", -hurt * 0.09 * face, -hurt * 0.018 * face, hurt * 0.016);
    set("thighL", hurt * 0.08, 0, hurt * 0.01);
    set("thighR", hurt * 0.07, 0, hurt * 0.01);
    set("shinL", -hurt * 0.1, 0, hurt * 0.008);
    set("shinR", -hurt * 0.09, 0, hurt * 0.008);
    set("chest", recover * 0.025 * face, recover * 0.008 * face, 0);
    return pose;
  }

  function worldBones(rig, local) {
    var world = [];
    var i, bone, parent, restDx, restDy, rot, c, s, lp;
    for (i = 0; i < rig.bones.length; i++) {
      bone = rig.bones[i];
      lp = local[i];
      if (bone.parent < 0) {
        world[i] = { x: bone.x + lp.dx, y: bone.y + lp.dy, rot: lp.rot };
      } else {
        parent = world[bone.parent];
        restDx = bone.x - rig.bones[bone.parent].x;
        restDy = bone.y - rig.bones[bone.parent].y;
        rot = parent.rot;
        c = Math.cos(rot);
        s = Math.sin(rot);
        world[i] = {
          x: parent.x + restDx * c - restDy * s + lp.dx,
          y: parent.y + restDx * s + restDy * c + lp.dy,
          rot: parent.rot + lp.rot
        };
      }
    }
    return world;
  }

  function skinPoint(rig, world, pt) {
    var i, inf, bone, rest, posed, lx, ly, c, s, x, y, lock;
    x = 0;
    y = 0;
    for (i = 0; i < pt.weights.length; i++) {
      inf = pt.weights[i];
      bone = world[inf.i];
      rest = rig.bones[inf.i];
      lx = pt.u - rest.x;
      ly = pt.v - rest.y;
      c = Math.cos(bone.rot);
      s = Math.sin(bone.rot);
      x += inf.w * (bone.x + lx * c - ly * s);
      y += inf.w * (bone.y + lx * s + ly * c);
    }
    lock = 0;
    if (rig.body === "serpent" || rig.body === "dragon") lock = pt.v > 0.94 ? smooth01((pt.v - 0.94) / 0.06) * 0.35 : 0;
    else if (pt.v > 0.9) lock = smooth01((pt.v - 0.9) / 0.1);
    if (rig.body === "plant" || rig.body === "golem") lock = Math.max(lock, pt.v > 0.86 ? smooth01((pt.v - 0.86) / 0.14) : 0);
    if (lock > 0) {
      x = x * (1 - lock) + pt.u * lock;
      y = y * (1 - lock) + pt.v * lock;
    }
    return { u: x, v: y };
  }

  function drawTexTri(ctx, img, a, b, c) {
    var denom, m11, m12, m21, m22, dx, dy, minx, miny, maxx, maxy, sw, sh;
    denom = a.sx * (b.sy - c.sy) + b.sx * (c.sy - a.sy) + c.sx * (a.sy - b.sy);
    if (Math.abs(denom) < 0.0001) return;
    m11 = (a.dx * (b.sy - c.sy) + b.dx * (c.sy - a.sy) + c.dx * (a.sy - b.sy)) / denom;
    m21 = (a.dx * (c.sx - b.sx) + b.dx * (a.sx - c.sx) + c.dx * (b.sx - a.sx)) / denom;
    dx = (a.dx * (b.sx * c.sy - c.sx * b.sy) + b.dx * (c.sx * a.sy - a.sx * c.sy) + c.dx * (a.sx * b.sy - b.sx * a.sy)) / denom;
    m12 = (a.dy * (b.sy - c.sy) + b.dy * (c.sy - a.sy) + c.dy * (a.sy - b.sy)) / denom;
    m22 = (a.dy * (c.sx - b.sx) + b.dy * (a.sx - c.sx) + c.dy * (b.sx - a.sx)) / denom;
    dy = (a.dy * (b.sx * c.sy - c.sx * b.sy) + b.dy * (c.sx * a.sy - a.sx * c.sy) + c.dy * (a.sx * b.sy - b.sx * a.sy)) / denom;
    minx = Math.max(0, Math.floor(Math.min(a.sx, b.sx, c.sx)));
    miny = Math.max(0, Math.floor(Math.min(a.sy, b.sy, c.sy)));
    maxx = Math.min(img.width, Math.ceil(Math.max(a.sx, b.sx, c.sx)));
    maxy = Math.min(img.height, Math.ceil(Math.max(a.sy, b.sy, c.sy)));
    sw = Math.max(1, maxx - minx);
    sh = Math.max(1, maxy - miny);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(a.dx, a.dy);
    ctx.lineTo(b.dx, b.dy);
    ctx.lineTo(c.dx, c.dy);
    ctx.closePath();
    ctx.clip();
    ctx.transform(m11, m12, m21, m22, dx, dy);
    ctx.drawImage(img, minx, miny, sw, sh, minx, miny, sw, sh);
    ctx.restore();
  }

  function expandTri(a, b, c, pad) {
    var cx = (a.dx + b.dx + c.dx) / 3;
    var cy = (a.dy + b.dy + c.dy) / 3;
    function push(p) {
      var vx = p.dx - cx;
      var vy = p.dy - cy;
      var len = Math.sqrt(vx * vx + vy * vy) || 1;
      return { sx: p.sx, sy: p.sy, dx: p.dx + vx / len * pad, dy: p.dy + vy / len * pad };
    }
    return [push(a), push(b), push(c)];
  }

  function drawSkinnedMesh(ctx, img, x, y, w, h, mesh, motion) {
    var local, world, pts, r, c, p, sk, tri, box, smooth;
    if (!mesh) {
      ctx.drawImage(img, x, y, w, h);
      return;
    }
    box = mesh.box;
    local = localPose(mesh.rig, motion);
    world = worldBones(mesh.rig, local);
    pts = [];
    for (r = 0; r <= mesh.rows; r++) {
      pts[r] = [];
      for (c = 0; c <= mesh.cols; c++) {
        p = mesh.pts[r][c];
        sk = skinPoint(mesh.rig, world, p);
        pts[r][c] = {
          sx: p.sx,
          sy: p.sy,
          u: sk.u,
          v: sk.v,
          dx: x + ((box.x0 + sk.u * box.w) / img.width) * w,
          dy: y + ((box.y0 + sk.v * box.h) / img.height) * h,
          weapon: p.weapon
        };
      }
    }
    if (mesh.rig.body === "human" || mesh.rig.body === "many") {
      smooth = [];
      for (r = Math.floor(mesh.rows * 0.74); r <= mesh.rows; r++) {
        smooth[r] = [];
        for (c = 0; c <= mesh.cols; c++) {
          if (pts[r][c].weapon || c === 0 || c === mesh.cols) {
            smooth[r][c] = { u: pts[r][c].u, v: pts[r][c].v };
          } else {
            smooth[r][c] = {
              u: pts[r][c].u * 0.42 + (pts[r][c - 1].weapon ? pts[r][c].u : pts[r][c - 1].u) * 0.29 + (pts[r][c + 1].weapon ? pts[r][c].u : pts[r][c + 1].u) * 0.29,
              v: pts[r][c].v * 0.5 + pts[r - 1][c].v * 0.25 + pts[Math.min(mesh.rows, r + 1)][c].v * 0.25
            };
          }
        }
      }
      for (r = Math.floor(mesh.rows * 0.74); r <= mesh.rows; r++) {
        for (c = 0; c <= mesh.cols; c++) {
          pts[r][c].u = smooth[r][c].u;
          pts[r][c].v = smooth[r][c].v;
          pts[r][c].dx = x + ((box.x0 + pts[r][c].u * box.w) / img.width) * w;
          pts[r][c].dy = y + ((box.y0 + pts[r][c].v * box.h) / img.height) * h;
        }
      }
    }
    for (r = 0; r < mesh.rows; r++) {
      for (c = 0; c < mesh.cols; c++) {
        if (mesh.solid && !mesh.solid[r][c]) continue;
        tri = expandTri(pts[r][c], pts[r][c + 1], pts[r + 1][c], r > mesh.rows * 0.78 ? 0.55 : 0.7);
        drawTexTri(ctx, img, tri[0], tri[1], tri[2]);
        tri = expandTri(pts[r][c + 1], pts[r + 1][c + 1], pts[r + 1][c], r > mesh.rows * 0.78 ? 0.55 : 0.7);
        drawTexTri(ctx, img, tri[0], tri[1], tri[2]);
      }
    }
  }

  function fadeBand(v, a, b) {
    var m;
    if (v <= a || v >= b) return 0;
    m = (a + b) * 0.5;
    if (v < m) return smooth01((v - a) / Math.max(0.001, m - a));
    return smooth01((b - v) / Math.max(0.001, b - m));
  }

  function fadeAbove(v, edge, fade) {
    if (v <= edge - fade) return 1;
    if (v >= edge + fade) return 0;
    return 1 - smooth01((v - (edge - fade)) / Math.max(0.001, fade * 2));
  }

  function fadeBelow(v, edge, fade) {
    return 1 - fadeAbove(v, edge, fade);
  }

  function warpIdle(u, v, bones) {
    var amp, breath, headW, neckW, armBand, leftW, rightW, hipW, kneeW, footLock;
    var chestW, bodyW, tailW, wingW, du, dv, cx;
    if (!bones) return { u: u, v: v };
    amp = bones.amp;
    breath = bones.breath;
    du = 0;
    dv = 0;
    cx = u - 0.5;
    footLock = fadeBelow(v, 0.93, 0.06);
    if (bones.body === "serpent") {
      headW = fadeAbove(u, 0.28, 0.1);
      tailW = fadeBelow(u, 0.72, 0.12);
      bodyW = 1 - headW * 0.35;
      du += bones.wave * 0.018 * bodyW * Math.sin(v * 8 + u * 6);
      dv += bones.wave * 0.03 * bodyW * Math.sin(u * 7.2);
      du += bones.look * 0.02 * headW * amp;
      dv += bones.nod * 0.028 * headW * amp;
      dv += bones.breath * 0.016 * bodyW;
      du += bones.wave * 0.04 * tailW;
      dv += bones.flap * 0.02 * tailW;
      return { u: u + du, v: v + dv };
    }
    if (bones.body === "dragon") {
      headW = fadeAbove(u, 0.3, 0.1);
      tailW = fadeBelow(u, 0.74, 0.1);
      wingW = fadeBand(v, 0.08, 0.48) * fadeBand(u, 0.38, 0.78);
      dv += bones.breath * 0.018;
      dv += bones.nod * 0.03 * headW * amp;
      du += bones.look * 0.018 * headW * amp;
      dv -= bones.flap * 0.045 * wingW * amp;
      du += bones.wave * 0.035 * tailW;
      dv += bones.wave * 0.02 * tailW;
      dv += bones.leg * 0.012 * fadeBelow(v, 0.62, 0.08) * (1 - footLock);
      return { u: u + du, v: v + dv * (1 - footLock * 0.85) };
    }
    if (bones.body === "beast") {
      headW = fadeAbove(u, 0.34, 0.1) * fadeAbove(v, 0.55, 0.12);
      tailW = fadeBelow(u, 0.78, 0.1);
      dv += bones.breath * 0.02 * fadeBand(v, 0.28, 0.7);
      dv += (bones.nod * 0.03 + bones.pant * 0.012) * headW * amp;
      du += bones.look * 0.02 * headW * amp;
      du += bones.wave * 0.04 * tailW;
      dv += bones.wave * 0.018 * tailW;
      dv += bones.leg * 0.016 * fadeBelow(v, 0.58, 0.08) * (u < 0.5 ? 1 : -0.6) * (1 - footLock);
      du += bones.shift * 0.012 * fadeBelow(v, 0.7, 0.1) * (1 - footLock);
      return { u: u + du, v: v + dv };
    }
    if (bones.body === "blob") {
      du += cx * bones.breath * 0.04;
      dv += bones.breath * 0.03 * (1 - footLock);
      du += bones.wave * 0.02 * Math.sin(v * 9);
      return { u: u + du, v: v + dv };
    }
    headW = fadeAbove(v, 0.24, 0.07);
    neckW = fadeBand(v, 0.18, 0.32);
    armBand = fadeBand(v, 0.26, 0.62);
    leftW = fadeAbove(u, 0.34, 0.08) * armBand;
    rightW = fadeBelow(u, 0.66, 0.08) * armBand;
    hipW = fadeBelow(v, 0.5, 0.08) * (1 - footLock);
    kneeW = fadeBand(v, 0.58, 0.9);
    chestW = fadeBand(v, 0.26, 0.52);
    bodyW = fadeBelow(v, 0.22, 0.08);
    if (bones.body === "golem") {
      dv += breath * 0.012 * chestW;
      du += cx * breath * 0.01 * chestW;
      du += bones.armL * 0.028 * leftW * amp;
      dv += bones.armL * 0.02 * leftW * amp;
      du += bones.armR * 0.028 * rightW * amp;
      dv += bones.armR * 0.02 * rightW * amp;
      du += bones.look * 0.012 * headW;
      dv += bones.nod * 0.01 * headW;
      du += bones.shift * 0.01 * hipW;
      return { u: u + du, v: v + dv };
    }
    if (bones.body === "plant") {
      du += bones.wave * 0.02 * bodyW * Math.sin(v * 6.5);
      dv += breath * 0.012 * chestW;
      du += bones.armL * 0.03 * leftW;
      du += bones.armR * 0.03 * rightW;
      du += bones.look * 0.016 * headW;
      dv += bones.nod * 0.014 * headW;
      du += bones.shift * 0.01 * hipW;
      return { u: u + du, v: v + dv };
    }
    dv -= breath * 0.018 * chestW * amp;
    du += cx * breath * 0.012 * chestW;
    dv += bones.nod * 0.02 * headW * amp;
    du += bones.look * 0.022 * headW * amp;
    dv += bones.head * 0.012 * headW;
    du += (u - 0.5) * bones.look * 0.02 * headW;
    dv += neckW * breath * 0.006;
    du += bones.armL * 0.034 * leftW * amp;
    dv += bones.armL * 0.026 * leftW * amp;
    du += bones.armR * 0.034 * rightW * amp;
    dv += bones.armR * 0.026 * rightW * amp;
    du += bones.shift * 0.02 * hipW * amp;
    du += bones.leg * 0.016 * kneeW * (u < 0.5 ? 1 : -1) * (1 - footLock) * amp;
    dv += Math.abs(bones.leg) * 0.01 * kneeW * (1 - footLock);
    return { u: u + du, v: v + dv };
  }

  function spriteBox(img) {
    var ctx, data, x, y, i, minX, minY, maxX, maxY;
    if (img._idleBox) return img._idleBox;
    if (!img.getContext && !(img.width && img.height)) {
      img._idleBox = { x: 0, y: 0, w: 1, h: 1 };
      return img._idleBox;
    }
    if (!img.getContext) {
      img._idleBox = { x: 0.08, y: 0.04, w: 0.84, h: 0.92 };
      return img._idleBox;
    }
    ctx = img.getContext("2d");
    data = ctx.getImageData(0, 0, img.width, img.height).data;
    minX = img.width;
    minY = img.height;
    maxX = 0;
    maxY = 0;
    for (y = 0; y < img.height; y += 2) {
      for (x = 0; x < img.width; x += 2) {
        i = (y * img.width + x) * 4;
        if (data[i + 3] > 24) {
          if (x < minX) minX = x;
          if (y < minY) minY = y;
          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX <= minX || maxY <= minY) img._idleBox = { x: 0, y: 0, w: 1, h: 1 };
    else {
      img._idleBox = {
        x: minX / img.width,
        y: minY / img.height,
        w: (maxX - minX) / img.width,
        h: (maxY - minY) / img.height
      };
    }
    return img._idleBox;
  }

  function drawIdlePart(ctx, img, x, y, w, h, clip, pivot, rot, ox, oy) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(clip.x, clip.y, clip.w, clip.h);
    ctx.clip();
    ctx.translate(pivot.x + (ox || 0), pivot.y + (oy || 0));
    if (rot) ctx.rotate(rot);
    ctx.translate(-pivot.x, -pivot.y);
    ctx.drawImage(img, x, y, w, h);
    ctx.restore();
  }

  function drawIdleMesh(ctx, img, x, y, w, h, bones) {
    var box, bx, by, bw, bh, amp, breath;
    var headClip, torsoClip, legClip, armLClip, armRClip, bodyClip, tailClip, wingClip;
    var neck, hip, foot, shoulderL, shoulderR, headP, tailP, wingP;
    if (!bones) {
      ctx.drawImage(img, x, y, w, h);
      return;
    }
    box = spriteBox(img);
    bx = x + box.x * w;
    by = y + box.y * h;
    bw = box.w * w;
    bh = box.h * h;
    amp = bones.amp;
    breath = bones.breath;
    if (bones.body === "serpent") {
      headClip = { x: bx - 4, y: by - 4, w: bw * 0.34, h: bh + 8 };
      bodyClip = { x: bx + bw * 0.26, y: by - 4, w: bw * 0.5, h: bh + 8 };
      tailClip = { x: bx + bw * 0.68, y: by - 4, w: bw * 0.36, h: bh + 8 };
      headP = { x: bx + bw * 0.28, y: by + bh * 0.42 };
      tailP = { x: bx + bw * 0.7, y: by + bh * 0.55 };
      drawIdlePart(ctx, img, x, y, w, h, bodyClip, { x: bx + bw * 0.5, y: by + bh * 0.5 }, bones.wave * 0.03, 0, breath * 2.2);
      drawIdlePart(ctx, img, x, y, w, h, tailClip, tailP, bones.wave * 0.08 * amp, bones.wave * 3, bones.flap * 2);
      drawIdlePart(ctx, img, x, y, w, h, headClip, headP, bones.nod * 0.07 * amp, bones.look * 2.4, bones.nod * 2.2);
      return;
    }
    if (bones.body === "dragon") {
      headClip = { x: bx - 4, y: by - 4, w: bw * 0.36, h: bh * 0.62 };
      wingClip = { x: bx + bw * 0.34, y: by - 4, w: bw * 0.42, h: bh * 0.52 };
      bodyClip = { x: bx + bw * 0.22, y: by + bh * 0.28, w: bw * 0.56, h: bh * 0.74 };
      tailClip = { x: bx + bw * 0.68, y: by + bh * 0.28, w: bw * 0.36, h: bh * 0.7 };
      headP = { x: bx + bw * 0.3, y: by + bh * 0.38 };
      wingP = { x: bx + bw * 0.48, y: by + bh * 0.4 };
      tailP = { x: bx + bw * 0.7, y: by + bh * 0.55 };
      drawIdlePart(ctx, img, x, y, w, h, bodyClip, { x: bx + bw * 0.48, y: by + bh * 0.78 }, 0, bones.shift * 1.4, breath * 1.6);
      drawIdlePart(ctx, img, x, y, w, h, wingClip, wingP, -bones.flap * 0.1 * amp, 0, -bones.flap * 3);
      drawIdlePart(ctx, img, x, y, w, h, tailClip, tailP, bones.wave * 0.07 * amp, bones.wave * 2.4, 0);
      drawIdlePart(ctx, img, x, y, w, h, headClip, headP, bones.nod * 0.06 * amp, bones.look * 2.2, bones.nod * 2);
      return;
    }
    if (bones.body === "beast") {
      headClip = { x: bx - 4, y: by - 4, w: bw * 0.4, h: bh * 0.62 };
      bodyClip = { x: bx + bw * 0.22, y: by + bh * 0.18, w: bw * 0.62, h: bh * 0.58 };
      legClip = { x: bx - 4, y: by + bh * 0.52, w: bw + 8, h: bh * 0.52 };
      tailClip = { x: bx + bw * 0.7, y: by + bh * 0.18, w: bw * 0.34, h: bh * 0.5 };
      headP = { x: bx + bw * 0.3, y: by + bh * 0.4 };
      tailP = { x: bx + bw * 0.74, y: by + bh * 0.4 };
      drawIdlePart(ctx, img, x, y, w, h, legClip, { x: bx + bw * 0.5, y: by + bh }, bones.leg * 0.025 * amp, bones.shift * 1.2, 0);
      drawIdlePart(ctx, img, x, y, w, h, bodyClip, { x: bx + bw * 0.5, y: by + bh * 0.55 }, 0, 0, breath * 1.8 + bones.pant * 1.1);
      drawIdlePart(ctx, img, x, y, w, h, tailClip, tailP, bones.wave * 0.1 * amp, bones.wave * 2, 0);
      drawIdlePart(ctx, img, x, y, w, h, headClip, headP, (bones.nod * 0.05 + bones.pant * 0.02) * amp, bones.look * 2.4, bones.nod * 2.4);
      return;
    }
    if (bones.body === "blob") {
      drawIdlePart(ctx, img, x, y, w, h, { x: x - 4, y: y - 4, w: w + 8, h: h + 8 }, { x: x + w * 0.5, y: y + h }, 0, bones.wave * 1.6, breath * 2.4);
      return;
    }
    headClip = { x: bx + bw * 0.3, y: by - 6, w: bw * 0.4, h: bh * 0.3 };
    armLClip = { x: bx - 10, y: by + bh * 0.14, w: bw * 0.42, h: bh * 0.52 };
    armRClip = { x: bx + bw * 0.56, y: by - 6, w: bw * 0.52, h: bh * 0.72 };
    torsoClip = { x: bx + bw * 0.16, y: by + bh * 0.16, w: bw * 0.68, h: bh * 0.44 };
    legClip = { x: bx - 8, y: by + bh * 0.48, w: bw + 16, h: bh * 0.56 };
    neck = { x: bx + bw * 0.5, y: by + bh * 0.24 };
    shoulderL = { x: bx + bw * 0.34, y: by + bh * 0.28 };
    shoulderR = { x: bx + bw * 0.66, y: by + bh * 0.28 };
    hip = { x: bx + bw * 0.5, y: by + bh * 0.54 };
    foot = { x: bx + bw * 0.5, y: by + bh };
    headP = neck;
    drawIdlePart(ctx, img, x, y, w, h, legClip, foot, bones.leg * 0.012 * amp, bones.shift * 1.1 * amp, 0);
    drawIdlePart(ctx, img, x, y, w, h, torsoClip, hip, bones.shift * 0.012 * amp, bones.shift * 0.8, -breath * 1.6 * amp);
    drawIdlePart(ctx, img, x, y, w, h, headClip, headP, (bones.look * 0.03 + bones.nod * 0.012) * amp, bones.look * 1.1, bones.nod * 1.0 + bones.head * 0.6);
    drawIdlePart(ctx, img, x, y, w, h, armLClip, shoulderL, bones.armL * 0.055 * amp, bones.armL * 1.1, bones.armL * 1.3);
    drawIdlePart(ctx, img, x, y, w, h, armRClip, shoulderR, bones.armR * 0.05 * amp, bones.armR * 1.0, bones.armR * 1.2);
  }

  var idleScratch = null;

  function heroComposite(img, w, h, id, load, overlay) {
    var canvas, cctx, cw, ch;
    if (!overlay) return img;
    cw = img.width;
    ch = img.height;
    if (!idleScratch) idleScratch = document.createElement("canvas");
    canvas = idleScratch;
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    cctx = canvas.getContext("2d");
    cctx.setTransform(1, 0, 0, 1, 0, 0);
    cctx.clearRect(0, 0, cw, ch);
    cctx.drawImage(img, 0, 0, cw, ch);
    cctx.save();
    cctx.translate(cw / 2, ch);
    cctx.scale(cw / w, ch / h);
    drawHeroGear(cctx, id, w, h, load);
    cctx.restore();
    return canvas;
  }

  function drawCutout(ctx, id, x, foot, unit, t, height, faceLeft, battle) {
    var load = heroLoadout(unit, id);
    var lookKey = dressedLookKey(id, load);
    var key = lookKey || (load.dressed && unarmedKey(id) ? unarmedKey(id) : cutKey(id, unit && unit.name));
    var img = keyed[key] || images[key];
    var p = pose(unit, t, battle, id);
    var down = unit && (unit.down || unit.dead);
    var h = height || 118;
    var pad = (footPad[key] || 0) * h;
    var w, dx, dy, ghost, gx, ground, plant, figure, box, body, grid, mesh, motion;
    var overlay = load.dressed && !lookKey;
    if (!img) return;
    w = h * (img.width / img.height);
    dx = x + p.x - w / 2;
    plant = foot + (down ? 18 : 0);
    ground = plant + (p.y || 0);
    dy = ground - h + pad;
    figure = heroComposite(img, w, h, id, load, overlay);
    box = overlay ? overlayBox(figure, id, load) : figureBox(figure, key);
    body = meshBody(key);
    grid = meshGrid(h);
    mesh = box ? buildMesh(figure, box, body, grid.cols, grid.rows, overlay) : null;
    motion = figureMotion(unit, id, t, battle, body, box || { weaponSide: 1 });
    ctx.save();
    ctx.fillStyle = "rgba(26,23,20," + (p.y < -1 ? 0.18 : 0.42) + ")";
    ctx.beginPath();
    ctx.ellipse(x, plant + 1, Math.max(18, w * 0.28) * p.scaleX, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (unit && battle && battle.actor === unit.id && battle.phase === "strike" && Math.abs(unit.ox || 0) > 18) {
      for (ghost = 2; ghost >= 1; ghost--) {
        gx = dx - (unit.team === "enemy" ? -1 : 1) * ghost * 16;
        ctx.save();
        ctx.globalAlpha = 0.16 * ghost;
        ctx.translate(gx + w / 2, ground);
        if (faceLeft) ctx.scale(-p.scaleX, p.scaleY);
        else ctx.scale(p.scaleX, p.scaleY);
        ctx.drawImage(figure, -w / 2, -h + pad, w, h);
        ctx.restore();
      }
    }
    ctx.save();
    ctx.globalAlpha = down ? 0.5 : 1;
    if (down) ctx.filter = "grayscale(0.7)";
    else if (unit && unit.flash > 0) ctx.filter = "brightness(1.35)";
    ctx.translate(dx + w / 2, ground);
    ctx.rotate((faceLeft ? -1 : 1) * (p.rot + p.lean) + (down ? (faceLeft ? 0.35 : -0.35) : 0));
    ctx.scale(faceLeft ? -p.scaleX : p.scaleX, p.scaleY);
    drawSkinnedMesh(ctx, figure, -w / 2, -h + pad, w, h, mesh, motion);
    ctx.restore();
  }

  function bar(ctx, x, y, w, frac, down) {
    ctx.fillStyle = "#1A1714";
    ctx.fillRect(x, y, w, 7);
    ctx.fillStyle = down ? C.ash : "#6E8A48";
    ctx.fillRect(x, y, Math.max(0, w * frac), 7);
  }

  function buildingKey(kind) {
    if (!kind) return null;
    return "b" + kind.charAt(0).toUpperCase() + kind.slice(1);
  }

  function isoPath(ctx, plot) {
    ctx.beginPath();
    ctx.moveTo(plot.cx, plot.cy - plot.h / 2);
    ctx.lineTo(plot.cx + plot.w / 2, plot.cy);
    ctx.lineTo(plot.cx, plot.cy + plot.h / 2);
    ctx.lineTo(plot.cx - plot.w / 2, plot.cy);
    ctx.closePath();
  }

  function drawPlotPad(ctx, plot, selected, raising) {
    isoPath(ctx, plot);
    ctx.fillStyle = raising ? "rgba(166,123,60,0.28)" : "rgba(46,42,38,0.18)";
    ctx.fill();
    ctx.strokeStyle = selected ? "rgba(201,168,76,0.95)" : "rgba(205,184,146,0.72)";
    ctx.lineWidth = selected ? 3 : 2;
    ctx.stroke();
    ctx.fillStyle = selected ? C.wheat : C.bone;
    ctx.font = "700 13px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(String(plot.index + 1), plot.cx, plot.cy + 4);
    ctx.textAlign = "left";
  }

  function drawScaffold(ctx, plot, t) {
    var sway = reduced() ? 0 : Math.sin((t || 0) * 1.4) * 1.2;
    ctx.save();
    ctx.strokeStyle = "rgba(141,112,72,0.92)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(plot.cx - 46, plot.cy + 10);
    ctx.lineTo(plot.cx - 46 + sway, plot.cy - 52);
    ctx.moveTo(plot.cx + 46, plot.cy + 10);
    ctx.lineTo(plot.cx + 46 - sway, plot.cy - 52);
    ctx.moveTo(plot.cx - 50, plot.cy - 28);
    ctx.lineTo(plot.cx + 50, plot.cy - 34);
    ctx.moveTo(plot.cx - 48, plot.cy - 8);
    ctx.lineTo(plot.cx + 48, plot.cy - 14);
    ctx.stroke();
    ctx.restore();
  }

  function drawBuilding(ctx, kind, plot, phase) {
    var img = keyed[buildingKey(kind)] || images[buildingKey(kind)];
    var w, h;
    if (!img) return;
    w = plot.w * 0.92;
    h = w * (img.height / img.width);
    ctx.save();
    ctx.globalAlpha = phase === "raising" ? 0.55 : 1;
    ctx.drawImage(img, plot.cx - w / 2, plot.cy + plot.h / 2 - h + 6, w, h);
    ctx.restore();
  }

  function drawHome(ctx, state, t) {
    var i, plot, slot, order, hearthPlot, site, plots, open, scene;
    if (Roak.ensureSites) Roak.ensureSites(state);
    site = Roak.siteDef ? Roak.siteDef(state.selectedSite) : { id: "fernfield", name: "Fernfield", scene: "fernfieldIso" };
    open = Roak.siteOpen ? Roak.siteOpen(state, site.id) : true;
    plots = Roak.sitePlots ? Roak.sitePlots(state, site.id) : state.plots;
    scene = images[site.scene] || images.fernfieldIso;
    cover(ctx, scene, t, true);
    drawHomeScenery(ctx, t, site.id);
    if (!open) {
      ctx.fillStyle = "rgba(26,22,19,0.42)";
      ctx.fillRect(0, 0, Roak.W, Roak.H);
    }
    order = Roak.plots.map(function (entry, index) {
      return { plot: entry, index: index };
    }).sort(function (a, c) { return a.plot.cy - c.plot.cy; });
    for (i = 0; i < order.length; i++) {
      plot = order[i].plot;
      slot = plots[order[i].index] || { kind: null, phase: "empty" };
      plot.index = order[i].index;
      drawPlotPad(ctx, plot, state.selectedPlot === order[i].index && state.screen === "home", slot.phase === "raising");
      if (open && slot.kind && (slot.phase === "built" || slot.phase === "raising")) {
        drawBuilding(ctx, slot.kind, plot, slot.phase);
      }
      if (open && slot.phase === "raising") drawScaffold(ctx, plot, t);
      if (slot.kind === "hearth" && slot.phase === "built") hearthPlot = plot;
      if (slot.kind === "cathedral" && slot.phase === "built") hearthPlot = plot;
    }
    if (hearthPlot) drawSmoke(ctx, hearthPlot.cx + 28, hearthPlot.cy - 58, t);
    ctx.fillStyle = "rgba(26,22,19,0.72)";
    ctx.fillRect(24, 24, 280, 78);
    ctx.fillStyle = C.wheat;
    ctx.font = "13px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText("HOMEFRONT", 38, 46);
    ctx.fillStyle = C.bone;
    ctx.font = "700 22px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText(site.name, 38, 74);
    ctx.font = "14px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText(open ? "Open rebuild" : "Locked", 38, 94);
    if (!state.partyAway && site.id === "fernfield") {
      drawCutout(ctx, "vallen", 292, 508, dressedHero(state, "vallen"), t, 108, false);
      drawCutout(ctx, "runlan", 348, 500, dressedHero(state, "runlan"), t, 120, false);
      drawCutout(ctx, "calypsa", 612, 508, dressedHero(state, "calypsa"), t, 104, false);
      drawCutout(ctx, "van", 678, 512, dressedHero(state, "van"), t, 126, false);
      (state.followers || []).forEach(function (f, n) {
        if (f.alive) drawCutout(ctx, f.pool, 430 + n * 32, 516, { id: f.id, kind: f.pool, team: "hero" }, t, 92, false);
      });
    }
  }

  function roadDestination(regionId, nextId) {
    if (regionId === "greenfields") {
      if (nextId === "kael") return "Past Greenwatch, on the forest road";
      if (nextId === "greenwatch") return "Greenwatch hearth-circle";
      if (nextId === "watch") return "East toward Greenwatch";
      if (nextId === "hartwick") return "Hartwick wells and cottages";
      if (nextId === "fields") return "The wrong furrows past the hedge";
      return "East toward Greenwatch";
    }
    if (regionId === "forest") return "Deeper into the Old Forest";
    if (regionId === "demesne") return "East toward Crownhaven and the moors";
    if (regionId === "spires") return "Toward the Black Spires";
    if (regionId === "pit") return "Down into the Pit";
    return "March east";
  }

  function marchPose(t, seed, down) {
    if (down || reduced()) return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
  }

  function drawRoadScreen(ctx, state, t) {
    var down, regionId, region, scene, next, dest, hero;
    regionId = Roak.currentRegionId ? Roak.currentRegionId(state) : "greenfields";
    region = Roak.regionById ? Roak.regionById(regionId) : null;
    scene = region && images[region.scene] ? images[region.scene] : (images.roadEast || images.road);
    cover(ctx, scene, t, true);
    drawRoadScenery(ctx, t, regionId);
    next = Roak.nextNodeId ? Roak.nextNodeId(state) : null;
    dest = roadDestination(regionId, next);
    ctx.fillStyle = "rgba(42,34,28,0.82)";
    ctx.fillRect(22, 18, 368, 86);
    ctx.strokeStyle = "rgba(201,168,76,0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 18, 368, 86);
    ctx.fillStyle = C.wheat;
    ctx.font = "13px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText("EAST ROAD  ·  " + ((region && region.name) || "The Greenfields").toUpperCase(), 36, 40);
    ctx.fillStyle = C.bone;
    ctx.font = "700 20px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText(dest, 36, 66);
    ctx.font = "14px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText("The company holds the road, facing east.", 36, 88);
    if (regionId === "greenfields") {
      ctx.fillStyle = "rgba(42,34,28,0.70)";
      ctx.fillRect(742, 168, 196, 28);
      ctx.fillStyle = C.wheat;
      ctx.font = "700 13px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText("Greenwatch trees ahead", 754, 187);
    } else if (regionId === "demesne") {
      ctx.fillStyle = "rgba(42,34,28,0.70)";
      ctx.fillRect(628, 78, 168, 28);
      ctx.fillStyle = C.wheat;
      ctx.font = "700 13px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText("Crownhaven smoke", 642, 97);
    } else if (regionId === "spires") {
      ctx.fillStyle = "rgba(42,34,28,0.70)";
      ctx.fillRect(700, 86, 168, 28);
      ctx.fillStyle = C.wheat;
      ctx.font = "700 13px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText("The Black Spires", 716, 105);
    }
    down = state.recoveringUntil > Date.now();
    hero = dressedHero(state, "vallen", down);
    hero.stagePose = marchPose(t, 0.2, down);
    drawCutout(ctx, "vallen", 292, 512, hero, t, 112, false);
    hero = dressedHero(state, "van", down);
    hero.stagePose = marchPose(t, 0.8, down);
    drawCutout(ctx, "van", 352, 518, hero, t, 132, false);
    hero = dressedHero(state, "runlan", down);
    hero.stagePose = marchPose(t, 1.4, down);
    drawCutout(ctx, "runlan", 418, 508, hero, t, 126, false);
    hero = dressedHero(state, "calypsa", down);
    hero.stagePose = marchPose(t, 2.0, down);
    drawCutout(ctx, "calypsa", 476, 514, hero, t, 110, false);
    (state.followers || []).forEach(function (f, n) {
      var unit = down ? { id: f.id, kind: f.pool, team: "hero", down: true } : { id: f.id, kind: f.pool, team: "hero" };
      unit.stagePose = marchPose(t, 2.6 + n * 0.4, down);
      if (f.alive) drawCutout(ctx, f.pool, 214 - n * 34, 520, unit, t, 96, false);
    });
  }

  function battleAnchor(unit) {
    var y = 348 + unit.row * 42;
    if (unit.team === "hero") return { x: 392 - unit.col * 58 - unit.row * 8, y: y };
    return { x: 628 + unit.col * 58 + unit.row * 8, y: y };
  }

  function liveAnchor(unit) {
    var p = battleAnchor(unit);
    return { x: p.x + (unit.ox || 0), y: p.y + (unit.oy || 0) };
  }

  function livingOrder(battle) {
    return battle.heroes.concat(battle.enemies).filter(function (u) {
      return !u.down && u.hp > 0;
    }).sort(function (a, c) { return a.timer - c.timer; });
  }

  function drawTurnRail(ctx, battle) {
    var order = livingOrder(battle).slice(0, 5);
    var i, u, y;
    ctx.fillStyle = "rgba(26,22,19,0.72)";
    ctx.fillRect(12, 12, 168, 28 + order.length * 28);
    ctx.fillStyle = C.wheat;
    ctx.font = "13px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText("TURN ORDER", 22, 32);
    for (i = 0; i < order.length; i++) {
      u = order[i];
      y = 54 + i * 28;
      ctx.fillStyle = u.id === battle.actor ? C.wheat : C.bone;
      ctx.font = (u.id === battle.actor ? "700 " : "") + "15px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText((i + 1) + "  " + (u.team === "hero" ? u.name.split(" ")[0] : u.name), 22, y);
    }
  }

  var cam = { x: 480, y: 270, zoom: 1 };
  var lastCamT = 0;

  function findUnit(battle, id) {
    var units, i;
    if (!battle || !id) return null;
    units = battle.heroes.concat(battle.enemies);
    for (i = 0; i < units.length; i++) if (units[i].id === id) return units[i];
    return null;
  }

  function clampCam() {
    var halfW = Roak.W / (2 * cam.zoom);
    var halfH = Roak.H / (2 * cam.zoom);
    if (cam.x < halfW) cam.x = halfW;
    if (cam.x > Roak.W - halfW) cam.x = Roak.W - halfW;
    if (cam.y < halfH) cam.y = halfH;
    if (cam.y > Roak.H - halfH) cam.y = Roak.H - halfH;
  }

  function updateCam(battle, t) {
    var dt = lastCamT ? Math.min(0.05, t - lastCamT) : 0.016;
    var wantX = 480;
    var wantY = 270;
    var wantZoom = 1;
    var actor, focus, a, f, ease, speed;
    lastCamT = t;
    if (battle && battle.t < 0.03) {
      cam.x = 480;
      cam.y = 270;
      cam.zoom = 1;
    }
    if (!reduced() && battle && (battle.actionTtl > 0 || battle.cine > 0)) {
      actor = findUnit(battle, battle.actor);
      focus = findUnit(battle, battle.focus);
      if (actor) {
        a = liveAnchor(actor);
        if (battle.cine > 0 || battle.phase === "windup" || !focus) {
          wantX = a.x + 18;
          wantY = a.y - 48;
          wantZoom = battle.cine > 0 ? 1.42 : battle.skill ? 1.32 : 1.26;
        } else {
          f = liveAnchor(focus);
          wantX = (a.x + f.x) / 2 + 18;
          wantY = (a.y + f.y) / 2 - 34;
          wantZoom = battle.phase === "strike" ? (battle.skill ? 1.48 : 1.4) : 1.22;
          if (battle.shake > 0) wantZoom += 0.1 * (battle.shake / 0.34);
        }
        wantX = 480 + (wantX - 480) * 0.5;
        wantY = 270 + (wantY - 270) * 0.5;
        wantZoom = 1 + (wantZoom - 1) * 0.5;
      }
    }
    speed = battle && battle.phase === "strike" ? 8.4 : battle && (battle.actionTtl > 0 || battle.cine > 0) ? 5.1 : 3.4;
    ease = 1 - Math.exp(-speed * dt);
    cam.x += (wantX - cam.x) * ease;
    cam.y += (wantY - cam.y) * ease;
    cam.zoom += (wantZoom - cam.zoom) * ease;
    clampCam();
  }

  function drawBattle(ctx, state, t) {
    var b = state.battle;
    var units, i, u, pos, kael, id, acting, focus, h, shakeX, shakeY;
    if (!b) {
      cover(ctx, images.battle, t);
      drawSceneLife(ctx, t, "battle");
      return;
    }
    updateCam(b, t);
    acting = b.actionTtl > 0 ? findUnit(b, b.actor) : null;
    focus = b.actionTtl > 0 ? findUnit(b, b.focus) : null;
    shakeX = 0;
    shakeY = 0;
    if (!reduced() && b.shake > 0) {
      shakeX = Math.sin(t * 62) * 4 * (b.shake / 0.34);
      shakeY = Math.cos(t * 54) * 2.5 * (b.shake / 0.34);
    }
    ctx.save();
    ctx.translate(Roak.W / 2 + shakeX, Roak.H / 2 + shakeY);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);
    cover(ctx, battleBg(b.nodeId), t);
    drawSceneLife(ctx, t, battleSceneKey(b.nodeId));
    kael = b.enemies.filter(function (e) { return e.boss && e.phase >= 2; })[0];
    if (kael) {
      ctx.fillStyle = "rgba(110,90,138,0.12)";
      ctx.fillRect(480, 240, 480, 280);
    }
    units = b.heroes.concat(b.enemies).slice().sort(function (a, c) {
      if (acting && a.id === acting.id) return 1;
      if (acting && c.id === acting.id) return -1;
      return a.row - c.row;
    });
    for (i = 0; i < units.length; i++) {
      u = units[i];
      pos = liveAnchor(u);
      id = u.kind;
      h = unitHeight(u.kind);
      ctx.save();
      if (acting && u.id !== acting.id && (!focus || u.id !== focus.id) && !u.down) ctx.globalAlpha = 0.58;
      if (acting && u.id === acting.id) {
        ctx.fillStyle = "rgba(201,168,76,0.28)";
        ctx.beginPath();
        ctx.ellipse(pos.x + 18, pos.y + 10, 36, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (focus && u.id === focus.id && b.phase !== "windup") {
        ctx.fillStyle = "rgba(126,59,44,0.28)";
        ctx.beginPath();
        ctx.ellipse(pos.x + 18, pos.y + 10, 36, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      drawCutout(ctx, id, pos.x + 18, pos.y + 8, u, t, h, false, b);
      ctx.restore();
      if (u.flash > 0) glow(ctx, pos.x + 18, pos.y - 40, 22, "rgba(216,207,186,0.8)", u.flash * 4);
      bar(ctx, pos.x - 4, pos.y - h + 4, u.boss ? 58 : 46, u.max ? u.hp / u.max : 0, u.down);
      if (!acting || u.id === acting.id || (focus && u.id === focus.id)) {
        ctx.fillStyle = C.bone;
        ctx.font = "13px 'Source Sans 3', 'Segoe UI', sans-serif";
        ctx.fillText(u.team === "hero" ? u.name.split(" ")[0] : u.name, pos.x - 4, pos.y - h - 4 - u.row * 11);
      }
    }
    drawShot(ctx, b);
    drawSlash(ctx, b);
    ctx.font = "18px 'Source Sans 3', 'Segoe UI', sans-serif";
    for (i = 0; i < b.floats.length; i++) {
      var f = b.floats[i];
      var rise = (1 - f.ttl / f.max) * 22;
      ctx.fillStyle = f.color;
      ctx.font = f.crit ? "700 24px 'Source Sans 3', 'Segoe UI', sans-serif" : "18px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText(f.text, f.x, f.y - rise);
    }
    ctx.restore();
    drawTurnRail(ctx, b);
    if (b.action && b.actionTtl > 0) {
      ctx.fillStyle = "rgba(216,207,186,0.92)";
      ctx.fillRect(200, 16, 560, 36);
      ctx.strokeStyle = C.char;
      ctx.lineWidth = 2;
      ctx.strokeRect(200, 16, 560, 36);
      ctx.fillStyle = C.ink;
      ctx.font = "700 16px 'Source Sans 3', 'Segoe UI', sans-serif";
      ctx.fillText(b.action, 214, 40);
    }
  }

  function drawShot(ctx, battle) {
    var shot = battle.shot;
    var from, to, a, f, p, x, y, ang, color;
    if (!shot) return;
    from = findUnit(battle, shot.from);
    to = findUnit(battle, shot.to);
    if (!from || !to) return;
    a = liveAnchor(from);
    f = liveAnchor(to);
    p = Math.min(1, shot.dur ? shot.t / shot.dur : 1);
    x = a.x + 18 + (f.x - a.x) * p;
    y = a.y - 52 + (f.y - a.y) * p;
    ang = Math.atan2((f.y - 52) - (a.y - 52), f.x - a.x);
    color = shot.kind === "faith" ? C.flame : shot.kind === "heal" ? C.water : shot.kind === "greenfire" ? "#6B8F3E" : shot.kind === "magic" ? C.violet : C.timber;
    ctx.save();
    ctx.strokeStyle = shot.kind === "arrow" ? C.bone : color;
    ctx.fillStyle = shot.kind === "arrow" ? C.wheat : color;
    ctx.lineWidth = shot.kind === "arrow" ? 3.5 : 3;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.moveTo(a.x + 18, a.y - 52);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.translate(x, y);
    ctx.rotate(ang);
    if (shot.kind === "arrow") {
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.lineTo(-10, -6);
      ctx.lineTo(-10, 6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = C.timber;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-10, 0);
      ctx.lineTo(-24, 0);
      ctx.stroke();
    } else {
      glow(ctx, 0, 0, 16, color, 0.7);
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSlash(ctx, battle) {
    var s = battle.slash;
    var fade, color;
    if (!s) return;
    fade = s.max ? s.ttl / s.max : 0;
    color = s.kind === "faith" ? C.flame : s.kind === "heal" ? C.water : s.kind === "greenfire" ? "#6B8F3E" : s.kind === "magic" ? C.violet : C.bone;
    ctx.save();
    ctx.globalAlpha = 0.35 + fade * 0.55;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    if (s.kind === "heal" || s.kind === "faith" || s.kind === "magic" || s.kind === "greenfire") {
      ctx.arc(s.x, s.y, 16 + (1 - fade) * 18, 0, Math.PI * 2);
    } else {
      ctx.arc(s.x, s.y, 26, -1.05, 0.95);
    }
    ctx.stroke();
    glow(ctx, s.x, s.y, 26, color, fade * 0.55);
    ctx.restore();
  }

  function portraitKey(id) {
    if (id === "runlan") return "pRunlan";
    if (id === "calypsa") return "pCalypsa";
    if (id === "vallen") return "pVallen";
    if (id === "van") return "pVan";
    if (id === "kael") return "pKael";
    if (id === "seraphiel") return "cSeraphiel";
    if (id === "vorthak") return "cVorthak";
    if (id === "durgan") return "cDurgan";
    if (id === "roak") return "cRoak";
    if (id === "noctheris") return "cNoctheris";
    return null;
  }

  Roak.drawStory = function (ctx, state, t) {
    var beat = state.story && Roak.story[state.story.id];
    var line = beat && beat.lines[state.story.line];
    var bg = (beat && beat.bg) || "camp";
    var key = line && portraitKey(line.portrait);
    var img;
    var sceneKey = "road";
    t = t || Roak.time || 0;
    if (bg === "fernfield" || bg === "camp") {
      cover(ctx, images.fernfield, t, true);
      sceneKey = "fernfield";
    } else if (bg === "watch") {
      cover(ctx, images.watch, t, true);
      sceneKey = "watch";
    } else if (bg === "kael") {
      cover(ctx, images.kaelScene, t, true);
      sceneKey = "kael";
    } else if (bg === "forest") {
      cover(ctx, images.forest, t, true);
      sceneKey = "forest";
    } else if (bg === "moors") {
      cover(ctx, images.moors, t, true);
      sceneKey = "moors";
    } else if (bg === "spires") {
      cover(ctx, images.spires, t, true);
      sceneKey = "spires";
    } else if (bg === "pit") {
      cover(ctx, images.pit, t, true);
      sceneKey = "pit";
    } else {
      cover(ctx, images.road, t, true);
      sceneKey = "road";
    }
    drawSceneLife(ctx, t, sceneKey);
    if (key && (images[key] || keyed[key])) {
      img = keyed[key] || images[key];
      var ph = 373;
      var pw = Math.round(ph * (img.width / img.height));
      ctx.drawImage(img, 36, 28, pw, ph);
    }
    ctx.fillStyle = "rgba(26,23,20,0.18)";
    ctx.fillRect(0, 0, Roak.W, Roak.H);
  };

  function holdPulse(t, period, seed, width) {
    var f = ((t + seed) / period) % 1;
    if (f < 0) f += 1;
    if (f > width) return 0;
    return Math.sin((f / width) * Math.PI);
  }

  function bestiaryMotion(entry, t) {
    var kind = (entry && (entry.kind || entry.id)) || "";
    var id = (entry && entry.id) || "";
    var name = (entry && entry.name) || "";
    var seed = hashSeed(id || kind);
    var still = { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    var pant, sniff, settle, crouch, hover, flap, breath, bellows, shiver;
    if (reduced()) return still;
    if (id === "crow") {
      flap = Math.abs(Math.sin(t * 7.2 + seed));
      hover = holdPulse(t, 3.2, seed, 0.28);
      return { x: 0, y: -3 - flap * 2, scaleX: 1, scaleY: 1, rot: hover * 0.03, lean: 0 };
    }
    if (id === "spider") {
      sniff = holdPulse(t, 2.8, seed, 0.2);
      return { x: 0, y: 2, scaleX: 1, scaleY: 1, rot: sniff * 0.04, lean: 0 };
    }
    if (id === "strawman") {
      settle = holdPulse(t, 5.2, seed, 0.18);
      return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: settle * 0.04, lean: 0 };
    }
    if (id === "sludge") {
      breath = idleBreath(t, 0.7, seed);
      settle = holdPulse(t, 4.6, seed, 0.3);
      return { x: 0, y: settle * 2, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    }
    if (kind === "hound" || name === "Bellows-hound" || id === "bellows") {
      pant = Math.abs(Math.sin(t * (id === "bellows" || name === "Bellows-hound" ? 3.4 : 4.6) + seed));
      sniff = holdPulse(t, id === "bellows" ? 4.8 : 3.6, seed, 0.22);
      bellows = id === "bellows" || name === "Bellows-hound" ? Math.sin(t * 2.8 + seed) : 0;
      return {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        rot: sniff * 0.05,
        lean: sniff * 0.08
      };
    }
    if (kind === "husk" || kind === "thrall") {
      settle = holdPulse(t, kind === "thrall" ? 6.4 : 5.6, seed, 0.28);
      breath = idleBreath(t, kind === "thrall" ? 0.62 : 0.74, seed);
      shiver = kind === "thrall" ? Math.sin(t * 7.2 + seed) * 0.004 : 0;
      return { x: 0, y: settle * 2, scaleX: 1, scaleY: 1, rot: shiver, lean: 0 };
    }
    if (kind === "golem" || name === "Iron-boar" || name === "Anvil sentinel" || id === "ironboar" || id === "boar") {
      settle = holdPulse(t, 6.8, seed, 0.24);
      return { x: 0, y: settle * 3, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    }
    if (kind === "aetherion" || kind === "vorthak") {
      hover = Math.sin(t * 0.85 + seed);
      flap = holdPulse(t, 4.2, seed, 0.3);
      return { x: 0, y: -8 + hover * 4 - flap * 3, scaleX: 1, scaleY: 1, rot: hover * 0.01, lean: 0 };
    }
    if (kind === "stalker") {
      crouch = 0.55 + holdPulse(t, 3.8, seed, 0.26) * 0.45;
      return { x: 0, y: crouch * 4, scaleX: 1, scaleY: 1, rot: 0, lean: 0.04 };
    }
    if (kind === "briar") {
      flap = holdPulse(t, 4.6, seed, 0.2);
      breath = idleBreath(t, 0.9, seed);
      return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: flap * 0.02, lean: 0 };
    }
    if (kind === "noctheris") {
      breath = idleBreath(t, 0.7, seed);
      settle = holdPulse(t, 5.4, seed, 0.26);
      return { x: 0, y: -2 + breath * 1.5, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    }
    if ((entry && entry.boss) || kind === "kael" || kind === "seraphiel" || kind === "durgan" || kind === "roak" || kind === "reaver") {
      breath = idleBreath(t, 0.92, seed);
      settle = holdPulse(t, 5.8, seed, 0.22);
      return { x: 0, y: settle * 1.5, scaleX: 1, scaleY: 1, rot: 0, lean: settle * 0.03 };
    }
    if (kind === "bladesinger") {
      breath = idleBreath(t, 1.45, seed);
      settle = holdPulse(t, 3.4, seed, 0.18);
      return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: settle * 0.02, lean: settle * 0.04 };
    }
    if (kind === "thorn") {
      breath = idleBreath(t, 1.05, seed);
      settle = holdPulse(t, 4.8, seed, 0.24);
      return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: 0, lean: 0 };
    }
    breath = idleBreath(t, 1.18, seed);
    settle = holdPulse(t, 4.4, seed, 0.2);
    return { x: 0, y: 0, scaleX: 1, scaleY: 1, rot: 0, lean: settle * 0.025 };
  }

  var beastThumbs = {};
  var followerThumb = "";

  function paintThumb(scene, cut) {
    var canvas = document.createElement("canvas");
    var ctx;
    canvas.width = 96;
    canvas.height = 128;
    ctx = canvas.getContext("2d");
    if (scene) ctx.drawImage(scene, scene.width * 0.28, scene.height * 0.18, scene.width * 0.44, scene.height * 0.7, 0, 0, 96, 128);
    else {
      ctx.fillStyle = C.soot;
      ctx.fillRect(0, 0, 96, 128);
    }
    ctx.fillStyle = "rgba(26,22,19,0.18)";
    ctx.fillRect(0, 0, 96, 128);
    if (cut) ctx.drawImage(cut, 10, 18, 76, 104);
    return canvas.toDataURL("image/jpeg", 0.86);
  }

  function makeBeastThumbs() {
    var i, entry, scene, cut, key;
    if (!Roak.bestiary) return;
    for (i = 0; i < Roak.bestiary.length; i++) {
      entry = Roak.bestiary[i];
      scene = bestiaryScene(entry, true);
      key = cutKey(entry.kind, entry.name);
      cut = keyed[key] || images[key];
      beastThumbs[entry.id] = paintThumb(scene, cut);
    }
    followerThumb = paintThumb(images.roadEast || images.road || images.battle, keyed.cFollower || images.cFollower);
  }

  Roak.beastThumb = function (entry) {
    if (!entry) return "";
    return beastThumbs[entry.id] || "";
  };

  Roak.foeThumb = function (enemy) {
    var id = Roak.bestiaryIdForEnemy ? Roak.bestiaryIdForEnemy(enemy) : null;
    var entry = id && Roak.bestiaryById ? Roak.bestiaryById(id) : null;
    if (entry && beastThumbs[entry.id]) return beastThumbs[entry.id];
    return paintThumb(images.roadEast || images.battle, keyed[cutKey(enemy && enemy.kind, enemy && enemy.name)]);
  };

  Roak.followerThumb = function () {
    return followerThumb;
  };

  var itemIcons = {};

  function itemArtKey(kind, id) {
    if (kind === "gear") return gearKey(id);
    if (kind === "salves") return "iSalves";
    if (kind === "bandages") return "iBandages";
    if (kind === "relic" && id) return "i" + id.charAt(0).toUpperCase() + id.slice(1);
    return null;
  }

  function paintItemIcon(kind, id) {
    var key = itemArtKey(kind, id);
    var img = keyed[key] || images[key];
    var canvas = document.createElement("canvas");
    var ctx, scale, dw, dh;
    canvas.width = 72;
    canvas.height = 72;
    ctx = canvas.getContext("2d");
    ctx.fillStyle = "#2a221c";
    ctx.fillRect(0, 0, 72, 72);
    if (img) {
      scale = Math.min(60 / img.width, 60 / img.height);
      dw = img.width * scale;
      dh = img.height * scale;
      ctx.drawImage(img, (72 - dw) / 2, (72 - dh) / 2, dw, dh);
    }
    return canvas.toDataURL("image/png");
  }

  Roak.slotIcon = function (slot) {
    var name = slot;
    if (slot === "finger1" || slot === "finger2") name = "finger";
    if (slot === "trinket1" || slot === "trinket2") name = "trinket";
    return "art/slots/slot-" + name + ".jpg?v=80";
  };

  function makeItemIcons() {
    var i, piece, relic;
    if (!Roak.gear) return;
    for (i = 0; i < Roak.gear.length; i++) {
      piece = Roak.gear[i];
      itemIcons["gear:" + piece.id] = paintItemIcon("gear", piece.id);
    }
    itemIcons.salves = paintItemIcon("salves");
    itemIcons.bandages = paintItemIcon("bandages");
    if (!Roak.relics) return;
    for (i = 0; i < Roak.relics.length; i++) {
      relic = Roak.relics[i];
      itemIcons["relic:" + relic.id] = paintItemIcon("relic", relic.id);
    }
  }

  Roak.itemIcon = function (entry) {
    if (!entry) return "";
    if (entry.kind === "gear") return itemIcons["gear:" + entry.id] || paintItemIcon("gear", entry.id);
    if (entry.kind === "relic") return itemIcons["relic:" + entry.id] || paintItemIcon("relic", entry.id);
    return itemIcons[entry.kind] || paintItemIcon(entry.kind);
  };

  function drawCompany(ctx, state, t) {
    var unit = Roak.unitDef(state, state.selectedUnit) || Roak.heroes[3] || Roak.heroes[0];
    var lookId, fake;
    ctx.fillStyle = "#161310";
    ctx.fillRect(0, 0, Roak.W, Roak.H);
    ctx.fillStyle = "#241f1b";
    ctx.fillRect(24, 22, 912, 496);
    ctx.strokeStyle = "rgba(201,168,76,0.5)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 22, 912, 496);
    ctx.fillStyle = "#d8cfba";
    ctx.fillRect(318, 108, 324, 360);
    ctx.strokeStyle = "rgba(46,42,38,0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(318, 108, 324, 360);
    if (!unit) return;
    lookId = unit.follower ? unit.pool : unit.id;
    fake = dressedHero(state, unit.id, false);
    fake.kind = lookId;
    fake.id = unit.id;
    drawCutout(ctx, lookId, 480, 430, fake, t, unit.follower ? 250 : 268, false, null);
  }

  function bestiaryScene(entry, met) {
    if (!entry || !met) return images.roadEast || images.road || images.battle;
    if (entry.id === "stray" || entry.id === "spider" || entry.id === "sludge") return images.hartwickOutskirts || images.battle;
    if (entry.id === "kael") return images.kaelScene;
    if (entry.id === "reaver" || entry.id === "mawhound" || entry.id === "cultist") return images.crownhaven || images.moors;
    if (entry.id === "hearthwraith" || entry.id === "strawman" || entry.id === "hollow" || entry.id === "boar") return images.fernfield || images.battle;
    if (entry.region === "forest") return images.forest;
    if (entry.region === "demesne") return images.moors;
    if (entry.region === "spires") return images.spires;
    if (entry.region === "pit") return images.pit;
    if (entry.id === "pilgrim" || entry.id === "brigand" || entry.id === "reeve" || entry.id === "crow" || entry.id === "whisper") {
      return images.roadEast || images.battle;
    }
    return images.battle;
  }

  function bestiarySceneKey(entry) {
    if (!entry) return "roadEast";
    if (entry.id === "stray" || entry.id === "spider" || entry.id === "sludge") return "hartwickOutskirts";
    if (entry.id === "kael") return "kael";
    if (entry.id === "reaver" || entry.id === "mawhound" || entry.id === "cultist") return "crownhaven";
    if (entry.id === "hearthwraith" || entry.id === "strawman" || entry.id === "hollow" || entry.id === "boar") return "fernfield";
    if (entry.region === "forest") return "forest";
    if (entry.region === "demesne") return "moors";
    if (entry.region === "spires") return "spires";
    if (entry.region === "pit") return "pit";
    if (entry.id === "pilgrim" || entry.id === "brigand" || entry.id === "reeve" || entry.id === "crow" || entry.id === "whisper") return "roadEast";
    return "battle";
  }

  function drawBestiary(ctx, state, t) {
    var entry = Roak.bestiaryById ? Roak.bestiaryById(state.selectedBestiary || state.lastBestiary) : null;
    var fake, h, faceLeft, scene, hover;
    if (!entry && Roak.bestiary && Roak.bestiary.length) entry = Roak.bestiary[0];
    scene = bestiaryScene(entry, true);
    cover(ctx, scene, t, true);
    drawSceneLife(ctx, t, bestiarySceneKey(entry));
    if (!entry) return;
    fake = {
      id: entry.id,
      kind: entry.kind,
      name: entry.name,
      team: "enemy",
      boss: !!entry.boss,
      row: 1,
      col: 1,
      stagePose: bestiaryMotion(entry, t)
    };
    if (entry.kind === "briar") h = 300;
    else if (entry.kind === "aetherion" || entry.kind === "vorthak") h = 340;
    else if (entry.id === "crow") h = 280;
    else if (entry.boss) h = 420;
    else h = 390;
    faceLeft = false;
    hover = fake.stagePose && fake.stagePose.y < -1;
    ctx.save();
    ctx.fillStyle = "rgba(26,22,19," + (hover ? 0.22 : 0.34) + ")";
    ctx.beginPath();
    ctx.ellipse(512, 512, hover ? 110 : 128, hover ? 16 : 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawCutout(ctx, entry.kind, 512, 510, fake, t, h, faceLeft, null);
    ctx.fillStyle = "rgba(42,34,28,0.82)";
    ctx.fillRect(22, 18, 300, 90);
    ctx.strokeStyle = "rgba(201,168,76,0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 18, 300, 90);
    ctx.fillStyle = C.wheat;
    ctx.font = "13px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText("BESTIARY", 36, 40);
    ctx.fillStyle = C.bone;
    ctx.font = "700 22px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText(entry.name, 36, 68);
    ctx.font = "14px 'Source Sans 3', 'Segoe UI', sans-serif";
    ctx.fillText(entry.regionName || entry.region, 36, 92);
  }

  Roak.battleAnchor = battleAnchor;
  Roak.artReady = function () { return ready; };
  Roak.draw = function (ctx, state, t) {
    Roak.time = t;
    if (state.screen === "title") drawHome(ctx, state, t);
    else if (state.screen === "road" || state.screen === "prepare") drawRoadScreen(ctx, state, t);
    else if (state.screen === "battle" || state.screen === "result") drawBattle(ctx, state, t);
    else if (state.screen === "bestiary") drawBestiary(ctx, state, t);
    else if (state.screen === "character" || state.screen === "bags") drawCompany(ctx, state, t);
    else drawHome(ctx, state, t);
  };

  Roak.hitHome = function (x, y) {
    var i, p, order;
    order = Roak.plots.map(function (entry, index) {
      return { plot: entry, index: index };
    }).sort(function (a, c) { return c.plot.cy - a.plot.cy; });
    for (i = 0; i < order.length; i++) {
      p = order[i].plot;
      if (Math.abs(x - p.cx) / (p.w / 2) + Math.abs(y - p.cy) / (p.h / 2) <= 1) return order[i].index;
      if (Math.abs(x - p.cx) <= p.w * 0.38 && y >= p.cy - p.h * 1.35 && y <= p.cy + p.h / 2) return order[i].index;
    }
    return -1;
  };

})();
