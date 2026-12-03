(function (global) {
  "use strict";

  function shadeHex(hex, percent) {
    const clean = (hex || "#888888").replace("#", "");
    if (clean.length !== 6) return hex;
    const num = parseInt(clean, 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + percent));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + percent));
    const b = Math.min(255, Math.max(0, (num & 0x0000ff) + percent));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }

  function hexToRgba(hex, alpha) {
    const clean = (hex || "#888888").replace("#", "");
    if (clean.length !== 6) return `rgba(136,136,136,${alpha})`;
    const num = parseInt(clean, 16);
    return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
  }

  function createFabricPattern(ctx, baseColor, type) {
    const off = document.createElement("canvas");
    off.width = 24;
    off.height = 24;
    const octx = off.getContext("2d");

    if (type === "denim") {
      octx.fillStyle = baseColor;
      octx.fillRect(0, 0, 24, 24);
      octx.strokeStyle = "rgba(255,255,255,0.08)";
      octx.lineWidth = 1;
      for (let i = -24; i < 48; i += 4) {
        octx.beginPath();
        octx.moveTo(i, 0);
        octx.lineTo(i + 24, 24);
        octx.stroke();
      }
      octx.strokeStyle = "rgba(10,18,30,0.12)";
      for (let i = -24; i < 48; i += 4) {
        octx.beginPath();
        octx.moveTo(i + 2, 0);
        octx.lineTo(i + 26, 24);
        octx.stroke();
      }
    } else if (type === "tweed") {
      octx.fillStyle = baseColor;
      octx.fillRect(0, 0, 24, 24);
      octx.strokeStyle = "rgba(255,255,255,0.16)";
      octx.lineWidth = 1;
      for (let i = 0; i < 24; i += 4) {
        octx.beginPath();
        octx.moveTo(0, i);
        octx.lineTo(24, i);
        octx.moveTo(i, 0);
        octx.lineTo(i, 24);
        octx.stroke();
      }
      octx.fillStyle = "rgba(110,60,70,0.14)";
      octx.fillRect(4, 4, 2, 2);
      octx.fillRect(16, 12, 2, 2);
    } else if (type === "knit") {
      octx.fillStyle = baseColor;
      octx.fillRect(0, 0, 24, 24);
      for (let x = 0; x < 24; x += 4) {
        octx.fillStyle = "rgba(255,255,255,0.06)";
        octx.fillRect(x, 0, 1.5, 24);
        octx.fillStyle = "rgba(0,0,0,0.12)";
        octx.fillRect(x + 2, 0, 1.5, 24);
      }
    } else if (type === "linen") {
      octx.fillStyle = baseColor;
      octx.fillRect(0, 0, 24, 24);
      octx.strokeStyle = "rgba(255,255,255,0.07)";
      octx.lineWidth = 1;
      for (let i = 0; i < 24; i += 5) {
        octx.beginPath();
        octx.moveTo(0, i);
        octx.lineTo(24, i);
        octx.moveTo(i, 0);
        octx.lineTo(i, 24);
        octx.stroke();
      }
    } else if (type === "breton") {
      octx.fillStyle = "#EFE9DD";
      octx.fillRect(0, 0, 24, 24);
      octx.fillStyle = "#1E2D47";
      octx.fillRect(0, 13, 24, 9);
      octx.fillStyle = "rgba(255,255,255,0.06)";
      for (let x = 0; x < 24; x += 3) {
        octx.fillRect(x, 0, 1, 24);
      }
    } else {
      octx.fillStyle = baseColor;
      octx.fillRect(0, 0, 24, 24);
      octx.fillStyle = "rgba(255,255,255,0.025)";
      for (let y = 0; y < 24; y += 3) {
        for (let x = (y % 2) * 2; x < 24; x += 4) {
          octx.fillRect(x, y, 1.2, 1.2);
        }
      }
    }
    return ctx.createPattern(off, "repeat");
  }

  function makeCylGrad(ctx, cx, halfW, color, isSilk = false, isLeather = false) {
    const g = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, 0);
    if (isLeather) {
      g.addColorStop(0, shadeHex(color, -26));
      g.addColorStop(0.28, shadeHex(color, 18));
      g.addColorStop(0.38, shadeHex(color, 52));
      g.addColorStop(0.54, color);
      g.addColorStop(0.85, shadeHex(color, -22));
      g.addColorStop(1, shadeHex(color, -32));
    } else if (isSilk) {
      g.addColorStop(0, shadeHex(color, -20));
      g.addColorStop(0.26, shadeHex(color, 30));
      g.addColorStop(0.45, shadeHex(color, 14));
      g.addColorStop(0.72, color);
      g.addColorStop(1, shadeHex(color, -24));
    } else {
      g.addColorStop(0, shadeHex(color, -20));
      g.addColorStop(0.32, shadeHex(color, 18));
      g.addColorStop(0.66, color);
      g.addColorStop(1, shadeHex(color, -24));
    }
    return g;
  }

  function getProportions(gender) {
    if (gender === "masculino") {
      return {
        shW: 92,
        chestW: 82,
        waistW: 66,
        hipW: 70,
        jawW: 31,
        neckW: 24,
        delicateFace: false
      };
    }
    if (gender === "nao-binario") {
      return {
        shW: 78,
        chestW: 70,
        waistW: 54,
        hipW: 70,
        jawW: 28,
        neckW: 20,
        delicateFace: true
      };
    }
    // feminino — proporções elegantes, delicadas e harmoniosas
    return {
      shW: 70,
      chestW: 64,
      waistW: 44,
      hipW: 76,
      jawW: 26,
      neckW: 18,
      delicateFace: true
    };
  }

  function drawStudioBackdrop(ctx, w, h) {
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#FAF8F4");
    bg.addColorStop(0.58, "#F4EFE8");
    bg.addColorStop(0.8, "#EAE2D7");
    bg.addColorStop(1, "#DED4C6");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Aura de estúdio moderna atrás da silhueta
    const halo = ctx.createRadialGradient(w * 0.48, h * 0.36, 30, w * 0.5, h * 0.42, w * 0.65);
    halo.addColorStop(0, "rgba(255,255,255,0.96)");
    halo.addColorStop(0.55, "rgba(255,252,248,0.45)");
    halo.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Linha sutil de piso de estúdio
    ctx.strokeStyle = "rgba(26,24,22,0.05)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(40, h * 0.82);
    ctx.lineTo(w - 40, h * 0.82);
    ctx.stroke();

    // Sombra suave no piso
    const floorSh = ctx.createRadialGradient(w / 2, 1054, 10, w / 2, 1054, 150);
    floorSh.addColorStop(0, "rgba(28,23,19,0.34)");
    floorSh.addColorStop(0.45, "rgba(28,23,19,0.12)");
    floorSh.addColorStop(1, "rgba(28,23,19,0)");
    ctx.fillStyle = floorSh;
    ctx.beginPath();
    ctx.ellipse(w / 2, 1054, 140, 20, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawSkinBody(ctx, cx, p, skin, legsMode) {
    const skinGrad = ctx.createLinearGradient(cx - p.shW, 0, cx + p.shW, 0);
    skinGrad.addColorStop(0, skin.shadow);
    skinGrad.addColorStop(0.32, skin.highlight);
    skinGrad.addColorStop(0.68, skin.hex);
    skinGrad.addColorStop(1, skin.shadow);

    const headGrad = ctx.createRadialGradient(cx - 10, 114, 6, cx, 130, 52);
    headGrad.addColorStop(0, skin.highlight);
    headGrad.addColorStop(0.6, skin.hex);
    headGrad.addColorStop(1, skin.shadow);

    // Orelhas delicadas
    ctx.fillStyle = skin.shadow;
    ctx.beginPath();
    ctx.ellipse(cx - p.jawW - 2, 136, 4.5, 10, -0.1, 0, Math.PI * 2);
    ctx.ellipse(cx + p.jawW + 2, 136, 4.5, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Pescoço esguio & torso anatômico com curvas suaves
    ctx.fillStyle = skinGrad;
    ctx.beginPath();
    ctx.moveTo(cx - p.neckW, 170);
    ctx.lineTo(cx + p.neckW, 170);
    ctx.quadraticCurveTo(cx + p.neckW + 2, 214, cx + p.neckW + 10, 224);
    ctx.bezierCurveTo(cx + p.shW * 0.68, 230, cx + p.shW * 0.96, 238, cx + p.shW, 258);
    ctx.bezierCurveTo(cx + p.chestW + 2, 325, cx + p.waistW + 2, 415, cx + p.waistW, 466);
    ctx.bezierCurveTo(cx + p.waistW + 6, 495, cx + p.hipW, 526, cx + p.hipW, 568);
    ctx.lineTo(cx - p.hipW, 568);
    ctx.bezierCurveTo(cx - p.hipW, 526, cx - p.waistW - 6, 495, cx - p.waistW, 466);
    ctx.bezierCurveTo(cx - p.waistW - 2, 415, cx - p.chestW - 2, 325, cx - p.shW, 258);
    ctx.bezierCurveTo(cx - p.shW * 0.96, 238, cx - p.shW * 0.68, 230, cx - p.neckW - 10, 224);
    ctx.quadraticCurveTo(cx - p.neckW - 2, 214, cx - p.neckW, 170);
    ctx.closePath();
    ctx.fill();

    // Sombra suave da clavícula & pescoço
    ctx.strokeStyle = hexToRgba(skin.shadow, 0.42);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - 44, 246);
    ctx.quadraticCurveTo(cx - 20, 256, cx - 7, 252);
    ctx.moveTo(cx + 44, 246);
    ctx.quadraticCurveTo(cx + 20, 256, cx + 7, 252);
    ctx.stroke();

    // Cabeça e contorno delicado do maxilar
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.moveTo(cx - p.jawW, 120);
    ctx.bezierCurveTo(cx - p.jawW, 70, cx + p.jawW, 70, cx + p.jawW, 120);
    ctx.bezierCurveTo(cx + p.jawW, 152, cx + p.jawW * 0.45, 182, cx, 185);
    ctx.bezierCurveTo(cx - p.jawW * 0.45, 182, cx - p.jawW, 152, cx - p.jawW, 120);
    ctx.closePath();
    ctx.fill();

    // Blush suave e iluminação facial delicada
    if (p.delicateFace) {
      const blushL = ctx.createRadialGradient(cx - 15, 144, 1, cx - 15, 144, 11);
      blushL.addColorStop(0, "rgba(216,120,124,0.22)");
      blushL.addColorStop(1, "rgba(216,120,124,0)");
      ctx.fillStyle = blushL;
      ctx.beginPath();
      ctx.arc(cx - 15, 144, 11, 0, Math.PI * 2);
      ctx.fill();

      const blushR = ctx.createRadialGradient(cx + 15, 144, 1, cx + 15, 144, 11);
      blushR.addColorStop(0, "rgba(216,120,124,0.22)");
      blushR.addColorStop(1, "rgba(216,120,124,0)");
      ctx.fillStyle = blushR;
      ctx.beginPath();
      ctx.arc(cx + 15, 144, 11, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sobrancelhas suaves e arqueadas
    ctx.strokeStyle = hexToRgba(shadeHex(skin.shadow, -45), 0.72);
    ctx.lineWidth = p.delicateFace ? 1.8 : 2.4;
    ctx.beginPath();
    ctx.moveTo(cx - 19, 117);
    ctx.quadraticCurveTo(cx - 12, 112, cx - 5, 116);
    ctx.moveTo(cx + 5, 116);
    ctx.quadraticCurveTo(cx + 12, 112, cx + 19, 117);
    ctx.stroke();

    // Olhar editorial delicado e natural
    const eyeCol = "#2B211D";
    [
      { ex: cx - 12, dir: -1 },
      { ex: cx + 12, dir: 1 }
    ].forEach(({ ex, dir }) => {
      // Sombra suave da pálpebra
      ctx.strokeStyle = hexToRgba(skin.shadow, 0.48);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ex - 6, 125);
      ctx.quadraticCurveTo(ex, 121, ex + 6, 125);
      ctx.stroke();

      // Cílios / linha superior suave
      ctx.strokeStyle = eyeCol;
      ctx.lineWidth = p.delicateFace ? 1.9 : 1.5;
      ctx.beginPath();
      ctx.moveTo(ex - 5.5, 127);
      ctx.quadraticCurveTo(ex, 124, ex + 5.5 + (p.delicateFace ? dir * 1.4 : 0), 127);
      ctx.stroke();

      // Íris sutil e ponto de luz
      ctx.fillStyle = eyeCol;
      ctx.beginPath();
      ctx.ellipse(ex, 128, 2.2, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.beginPath();
      ctx.arc(ex - 0.8, 127.2, 0.7, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nariz delicado
    ctx.strokeStyle = hexToRgba(skin.highlight, 0.7);
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx - 0.5, 126);
    ctx.lineTo(cx - 0.5, 144);
    ctx.stroke();
    ctx.strokeStyle = hexToRgba(skin.shadow, 0.45);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 3.5, 146);
    ctx.quadraticCurveTo(cx, 148.5, cx + 3.5, 146);
    ctx.stroke();

    // Lábios delicados com arco do cupido e brilho natural
    ctx.fillStyle = p.delicateFace ? shadeHex(skin.shadow, -16) : shadeHex(skin.shadow, -10);
    ctx.beginPath();
    ctx.moveTo(cx - 9.5, 161);
    ctx.quadraticCurveTo(cx - 4, 156.5, cx, 159);
    ctx.quadraticCurveTo(cx + 4, 156.5, cx + 9.5, 161);
    ctx.quadraticCurveTo(cx, 168.5, cx - 9.5, 161);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.beginPath();
    ctx.ellipse(cx, 163.5, 4, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Braços graciosos e esguios (pose natural leve na altura do quadril)
    const armL = ctx.createLinearGradient(cx - p.shW - 28, 0, cx - p.shW + 8, 0);
    armL.addColorStop(0, skin.highlight);
    armL.addColorStop(0.6, skin.hex);
    armL.addColorStop(1, skin.shadow);
    ctx.fillStyle = armL;
    ctx.beginPath();
    ctx.moveTo(cx - p.shW, 254);
    ctx.bezierCurveTo(cx - p.shW - 20, 326, cx - p.shW - 28, 412, cx - p.shW - 22, 530);
    ctx.quadraticCurveTo(cx - p.shW - 20, 566, cx - p.shW - 10, 578);
    ctx.quadraticCurveTo(cx - p.shW - 3, 574, cx - p.shW - 5, 536);
    ctx.bezierCurveTo(cx - p.shW - 6, 425, cx - p.shW + 4, 342, cx - p.chestW, 294);
    ctx.closePath();
    ctx.fill();

    const armR = ctx.createLinearGradient(cx + p.shW - 8, 0, cx + p.shW + 28, 0);
    armR.addColorStop(0, skin.shadow);
    armR.addColorStop(0.45, skin.hex);
    armR.addColorStop(1, skin.highlight);
    ctx.fillStyle = armR;
    ctx.beginPath();
    ctx.moveTo(cx + p.shW, 254);
    ctx.bezierCurveTo(cx + p.shW + 20, 326, cx + p.shW + 28, 412, cx + p.shW + 22, 530);
    ctx.quadraticCurveTo(cx + p.shW + 20, 566, cx + p.shW + 10, 578);
    ctx.quadraticCurveTo(cx + p.shW + 3, 574, cx + p.shW + 5, 536);
    ctx.bezierCurveTo(cx + p.shW + 6, 425, cx + p.shW - 4, 342, cx + p.chestW, 294);
    ctx.closePath();
    ctx.fill();

    // Pernas longilíneas com tornozelos delicados
    const legTopY = legsMode === "full" ? 550 : legsMode === "midi" ? 760 : 960;
    const legGrad = ctx.createLinearGradient(cx - 56, 0, cx + 56, 0);
    legGrad.addColorStop(0, skin.shadow);
    legGrad.addColorStop(0.35, skin.highlight);
    legGrad.addColorStop(0.68, skin.hex);
    legGrad.addColorStop(1, skin.shadow);

    ctx.fillStyle = legGrad;
    ctx.beginPath();
    ctx.moveTo(cx - p.hipW + 8, legTopY);
    ctx.bezierCurveTo(cx - 58, 720, cx - 50, 845, cx - 39, 1022);
    ctx.lineTo(cx - 19, 1022);
    ctx.bezierCurveTo(cx - 14, 845, cx - 10, 720, cx - 7, legTopY);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 7, legTopY);
    ctx.bezierCurveTo(cx + 10, 720, cx + 14, 845, cx + 19, 1022);
    ctx.lineTo(cx + 39, 1022);
    ctx.bezierCurveTo(cx + 50, 845, cx + 58, 720, cx + p.hipW - 8, legTopY);
    ctx.closePath();
    ctx.fill();

    if (legsMode === "full") {
      ctx.strokeStyle = hexToRgba(skin.shadow, 0.36);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - 40, 766);
      ctx.quadraticCurveTo(cx - 30, 773, cx - 21, 766);
      ctx.moveTo(cx + 21, 766);
      ctx.quadraticCurveTo(cx + 30, 773, cx + 40, 766);
      ctx.stroke();
    }
  }

  function drawShoes(ctx, cx, shoe) {
    if (!shoe) return;
    const c = shoe.color;
    const dark = shadeHex(c, -30);
    const light = shadeHex(c, 26);

    ctx.save();
    ctx.shadowColor = "rgba(20,18,16,0.26)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 4;

    if (shoe.shape === "sneaker") {
      [
        { dir: -1, x1: cx - 52, x2: cx - 15 },
        { dir: 1, x1: cx + 15, x2: cx + 52 }
      ].forEach((side) => {
        ctx.fillStyle = makeCylGrad(ctx, (side.x1 + side.x2) / 2, 18, c);
        ctx.beginPath();
        ctx.moveTo(side.dir < 0 ? side.x2 - 22 : side.x1, 1010);
        ctx.lineTo(side.dir < 0 ? side.x2 : side.x1 + 22, 1010);
        ctx.quadraticCurveTo(side.dir < 0 ? side.x1 - 4 : side.x2 + 4, 1026, side.dir < 0 ? side.x1 : side.x2, 1044);
        ctx.lineTo(side.dir < 0 ? side.x2 : side.x1, 1044);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#F5F3EE";
        ctx.fillRect(side.x1 - 2, 1041, side.x2 - side.x1 + 4, 11);
      });
    } else if (shoe.shape === "boot") {
      [
        { x: cx - 46, w: 32 },
        { x: cx + 14, w: 32 }
      ].forEach((b) => {
        ctx.fillStyle = makeCylGrad(ctx, b.x + b.w / 2, b.w / 2, c, false, true);
        ctx.beginPath();
        ctx.roundRect(b.x, 940, b.w, 106, [6, 6, 8, 8]);
        ctx.fill();
        ctx.fillStyle = "#11100F";
        ctx.fillRect(b.x - 2, 1038, b.w + 4, 13);
      });
    } else if (shoe.shape === "sandal-gold") {
      ctx.fillStyle = makeCylGrad(ctx, cx - 30, 16, c, true);
      ctx.fillRect(cx - 43, 1012, 26, 5.5);
      ctx.fillRect(cx - 46, 1036, 30, 6.5);
      ctx.fillRect(cx + 17, 1012, 26, 5.5);
      ctx.fillRect(cx + 16, 1036, 30, 6.5);
      ctx.fillStyle = dark;
      ctx.fillRect(cx - 46, 1049, 30, 4.5);
      ctx.fillRect(cx + 16, 1049, 30, 4.5);
    } else {
      [
        { x1: cx - 47, x2: cx - 16 },
        { x1: cx + 16, x2: cx + 47 }
      ].forEach((s) => {
        ctx.fillStyle = makeCylGrad(ctx, (s.x1 + s.x2) / 2, 16, c, false, true);
        ctx.beginPath();
        ctx.moveTo(s.x1 + 4, 1008);
        ctx.lineTo(s.x2 - 4, 1008);
        ctx.quadraticCurveTo(s.x2 + 2, 1032, s.x2, 1051);
        ctx.lineTo(s.x1, 1051);
        ctx.quadraticCurveTo(s.x1 - 2, 1032, s.x1 + 4, 1008);
        ctx.fill();
        if (shoe.shape === "loafer") {
          ctx.fillStyle = "#D5AF5C";
          ctx.fillRect((s.x1 + s.x2) / 2 - 8, 1022, 16, 4.5);
        }
        ctx.fillStyle = light;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.ellipse((s.x1 + s.x2) / 2, 1034, 8, 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    }
    ctx.restore();
  }

  function drawBottom(ctx, cx, p, bottom) {
    if (!bottom) return;
    const c = bottom.color;
    const isDenim = bottom.shape === "wide-jeans" || bottom.shape === "shorts-denim";
    const isLeather = bottom.shape === "leather-pants";
    const isSatin = bottom.shape === "midi-skirt";

    ctx.save();
    ctx.shadowColor = "rgba(22,20,18,0.16)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;

    if (bottom.shape === "skort") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 18, c);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.lineTo(cx + p.hipW + 18, 636);
      ctx.lineTo(cx - p.hipW - 18, 636);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shadeHex(c, -12);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + 18, 636);
      ctx.lineTo(cx - p.hipW - 18, 636);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#E7C980";
      ctx.beginPath();
      ctx.arc(cx + 16, 496, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (bottom.shape.startsWith("shorts")) {
      const pat = isDenim ? createFabricPattern(ctx, c, "denim") : makeCylGrad(ctx, cx, p.hipW + 8, c);
      ctx.fillStyle = pat;
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.lineTo(cx + p.hipW + 8, 560);
      ctx.lineTo(cx + p.hipW + 14, 634);
      ctx.lineTo(cx + 10, 638);
      ctx.lineTo(cx, 568);
      ctx.lineTo(cx - 10, 638);
      ctx.lineTo(cx - p.hipW - 14, 634);
      ctx.lineTo(cx - p.hipW - 8, 560);
      ctx.closePath();
      ctx.fill();

      const shade = ctx.createLinearGradient(cx - p.hipW - 14, 0, cx + p.hipW + 14, 0);
      shade.addColorStop(0, "rgba(0,0,0,0.2)");
      shade.addColorStop(0.35, "rgba(255,255,255,0.14)");
      shade.addColorStop(1, "rgba(0,0,0,0.22)");
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.fillStyle = shadeHex(c, -20);
      ctx.fillRect(cx - p.waistW - 3, 462, (p.waistW + 3) * 2, 18);
    } else if (bottom.shape === "flare-skirt") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 46, c, true);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.bezierCurveTo(cx + p.hipW + 20, 540, cx + p.hipW + 52, 610, cx + p.hipW + 64, 672);
      ctx.quadraticCurveTo(cx, 696, cx - p.hipW - 64, 672);
      ctx.bezierCurveTo(cx - p.hipW - 52, 610, cx - p.hipW - 20, 540, cx - p.waistW - 3, 464);
      ctx.closePath();
      ctx.fill();
      for (let i = -3; i <= 3; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.18)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + i * (p.waistW / 4), 478);
        ctx.lineTo(cx + i * ((p.hipW + 48) / 4), 676);
        ctx.stroke();
      }
    } else if (bottom.shape === "pencil-skirt") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 4, c);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.quadraticCurveTo(cx + p.hipW + 8, 560, cx + p.hipW - 10, 772);
      ctx.quadraticCurveTo(cx, 784, cx - p.hipW + 10, 772);
      ctx.quadraticCurveTo(cx - p.hipW - 8, 560, cx - p.waistW - 3, 464);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shadeHex(c, -22);
      ctx.fillRect(cx - p.waistW - 3, 462, (p.waistW + 3) * 2, 18);
    } else if (bottom.shape === "midi-skirt") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 40, c, isSatin);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.bezierCurveTo(cx + p.hipW + 24, 580, cx + p.hipW + 52, 710, cx + p.hipW + 58, 845);
      ctx.quadraticCurveTo(cx, 868, cx - p.hipW - 58, 845);
      ctx.bezierCurveTo(cx - p.hipW - 52, 710, cx - p.hipW - 24, 580, cx - p.waistW - 3, 464);
      ctx.closePath();
      ctx.fill();
      for (let i = -4; i <= 4; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "rgba(0,0,0,0.24)" : "rgba(255,255,255,0.18)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + i * (p.waistW / 5), 480);
        ctx.lineTo(cx + i * ((p.hipW + 44) / 5), 844);
        ctx.stroke();
      }
    } else {
      const botY = bottom.shape === "culotte" ? 835 : 996;
      const hemExtra = bottom.shape === "wide-jeans" || bottom.shape === "wide-pants" || bottom.shape === "culotte" ? 20 : 2;
      const pat = isDenim ? createFabricPattern(ctx, c, "denim") : makeCylGrad(ctx, cx, p.hipW + 18, c, false, isLeather);

      ctx.fillStyle = pat;
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.quadraticCurveTo(cx + p.hipW + 6, 540, cx + p.hipW + 6, 580);
      ctx.lineTo(cx + 56 + hemExtra, botY);
      ctx.lineTo(cx + 11, botY + 4);
      ctx.lineTo(cx, 588);
      ctx.lineTo(cx - 11, botY + 4);
      ctx.lineTo(cx - 56 - hemExtra, botY);
      ctx.lineTo(cx - p.hipW - 6, 580);
      ctx.quadraticCurveTo(cx - p.hipW - 6, 540, cx - p.waistW - 3, 464);
      ctx.closePath();
      ctx.fill();

      const legShade = ctx.createLinearGradient(cx - p.hipW, 0, cx + p.hipW, 0);
      legShade.addColorStop(0, "rgba(0,0,0,0.18)");
      legShade.addColorStop(0.28, isLeather ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.1)");
      legShade.addColorStop(0.5, "rgba(0,0,0,0.1)");
      legShade.addColorStop(0.72, isLeather ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)");
      legShade.addColorStop(1, "rgba(0,0,0,0.2)");
      ctx.fillStyle = legShade;
      ctx.fill();

      if (!isDenim && !isLeather) {
        ctx.strokeStyle = "rgba(0,0,0,0.14)";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(cx - 32, 535);
        ctx.lineTo(cx - 34, botY - 8);
        ctx.moveTo(cx + 32, 535);
        ctx.lineTo(cx + 34, botY - 8);
        ctx.stroke();
      }
      ctx.fillStyle = shadeHex(c, -20);
      ctx.fillRect(cx - p.waistW - 3, 462, (p.waistW + 3) * 2, 18);
      ctx.fillStyle = isLeather ? "#C4CCD6" : "#C5A059";
      ctx.beginPath();
      ctx.arc(cx, 471, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSet(ctx, cx, p, setItem) {
    if (!setItem) return;
    const c = setItem.color;
    ctx.save();
    ctx.shadowColor = "rgba(22,20,18,0.2)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;

    if (setItem.shape === "set-tweed") {
      // Tweed Mini Skirt + Cropped Jacket
      const pat = createFabricPattern(ctx, c, "tweed");
      ctx.fillStyle = pat;
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 468);
      ctx.lineTo(cx + p.waistW + 3, 468);
      ctx.lineTo(cx + p.hipW + 18, 672);
      ctx.quadraticCurveTo(cx, 690, cx - p.hipW - 18, 672);
      ctx.closePath();
      ctx.fill();

      // Cropped jacket
      ctx.beginPath();
      ctx.moveTo(cx - 28, 224);
      ctx.lineTo(cx - p.shW - 4, 254);
      ctx.lineTo(cx - p.shW - 26, 520);
      ctx.lineTo(cx - p.shW - 4, 524);
      ctx.lineTo(cx - p.chestW, 336);
      ctx.lineTo(cx - p.waistW - 6, 462);
      ctx.lineTo(cx + p.waistW + 6, 462);
      ctx.lineTo(cx + p.chestW, 336);
      ctx.lineTo(cx + p.shW + 4, 524);
      ctx.lineTo(cx + p.shW + 26, 520);
      ctx.lineTo(cx + p.shW + 4, 254);
      ctx.lineTo(cx + 28, 224);
      ctx.quadraticCurveTo(cx, 258, cx - 28, 224);
      ctx.closePath();
      ctx.fill();

      // Gold tweed buttons
      [292, 344, 396, 438].forEach((by) => {
        ctx.fillStyle = "#EBD08A";
        ctx.beginPath();
        ctx.arc(cx, by, 4, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      // set-waistcoat: Tailored Vest + Wide Trousers
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 20, c);
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 3, 464);
      ctx.lineTo(cx + p.waistW + 3, 464);
      ctx.lineTo(cx + p.hipW + 6, 580);
      ctx.lineTo(cx + 76, 996);
      ctx.lineTo(cx + 11, 1000);
      ctx.lineTo(cx, 588);
      ctx.lineTo(cx - 11, 1000);
      ctx.lineTo(cx - 76, 996);
      ctx.lineTo(cx - p.hipW - 6, 580);
      ctx.closePath();
      ctx.fill();

      // Waistcoat vest
      ctx.beginPath();
      ctx.moveTo(cx - 42, 232);
      ctx.lineTo(cx - 58, 240);
      ctx.lineTo(cx - p.chestW + 2, 345);
      ctx.lineTo(cx - p.waistW - 5, 472);
      ctx.lineTo(cx, 492);
      ctx.lineTo(cx + p.waistW + 5, 472);
      ctx.lineTo(cx + p.chestW - 2, 345);
      ctx.lineTo(cx + 58, 240);
      ctx.lineTo(cx + 42, 232);
      ctx.lineTo(cx, 294);
      ctx.closePath();
      ctx.fill();

      [330, 382, 434].forEach((by) => {
        ctx.fillStyle = shadeHex(c, -35);
        ctx.beginPath();
        ctx.arc(cx, by, 3.6, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  function drawDress(ctx, cx, p, dress) {
    if (!dress) return;
    const c = dress.color;
    const isKnit = dress.shape === "dress-knit";

    ctx.save();
    ctx.shadowColor = "rgba(22,20,18,0.2)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;

    if (dress.shape === "dress-slip") {
      ctx.strokeStyle = shadeHex(c, -18);
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - 36, 238);
      ctx.lineTo(cx - 34, 304);
      ctx.moveTo(cx + 36, 238);
      ctx.lineTo(cx + 34, 304);
      ctx.stroke();

      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 30, c, true);
      ctx.beginPath();
      ctx.moveTo(cx - 42, 300);
      ctx.quadraticCurveTo(cx, 334, cx + 42, 300);
      ctx.lineTo(cx + p.chestW - 4, 365);
      ctx.bezierCurveTo(cx + p.hipW + 18, 560, cx + p.hipW + 38, 720, cx + p.hipW + 46, 872);
      ctx.quadraticCurveTo(cx, 898, cx - p.hipW - 46, 872);
      ctx.bezierCurveTo(cx - p.hipW - 38, 720, cx - p.hipW - 18, 560, cx - p.chestW + 4, 365);
      ctx.closePath();
      ctx.fill();
    } else if (dress.shape === "dress-romantic") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 54, c, true);
      ctx.beginPath();
      ctx.moveTo(cx - 36, 234);
      ctx.bezierCurveTo(cx - p.shW - 22, 240, cx - p.shW - 28, 326, cx - p.chestW - 4, 344);
      ctx.lineTo(cx - p.waistW - 4, 468);
      ctx.bezierCurveTo(cx - p.hipW - 28, 580, cx - p.hipW - 56, 730, cx - p.hipW - 60, 868);
      ctx.quadraticCurveTo(cx, 898, cx + p.hipW + 60, 868);
      ctx.bezierCurveTo(cx + p.hipW + 56, 730, cx + p.hipW + 28, 580, cx + p.waistW + 4, 468);
      ctx.lineTo(cx + p.chestW + 4, 344);
      ctx.bezierCurveTo(cx + p.shW + 28, 326, cx + p.shW + 22, 240, cx + 36, 234);
      ctx.quadraticCurveTo(cx, 286, cx - 36, 234);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = hexToRgba(shadeHex(c, -28), 0.35);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - p.waistW - 4, 468);
      ctx.quadraticCurveTo(cx, 478, cx + p.waistW + 4, 468);
      ctx.stroke();
    } else if (dress.shape === "dress-sheath") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.hipW + 4, c);
      ctx.beginPath();
      ctx.moveTo(cx - 42, 234);
      ctx.lineTo(cx - 58, 244);
      ctx.lineTo(cx - p.waistW - 4, 468);
      ctx.quadraticCurveTo(cx - p.hipW - 6, 560, cx - p.hipW + 8, 792);
      ctx.quadraticCurveTo(cx, 808, cx + p.hipW - 8, 792);
      ctx.quadraticCurveTo(cx + p.hipW + 6, 560, cx + p.waistW + 4, 468);
      ctx.lineTo(cx + 58, 244);
      ctx.lineTo(cx + 42, 234);
      ctx.quadraticCurveTo(cx, 276, cx - 42, 234);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shadeHex(c, -16);
      ctx.fillRect(cx - p.waistW - 4, 462, (p.waistW + 4) * 2, 12);
    } else if (dress.shape === "dress-wrap") {
      ctx.fillStyle = createFabricPattern(ctx, c, "linen");
      ctx.beginPath();
      ctx.moveTo(cx - 34, 232);
      ctx.lineTo(cx - p.shW - 18, 266);
      ctx.lineTo(cx - p.shW - 26, 355);
      ctx.lineTo(cx - p.chestW - 4, 366);
      ctx.lineTo(cx - p.chestW, 315);
      ctx.lineTo(cx - p.waistW - 4, 474);
      ctx.lineTo(cx - p.hipW - 48, 864);
      ctx.quadraticCurveTo(cx, 892, cx + p.hipW + 48, 864);
      ctx.lineTo(cx + p.waistW + 4, 474);
      ctx.lineTo(cx + p.chestW, 315);
      ctx.lineTo(cx + p.chestW + 4, 366);
      ctx.lineTo(cx + p.shW + 26, 355);
      ctx.lineTo(cx + p.shW + 18, 266);
      ctx.lineTo(cx + 34, 232);
      ctx.lineTo(cx, 365);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = shadeHex(c, -24);
      ctx.fillRect(cx - p.waistW - 4, 464, (p.waistW + 4) * 2, 16);
    } else if (dress.shape === "dress-mini") {
      ctx.fillStyle = createFabricPattern(ctx, c, "linen");
      ctx.beginPath();
      ctx.moveTo(cx - 44, 238);
      ctx.lineTo(cx - 60, 254);
      ctx.lineTo(cx - p.waistW - 5, 470);
      ctx.lineTo(cx - p.hipW - 34, 704);
      ctx.quadraticCurveTo(cx, 728, cx + p.hipW + 34, 704);
      ctx.lineTo(cx + p.waistW + 5, 470);
      ctx.lineTo(cx + 60, 254);
      ctx.lineTo(cx + 44, 238);
      ctx.quadraticCurveTo(cx, 290, cx - 44, 238);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = isKnit ? createFabricPattern(ctx, c, "knit") : makeCylGrad(ctx, cx, p.hipW, c);
      ctx.beginPath();
      ctx.moveTo(cx - 26, 212);
      ctx.lineTo(cx + 26, 212);
      ctx.lineTo(cx + p.shW, 254);
      ctx.lineTo(cx + p.shW + 24, 536);
      ctx.lineTo(cx + p.shW + 6, 540);
      ctx.lineTo(cx + p.chestW, 336);
      ctx.lineTo(cx + p.waistW, 470);
      ctx.lineTo(cx + p.hipW + 12, 870);
      ctx.quadraticCurveTo(cx, 886, cx - p.hipW - 12, 870);
      ctx.lineTo(cx - p.waistW, 470);
      ctx.lineTo(cx - p.chestW, 336);
      ctx.lineTo(cx - p.shW - 6, 540);
      ctx.lineTo(cx - p.shW - 24, 536);
      ctx.lineTo(cx - p.shW, 254);
      ctx.closePath();
      ctx.fill();
    }

    ctx.restore();
  }

  function drawTop(ctx, cx, p, top) {
    if (!top) return;
    const c = top.color;
    const isSilk = top.shape === "blouse" || top.shape === "puff-blouse";
    const isKnit = top.shape === "turtleneck" || top.shape === "striped-knit" || top.shape === "cropped";

    ctx.save();
    ctx.shadowColor = "rgba(22,20,18,0.16)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;

    if (top.shape === "cropped") {
      ctx.fillStyle = createFabricPattern(ctx, c, "knit");
      ctx.beginPath();
      ctx.moveTo(cx - 32, 224);
      ctx.quadraticCurveTo(cx, 254, cx + 32, 224);
      ctx.lineTo(cx + p.shW + 4, 254);
      ctx.lineTo(cx + p.shW + 24, 332);
      ctx.lineTo(cx + p.shW - 2, 348);
      ctx.lineTo(cx + p.chestW, 326);
      ctx.lineTo(cx + p.waistW + 3, 424);
      ctx.quadraticCurveTo(cx, 434, cx - p.waistW - 3, 424);
      ctx.lineTo(cx - p.chestW, 326);
      ctx.lineTo(cx - p.shW + 2, 348);
      ctx.lineTo(cx - p.shW - 24, 332);
      ctx.lineTo(cx - p.shW - 4, 254);
      ctx.closePath();
      ctx.fill();
    } else if (top.shape === "puff-blouse") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.shW + 28, c, true);
      ctx.beginPath();
      ctx.moveTo(cx - 38, 228);
      ctx.bezierCurveTo(cx - p.shW - 28, 228, cx - p.shW - 30, 338, cx - p.chestW - 4, 356);
      ctx.lineTo(cx - p.waistW - 5, 474);
      ctx.quadraticCurveTo(cx, 486, cx + p.waistW + 5, 474);
      ctx.lineTo(cx + p.chestW + 4, 356);
      ctx.bezierCurveTo(cx + p.shW + 30, 338, cx + p.shW + 28, 228, cx + 38, 228);
      ctx.quadraticCurveTo(cx + 16, 268, cx, 256);
      ctx.quadraticCurveTo(cx - 16, 268, cx - 38, 228);
      ctx.closePath();
      ctx.fill();
    } else if (top.shape === "tank") {
      ctx.fillStyle = createFabricPattern(ctx, c, "knit");
      ctx.beginPath();
      ctx.moveTo(cx - 40, 232);
      ctx.quadraticCurveTo(cx, 264, cx + 40, 232);
      ctx.lineTo(cx + 56, 240);
      ctx.lineTo(cx + p.chestW - 2, 345);
      ctx.lineTo(cx + p.waistW + 4, 474);
      ctx.quadraticCurveTo(cx, 484, cx - p.waistW - 4, 474);
      ctx.lineTo(cx - p.chestW + 2, 345);
      ctx.lineTo(cx - 56, 240);
      ctx.closePath();
      ctx.fill();
    } else if (top.shape === "corset") {
      ctx.strokeStyle = shadeHex(c, -22);
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(cx - 40, 236);
      ctx.lineTo(cx - 42, 298);
      ctx.moveTo(cx + 40, 236);
      ctx.lineTo(cx + 42, 298);
      ctx.stroke();

      ctx.fillStyle = makeCylGrad(ctx, cx, p.chestW, c, true);
      ctx.beginPath();
      ctx.moveTo(cx - 54, 292);
      ctx.quadraticCurveTo(cx - 22, 316, cx, 298);
      ctx.quadraticCurveTo(cx + 22, 316, cx + 54, 292);
      ctx.lineTo(cx + p.waistW + 4, 472);
      ctx.quadraticCurveTo(cx, 492, cx - p.waistW - 4, 472);
      ctx.closePath();
      ctx.fill();
    } else if (top.shape === "tee") {
      ctx.fillStyle = makeCylGrad(ctx, cx, p.shW + 20, c);
      ctx.beginPath();
      ctx.moveTo(cx - 32, 224);
      ctx.quadraticCurveTo(cx, 254, cx + 32, 224);
      ctx.lineTo(cx + p.shW + 4, 254);
      ctx.lineTo(cx + p.shW + 24, 334);
      ctx.lineTo(cx + p.shW - 2, 352);
      ctx.lineTo(cx + p.chestW, 330);
      ctx.lineTo(cx + p.waistW + 5, 476);
      ctx.quadraticCurveTo(cx, 486, cx - p.waistW - 5, 476);
      ctx.lineTo(cx - p.chestW, 330);
      ctx.lineTo(cx - p.shW + 2, 352);
      ctx.lineTo(cx - p.shW - 24, 334);
      ctx.lineTo(cx - p.shW - 4, 254);
      ctx.closePath();
      ctx.fill();
    } else {
      const pat =
        top.shape === "striped-knit"
          ? createFabricPattern(ctx, c, "breton")
          : isKnit
          ? createFabricPattern(ctx, c, "knit")
          : top.shape === "shirt"
          ? createFabricPattern(ctx, c, "linen")
          : makeCylGrad(ctx, cx, p.shW + 26, c, isSilk);

      ctx.fillStyle = pat;
      ctx.beginPath();
      ctx.moveTo(cx - 26, 214);
      ctx.lineTo(cx + 26, 214);
      ctx.lineTo(cx + p.shW + 2, 254);
      ctx.lineTo(cx + p.shW + 24, 536);
      ctx.lineTo(cx + p.shW + 6, 540);
      ctx.lineTo(cx + p.chestW, 336);
      ctx.lineTo(cx + p.waistW + 6, 480);
      ctx.quadraticCurveTo(cx, 490, cx - p.waistW - 6, 480);
      ctx.lineTo(cx - p.chestW, 336);
      ctx.lineTo(cx - p.shW - 6, 540);
      ctx.lineTo(cx - p.shW - 24, 536);
      ctx.lineTo(cx - p.shW - 2, 254);
      ctx.closePath();
      ctx.fill();

      const g = ctx.createLinearGradient(cx - p.shW, 0, cx + p.shW, 0);
      g.addColorStop(0, "rgba(0,0,0,0.16)");
      g.addColorStop(0.35, "rgba(255,255,255,0.14)");
      g.addColorStop(1, "rgba(0,0,0,0.2)");
      ctx.fillStyle = g;
      ctx.fill();

      if (top.shape === "turtleneck") {
        ctx.fillStyle = shadeHex(c, 8);
        ctx.beginPath();
        ctx.roundRect(cx - 24, 198, 48, 28, 8);
        ctx.fill();
      } else if (top.shape === "blouse" || top.shape === "shirt" || top.shape === "polo") {
        ctx.fillStyle = shadeHex(c, 10);
        ctx.beginPath();
        ctx.moveTo(cx - 26, 214);
        ctx.lineTo(cx, 260);
        ctx.lineTo(cx - 38, 256);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 26, 214);
        ctx.lineTo(cx, 260);
        ctx.lineTo(cx + 38, 256);
        ctx.closePath();
        ctx.fill();

        [288, 334, 380, 426].forEach((by) => {
          ctx.fillStyle = shadeHex(c, -26);
          ctx.beginPath();
          ctx.arc(cx, by, 3, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    }

    ctx.restore();
  }

  function drawOuter(ctx, cx, p, outer) {
    if (!outer) return;
    const c = outer.color;
    const dark = shadeHex(c, -28);
    const light = shadeHex(c, 18);

    ctx.save();
    ctx.shadowColor = "rgba(18,16,14,0.32)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 6;

    const hemY = outer.shape === "trench" ? 804 : outer.shape === "blazer" ? 592 : 504;
    const pat = createFabricPattern(ctx, c, "wool");

    ctx.fillStyle = pat;
    ctx.beginPath();
    ctx.moveTo(cx - 30, 216);
    ctx.lineTo(cx - p.shW - 4, 252);
    ctx.lineTo(cx - p.shW - 26, 536);
    ctx.lineTo(cx - p.shW - 6, 540);
    ctx.lineTo(cx - p.chestW - 2, 338);
    ctx.lineTo(cx - p.hipW - 4, hemY);
    ctx.lineTo(cx - 14, hemY);
    ctx.lineTo(cx - 18, 330);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 30, 216);
    ctx.lineTo(cx + p.shW + 4, 252);
    ctx.lineTo(cx + p.shW + 26, 536);
    ctx.lineTo(cx + p.shW + 6, 540);
    ctx.lineTo(cx + p.chestW + 2, 338);
    ctx.lineTo(cx + p.hipW + 4, hemY);
    ctx.lineTo(cx + 14, hemY);
    ctx.lineTo(cx + 18, 330);
    ctx.closePath();
    ctx.fill();

    const ov = ctx.createLinearGradient(cx - p.shW - 26, 0, cx + p.shW + 26, 0);
    ov.addColorStop(0, "rgba(0,0,0,0.2)");
    ov.addColorStop(0.32, "rgba(255,255,255,0.14)");
    ov.addColorStop(1, "rgba(0,0,0,0.24)");
    ctx.fillStyle = ov;
    ctx.fill();

    if (outer.shape === "blazer" || outer.shape === "trench") {
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.moveTo(cx - 30, 216);
      ctx.lineTo(cx - 18, 338);
      ctx.lineTo(cx - 52, 304);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(cx + 30, 216);
      ctx.lineTo(cx + 18, 338);
      ctx.lineTo(cx + 52, 304);
      ctx.closePath();
      ctx.fill();
    }

    if (outer.shape === "trench") {
      ctx.fillStyle = dark;
      ctx.fillRect(cx - p.waistW - 8, 456, (p.waistW + 8) * 2, 14);
      ctx.strokeStyle = "#5B4024";
      ctx.lineWidth = 3.5;
      ctx.strokeRect(cx - 11, 452, 22, 22);
    }

    ctx.restore();
  }

  function drawAccessory(ctx, cx, p, acc) {
    if (!acc) return;
    ctx.save();
    ctx.shadowColor = "rgba(20,18,16,0.24)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    if (acc.shape === "earrings") {
      ctx.strokeStyle = "#D4DCE6";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx - p.jawW - 3, 152, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + p.jawW + 3, 152, 9, 0, Math.PI * 2);
      ctx.stroke();
    } else if (acc.shape === "scarf") {
      ctx.fillStyle = "#234582";
      ctx.beginPath();
      ctx.moveTo(cx - 30, 214);
      ctx.quadraticCurveTo(cx, 248, cx + 30, 214);
      ctx.lineTo(cx + 22, 254);
      ctx.quadraticCurveTo(cx, 272, cx - 22, 254);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#DE5E4A";
      ctx.beginPath();
      ctx.moveTo(cx - 12, 246);
      ctx.lineTo(cx - 28, 338);
      ctx.lineTo(cx - 6, 346);
      ctx.lineTo(cx + 6, 252);
      ctx.closePath();
      ctx.fill();
    } else if (acc.shape === "watch") {
      ctx.fillStyle = "#5B341A";
      ctx.fillRect(cx - p.shW - 22, 520, 15, 9);
      ctx.fillStyle = "#D0D7E0";
      ctx.beginPath();
      ctx.arc(cx - p.shW - 14, 524, 6, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.strokeStyle = "#D8B362";
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(cx - 38, 238);
      ctx.lineTo(cx + p.hipW + 4, 520);
      ctx.stroke();
      ctx.setLineDash([]);

      const bx = cx + p.hipW - 16;
      const by = 516;
      ctx.fillStyle = makeCylGrad(ctx, bx + 30, 30, acc.color, false, true);
      ctx.beginPath();
      ctx.roundRect(bx, by, 62, 48, 9);
      ctx.fill();
      ctx.fillStyle = shadeHex(acc.color, 18);
      ctx.beginPath();
      ctx.roundRect(bx, by, 62, 24, [9, 9, 14, 14]);
      ctx.fill();
      ctx.fillStyle = "#E8C778";
      ctx.fillRect(bx + 24, by + 18, 14, 9);
    }

    ctx.restore();
  }

  function drawHairStrand(ctx, x0, y0, cx1, cy1, cx2, cy2, x1, y1, width, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(cx1, cy1, cx2, cy2, x1, y1);
    ctx.stroke();
    ctx.restore();
  }

  function drawHairBack(ctx, cx, p, hairId) {
    const deep = "#17100D";
    const base = "#2A1D16";
    const warm = "#463125";
    const mecha = "#6E4E3B";
    const shine = "#8E6B55";

    ctx.save();

    if (hairId === "longo-risca-central") {
      // Massa fluida atrás dos ombros e busto
      const g = ctx.createLinearGradient(cx - 64, 90, cx + 64, 300);
      g.addColorStop(0, deep);
      g.addColorStop(0.35, base);
      g.addColorStop(0.6, warm);
      g.addColorStop(1, deep);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - p.jawW - 14, 118);
      ctx.bezierCurveTo(cx - p.jawW - 22, 190, cx - 58, 250, cx - 56, 308);
      ctx.quadraticCurveTo(cx - 28, 322, cx, 316);
      ctx.quadraticCurveTo(cx + 28, 322, cx + 56, 308);
      ctx.bezierCurveTo(cx + 58, 250, cx + p.jawW + 22, 190, cx + p.jawW + 14, 118);
      ctx.closePath();
      ctx.fill();

      // Fios individuais e mechas iluminadas com caimento suave e pontas desfiadas
      for (let i = -5; i <= 5; i++) {
        const sx = cx + i * 9;
        const col = Math.abs(i) % 2 === 1 ? mecha : warm;
        drawHairStrand(ctx, sx, 130, sx - 6, 200, sx - 10, 260, sx - 8, 314, 2.4, col, 0.56);
        drawHairStrand(ctx, sx + 3, 135, sx - 2, 205, sx - 5, 265, sx - 3, 308, 1.4, shine, 0.32);
      }
      // Pontas finas soltas para acabamento natural
      [-48, -36, -22, 22, 36, 48].forEach((dx) => {
        drawHairStrand(ctx, cx + dx, 275, cx + dx * 1.05, 296, cx + dx * 1.08, 312, cx + dx * 1.02, 324, 1.6, base, 0.72);
      });
    } else if (hairId === "beach-waves" || hairId === "curtain-bangs") {
      const lenY = hairId === "beach-waves" ? 296 : 254;
      const g = ctx.createLinearGradient(cx - 64, 90, cx + 64, lenY);
      g.addColorStop(0, deep);
      g.addColorStop(0.4, base);
      g.addColorStop(0.75, warm);
      g.addColorStop(1, deep);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - p.jawW - 14, 116);
      ctx.bezierCurveTo(cx - p.jawW - 26, 175, cx - 64, 215, cx - 54, lenY);
      ctx.quadraticCurveTo(cx, lenY + 14, cx + 54, lenY);
      ctx.bezierCurveTo(cx + 64, 215, cx + p.jawW + 26, 175, cx + p.jawW + 14, 116);
      ctx.closePath();
      ctx.fill();

      // Ondas em S com brilho de mechas naturais
      for (let i = -4; i <= 4; i++) {
        const x = cx + i * 11;
        const amp = i < 0 ? -9 : 9;
        drawHairStrand(ctx, x, 132, x + amp, 180, x - amp, 226, x + amp * 0.6, lenY - 4, 3.2, i % 2 === 0 ? mecha : warm, 0.55);
        drawHairStrand(ctx, x + 2, 138, x + amp + 2, 184, x - amp + 2, 228, x + amp * 0.5, lenY - 8, 1.5, shine, 0.32);
      }
    } else if (hairId === "sleek-bob") {
      const g = ctx.createLinearGradient(cx - 46, 100, cx + 46, 205);
      g.addColorStop(0, deep);
      g.addColorStop(0.45, warm);
      g.addColorStop(1, deep);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - p.jawW - 12, 112);
      ctx.bezierCurveTo(cx - p.jawW - 18, 154, cx - p.jawW - 16, 188, cx - p.jawW - 4, 200);
      ctx.quadraticCurveTo(cx, 208, cx + p.jawW + 4, 200);
      ctx.bezierCurveTo(cx + p.jawW + 16, 188, cx + p.jawW + 18, 154, cx + p.jawW + 12, 112);
      ctx.closePath();
      ctx.fill();
    } else if (hairId === "coque-baixo") {
      // Coque baixo polido na nuca
      const bunGrad = ctx.createRadialGradient(cx - 4, 176, 3, cx, 180, 22);
      bunGrad.addColorStop(0, mecha);
      bunGrad.addColorStop(0.5, base);
      bunGrad.addColorStop(1, deep);
      ctx.fillStyle = bunGrad;
      ctx.beginPath();
      ctx.ellipse(cx, 180, 21, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      drawHairStrand(ctx, cx - 14, 176, cx - 4, 169, cx + 6, 171, cx + 14, 178, 2, shine, 0.4);
    } else if (hairId === "afro-puff") {
      // Coque Afro Puff orgânico com micro-textura crespa e luz suave no topo
      for (let i = 0; i < 64; i++) {
        const ang = (i / 64) * Math.PI * 2;
        const rad = 18 + (i % 5) * 4.5;
        const px = cx + Math.cos(ang) * rad * 1.12;
        const py = 54 + Math.sin(ang) * rad * 0.88;
        ctx.fillStyle = i % 4 === 0 ? warm : i % 2 === 0 ? base : deep;
        ctx.beginPath();
        ctx.arc(px, py, 6.5 + (i % 3) * 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
      const glow = ctx.createRadialGradient(cx - 10, 40, 4, cx, 50, 34);
      glow.addColorStop(0, hexToRgba(shine, 0.32));
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, 50, 34, 0, Math.PI * 2);
      ctx.fill();
    } else if (hairId === "black-power") {
      // Halo volumoso e leve com dezenas de cachos crespos em camadas
      for (let layer = 0; layer < 2; layer++) {
        const count = layer === 0 ? 54 : 38;
        for (let i = 0; i < count; i++) {
          const ang = Math.PI * 0.84 + (i / (count - 1)) * Math.PI * 1.32;
          const rad = (layer === 0 ? 48 : 36) + (i % 4) * 3.5;
          const px = cx + Math.cos(ang) * rad;
          const py = 114 + Math.sin(ang) * rad * 0.92;
          ctx.fillStyle = layer === 1 && i % 3 === 0 ? mecha : i % 2 === 0 ? base : deep;
          ctx.beginPath();
          ctx.arc(px, py, 9 + (i % 3) * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      const rim = ctx.createRadialGradient(cx - 14, 70, 6, cx, 96, 56);
      rim.addColorStop(0, hexToRgba(shine, 0.25));
      rim.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, 96, 56, 0, Math.PI * 2);
      ctx.fill();
    } else if (hairId === "box-braids") {
      // Tranças caindo atrás dos ombros
      [-46, -38, -30, -22, 22, 30, 38, 46].forEach((dx, idx) => {
        const xEnd = cx + dx * 1.24;
        drawHairStrand(ctx, cx + dx * 0.65, 96, cx + dx * 1.05, 175, xEnd, 235, xEnd, 296, 5.2, idx % 2 === 0 ? deep : base, 0.98);
        drawHairStrand(ctx, cx + dx * 0.65 + 1, 100, cx + dx * 1.05 + 1, 178, xEnd + 1, 235, xEnd + 1, 292, 1.8, mecha, 0.45);
      });
    } else if (hairId === "cachos-definidos") {
      // Camadas volumosas de cachos atrás das orelhas e ombros
      for (let side = -1; side <= 1; side += 2) {
        for (let row = 0; row < 10; row++) {
          const y = 94 + row * 17;
          const x = cx + side * (p.jawW + 10 + Math.sin(row * 0.8) * 9);
          ctx.fillStyle = row % 3 === 0 ? warm : row % 2 === 0 ? base : deep;
          ctx.beginPath();
          ctx.arc(x, y, 10.5, 0, Math.PI * 2);
          ctx.fill();
          drawHairStrand(ctx, x - side * 4, y - 5, x + side * 6, y, x - side * 3, y + 6, x + side * 4, y + 10, 2, mecha, 0.55);
        }
      }
    } else if (hairId === "coque-abacaxi") {
      for (let i = 0; i < 28; i++) {
        const ang = (i / 28) * Math.PI * 2;
        const rad = 16 + (i % 4) * 4;
        ctx.fillStyle = i % 3 === 0 ? warm : i % 2 === 0 ? base : deep;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * rad * 1.2, 58 + Math.sin(ang) * rad * 0.78, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawHairFront(ctx, cx, p, hairId) {
    const deep = "#17100D";
    const base = "#2A1D16";
    const warm = "#463125";
    const mecha = "#6E4E3B";
    const shine = "#9C7860";

    ctx.save();

    if (hairId === "nago-fade" || hairId === "nudred-fade") {
      ctx.fillStyle = deep;
      ctx.beginPath();
      ctx.moveTo(cx - p.jawW, 108);
      ctx.bezierCurveTo(cx - p.jawW, 74, cx + p.jawW, 74, cx + p.jawW, 108);
      ctx.quadraticCurveTo(cx, 96, cx - p.jawW, 108);
      ctx.fill();
      if (hairId === "nago-fade") {
        [-12, -4, 4, 12].forEach((dx) => {
          drawHairStrand(ctx, cx + dx, 76, cx + dx, 88, cx + dx, 96, cx + dx, 104, 3, mecha, 0.75);
        });
      } else {
        for (let i = 0; i < 20; i++) {
          ctx.fillStyle = i % 2 === 0 ? warm : deep;
          ctx.beginPath();
          ctx.arc(cx - 21 + (i % 6) * 8.2, 76 + Math.floor(i / 6) * 7.5, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

    if (hairId === "undercut-cacheado" || hairId === "messy-ondulado" || hairId === "pompadour-social") {
      const g = ctx.createLinearGradient(cx - p.jawW, 65, cx + p.jawW, 110);
      g.addColorStop(0, deep);
      g.addColorStop(0.45, warm);
      g.addColorStop(1, deep);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - p.jawW, 110);
      ctx.bezierCurveTo(cx - p.jawW - 6, 66, cx + p.jawW + 6, 58, cx + p.jawW, 110);
      ctx.quadraticCurveTo(cx, 94, cx - p.jawW, 110);
      ctx.fill();
      drawHairStrand(ctx, cx - 18, 86, cx - 4, 72, cx + 10, 74, cx + 22, 88, 2.5, shine, 0.45);
      ctx.restore();
      return;
    }

    // Sombra suave da raiz na testa (elimina efeito de capacete colado)
    ctx.strokeStyle = "rgba(23,16,13,0.16)";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(cx - p.jawW + 3, 105);
    ctx.quadraticCurveTo(cx, 92, cx + p.jawW - 3, 105);
    ctx.stroke();

    // Coroa superior com volume natural acima do crânio (cobrindo suavemente sem parecer capacete)
    const crownGrad = ctx.createLinearGradient(cx - p.jawW, 64, cx + p.jawW, 118);
    crownGrad.addColorStop(0, deep);
    crownGrad.addColorStop(0.32, warm);
    crownGrad.addColorStop(0.55, base);
    crownGrad.addColorStop(1, deep);

    ctx.fillStyle = crownGrad;
    ctx.beginPath();
    ctx.moveTo(cx - p.jawW - 3, 118);
    ctx.bezierCurveTo(cx - p.jawW - 6, 62, cx + p.jawW + 6, 62, cx + p.jawW + 3, 118);
    ctx.quadraticCurveTo(cx + 12, 93, cx, 98);
    ctx.quadraticCurveTo(cx - 12, 93, cx - p.jawW - 3, 118);
    ctx.closePath();
    ctx.fill();

    // Brilho natural no topo da cabeça (halo de luz e fios soltos)
    drawHairStrand(ctx, cx - 21, 84, cx - 10, 74, cx - 2, 75, cx - 1, 87, 2.5, shine, 0.48);
    drawHairStrand(ctx, cx + 2, 86, cx + 10, 75, cx + 17, 76, cx + 22, 85, 2.2, shine, 0.38);
    drawHairStrand(ctx, cx - 14, 77, cx - 4, 71, cx + 6, 71, cx + 16, 78, 1.3, mecha, 0.45);

    if (hairId === "longo-risca-central") {
      // Risca central suave e mechas delicadas emoldurando o rosto
      ctx.strokeStyle = "rgba(245,225,205,0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(cx, 78);
      ctx.lineTo(cx, 99);
      ctx.stroke();

      [-1, 1].forEach((dir) => {
        drawHairStrand(ctx, cx + dir * 3, 86, cx + dir * (p.jawW + 3), 104, cx + dir * (p.jawW + 5), 146, cx + dir * (p.jawW + 2), 192, 5.2, base, 0.96);
        drawHairStrand(ctx, cx + dir * 6, 88, cx + dir * (p.jawW + 2), 108, cx + dir * (p.jawW + 3), 148, cx + dir * (p.jawW - 1), 186, 2.1, mecha, 0.65);
        drawHairStrand(ctx, cx + dir * (p.jawW - 1), 114, cx + dir * (p.jawW + 2), 138, cx + dir * (p.jawW - 2), 160, cx + dir * (p.jawW - 4), 178, 1.3, shine, 0.48);
      });
    } else if (hairId === "beach-waves" || hairId === "curtain-bangs") {
      // Franja cortina (Curtain Bangs) com movimento leve e mechas soltas
      [-1, 1].forEach((dir) => {
        drawHairStrand(ctx, cx + dir * 2, 84, cx + dir * 16, 102, cx + dir * (p.jawW + 4), 124, cx + dir * (p.jawW + 5), 154, 6.2, base, 0.95);
        drawHairStrand(ctx, cx + dir * 4, 86, cx + dir * 18, 104, cx + dir * (p.jawW + 3), 126, cx + dir * (p.jawW + 2), 150, 2.4, mecha, 0.65);
        drawHairStrand(ctx, cx + dir * (p.jawW + 2), 124, cx + dir * (p.jawW + 8), 154, cx + dir * (p.jawW - 2), 182, cx + dir * (p.jawW + 3), 210, 3.6, warm, 0.82);
        drawHairStrand(ctx, cx + dir * (p.jawW + 4), 130, cx + dir * (p.jawW + 6), 158, cx + dir * (p.jawW - 1), 184, cx + dir * (p.jawW + 2), 205, 1.4, shine, 0.45);
      });
    } else if (hairId === "sleek-bob") {
      // Risca lateral moderna com mecha polida caindo suavemente de um lado
      drawHairStrand(ctx, cx - 8, 84, cx - p.jawW - 4, 106, cx - p.jawW - 7, 148, cx - p.jawW - 3, 188, 6, base, 0.96);
      drawHairStrand(ctx, cx - 6, 86, cx - p.jawW - 2, 110, cx - p.jawW - 4, 148, cx - p.jawW - 1, 184, 2.2, shine, 0.5);
      drawHairStrand(ctx, cx + 6, 86, cx + p.jawW + 1, 104, cx + p.jawW + 4, 132, cx + p.jawW + 2, 162, 4.4, deep, 0.9);
    } else if (hairId === "coque-baixo" || hairId === "afro-puff" || hairId === "coque-abacaxi") {
      // Fios delicados na têmpora (baby hair / mechas finas soltas)
      [-1, 1].forEach((dir) => {
        drawHairStrand(ctx, cx + dir * (p.jawW - 2), 108, cx + dir * (p.jawW + 3), 126, cx + dir * (p.jawW - 1), 140, cx + dir * (p.jawW - 3), 154, 1.8, warm, 0.72);
        if (hairId === "coque-abacaxi") {
          drawHairStrand(ctx, cx + dir * (p.jawW - 1), 106, cx + dir * (p.jawW + 6), 124, cx + dir * (p.jawW - 2), 138, cx + dir * (p.jawW + 2), 152, 2.4, mecha, 0.68);
        }
      });
    } else if (hairId === "box-braids") {
      // Divisões no couro cabeludo + duas tranças finas na frente sobre os ombros
      [-12, 0, 12].forEach((dx) => {
        ctx.strokeStyle = "rgba(240,215,195,0.28)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx + dx, 78);
        ctx.lineTo(cx + dx * 1.2, 98);
        ctx.stroke();
      });
      [-1, 1].forEach((dir) => {
        drawHairStrand(ctx, cx + dir * 24, 96, cx + dir * 32, 150, cx + dir * 34, 210, cx + dir * 30, 268, 4.4, deep, 0.96);
        drawHairStrand(ctx, cx + dir * 24 + 1, 98, cx + dir * 32 + 1, 150, cx + dir * 34 + 1, 210, cx + dir * 30 + 1, 265, 1.5, mecha, 0.55);
      });
    } else if (hairId === "cachos-definidos") {
      [-1, 1].forEach((dir) => {
        drawHairStrand(ctx, cx + dir * 6, 86, cx + dir * (p.jawW + 8), 112, cx + dir * (p.jawW - 2), 142, cx + dir * (p.jawW + 6), 174, 4.5, base, 0.92);
        drawHairStrand(ctx, cx + dir * 8, 90, cx + dir * (p.jawW + 6), 116, cx + dir * (p.jawW - 1), 144, cx + dir * (p.jawW + 4), 170, 2, mecha, 0.6);
      });
    }

    ctx.restore();
  }

  global.renderRealisticMannequin = function (canvas, opts) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;

    const { skin, gender, look, hairId } = opts;
    const p = getProportions(gender);
    const { set, dress, top, bottom, outer, shoe, accessory } = look.pieces;

    const refShape = set ? set.shape : dress ? dress.shape : bottom ? bottom.shape : "pants";
    const legsMode =
      refShape.startsWith("shorts") ||
      refShape === "skort" ||
      refShape === "flare-skirt" ||
      refShape === "set-tweed" ||
      refShape === "dress-mini"
        ? "full"
        : refShape === "midi-skirt" ||
          refShape === "pencil-skirt" ||
          refShape === "culotte" ||
          refShape.startsWith("dress-")
        ? "midi"
        : "ankle";

    ctx.clearRect(0, 0, w, h);
    drawStudioBackdrop(ctx, w, h);
    drawHairBack(ctx, cx, p, hairId);
    drawSkinBody(ctx, cx, p, skin, legsMode);
    drawShoes(ctx, cx, shoe);

    if (set) {
      drawSet(ctx, cx, p, set);
    } else if (dress) {
      drawDress(ctx, cx, p, dress);
    } else {
      drawBottom(ctx, cx, p, bottom);
      drawTop(ctx, cx, p, top);
    }

    drawOuter(ctx, cx, p, outer);
    drawAccessory(ctx, cx, p, accessory);
    drawHairFront(ctx, cx, p, hairId);
  };
})(window);
