
function crearIlustracionEjercicio(movimiento, nombre) {
  const grupo = (document.getElementById("detalle-categoria")?.textContent || "").trim().toLowerCase();
  const K = "#1b2030", PIEL = "#f2cdb6", SHORT = "#1f2f5c", ROJO = "#e5495b", GRIS = "#3b3e46", BANCO = "#9ea3aa";

  const ruta = (a) => {
    let s = `M${a[0]} ${a[1]}`;
    for (let i = 2; i < a.length; i += 2) s += ` L${a[i]} ${a[i + 1]}`;
    return s;
  };
  const miembro = (a, w = 14, c = PIEL) =>
    `<path d="${ruta(a)}" fill="none" stroke="${K}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${ruta(a)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cabeza = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="17" fill="${PIEL}" stroke="${K}" stroke-width="2.5"/>` +
    `<path d="M${x - 17} ${y - 3}q1-17 17-17t17 17q-9-9-17-9t-17 9z" fill="#2b2f3d" stroke="${K}" stroke-width="2"/>`;
  const sombra = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="8" fill="#dcdcdc"/>`;
  const zapato = (x, y) => `<ellipse cx="${x + 5}" cy="${y + 3}" rx="13" ry="6" fill="#f6f6f6" stroke="${K}" stroke-width="2.5"/>`;
  const marca = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${ROJO}" opacity=".85"/>`;
  const placa = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${GRIS}" stroke="${K}" stroke-width="2.5"/>`;
  const mancuerna = (x, y) =>
    `<path d="M${x - 13} ${y}H${x + 13}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` +
    placa(x - 22, y - 11, 10, 22) + placa(x + 12, y - 11, 10, 22);
  const barra = (x1, x2, y) =>
    `<path d="M${x1 - 16} ${y}H${x2 + 16}" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` +
    placa(x1 - 28, y - 14, 10, 28) + placa(x2 + 18, y - 14, 10, 28);
  const zapatoPar = (a, b) => zapato(a[a.length - 2], a[a.length - 1]) + zapato(b[b.length - 2], b[b.length - 1]);

  /* ---------- Figura de pie ---------- */
  const POSES = {
    piernas: [[[166, 98, 150, 128, 148, 158], [214, 98, 230, 128, 232, 158]], [[166, 98, 150, 128, 148, 158], [214, 98, 230, 128, 232, 158]]],
    elevacion: [[[166, 98, 150, 132, 148, 166], [214, 98, 230, 132, 232, 166]], [[166, 98, 128, 100, 98, 98], [214, 98, 252, 100, 282, 98]]],
    press: [[[166, 98, 138, 108, 146, 78], [214, 98, 242, 108, 234, 78]], [[166, 98, 150, 52, 152, 12], [214, 98, 230, 52, 228, 12]]],
    tiron: [[[166, 98, 150, 60, 146, 22], [214, 98, 230, 60, 234, 22]], [[166, 98, 136, 112, 150, 84], [214, 98, 244, 112, 230, 84]]],
    bisagra: [[[166, 98 + 30, 160, 162, 160, 196], [214, 98 + 30, 220, 162, 220, 196]], [[166, 98, 160, 132, 160, 166], [214, 98, 220, 132, 220, 166]]],
    giro: [[[166, 98, 190, 128, 232, 150], [214, 98, 226, 126, 232, 150]], [[166, 98, 150, 128, 148, 150], [214, 98, 190, 126, 148, 150]]],
    carrera: [[[166, 98, 140, 114, 152, 136], [214, 98, 244, 92, 230, 70]], [[166, 98, 142, 92, 152, 70], [214, 98, 240, 114, 230, 136]]],
    salto: [[[166, 98, 152, 132, 150, 166], [214, 98, 228, 132, 230, 166]], [[166, 98, 140, 60, 128, 22], [214, 98, 240, 60, 252, 22]]]
  };

  function dePie(final) {
    const k = POSES[movimiento] ? movimiento : "carrera";
    const [a1, a2] = POSES[k][final ? 1 : 0];
    let l1 = [178, 198, 172, 230, 170, 254], l2 = [202, 198, 208, 230, 210, 254], dy = 0;
    if (k === "salto" && final) { l1 = [178, 184, 150, 214, 134, 238]; l2 = [202, 184, 230, 214, 248, 238]; dy = -14; }
    if (k === "carrera") {
      if (!final) { l1 = [178, 198, 152, 222, 160, 252]; l2 = [202, 198, 226, 224, 240, 242]; }
      else { l1 = [178, 198, 150, 224, 138, 244]; l2 = [202, 198, 228, 222, 222, 252]; }
    }
    if (k === "piernas" && final) {
      l1 = [178, 198, 151, 210, 158, 232, 145, 251];
      l2 = [202, 198, 229, 210, 221, 232, 235, 251];
    }
    if (k === "bisagra" && !final) { dy = 30; l1 = [178, 228, 156, 242, 172, 254]; l2 = [202, 228, 224, 242, 208, 254]; }

    let resalte = "";
    if (grupo === "pecho") resalte = marca(177, 116, 11, 8) + marca(203, 116, 11, 8);
    else if (grupo === "espalda") resalte = marca(168, 124, 6, 18) + marca(212, 124, 6, 18) + marca(190, 94, 12, 5);
    else if (grupo === "hombros") resalte = marca(162, 99, 9, 9) + marca(218, 99, 9, 9);
    else if (grupo === "core") resalte = marca(190, 140, 12, 22);

    const resaltePiernas = grupo === "piernas"
      ? marca(177, 190, 9, 16) + marca(203, 190, 9, 16)
      : "";

    let equipo = "";
    if (k === "press" || k === "elevacion") equipo = mancuerna(a1[4], a1[5]) + mancuerna(a2[4], a2[5]);
    else if (k === "tiron" || k === "bisagra") equipo = barra(a1[4], a2[4], a1[5]);

    const piernasCardio = grupo === "cardio" ? marca(l1[2], l1[3] + 4, 7, 12) + marca(l2[2], l2[3] + 4, 7, 12) : "";

    return sombra(190, 262, 72) +
      miembro(l1, 15) + miembro(l2, 15) + piernasCardio + zapatoPar(l1, l2) +
      `<g transform="translate(0 ${dy})">` +
      `<path d="M160 96Q190 84 220 96L212 178H168Z" fill="${PIEL}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>` +
      resalte +
      `<path d="M166 166H214L222 214H196L190 192L184 214H158Z" fill="${SHORT}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>` +
      resaltePiernas +
      miembro(a1, 11) + miembro(a2, 11) + cabeza(190, 62) + equipo +
      `</g>`;
  }

  /* ---------- Tumbado en banco (pecho) ---------- */
  function enBanco(final) {
    const brazo = final ? [116, 146, 116, 100, 116, 58] : [116, 146, 140, 136, 118, 112];
    const equipo = /mancuerna|Aperturas con|Pullover/i.test(nombre) || /mancuernas/i.test(nombre)
      ? mancuerna(brazo[4], brazo[5]) : barra(brazo[4] - 18, brazo[4] + 18, brazo[5]);
    return sombra(165, 266, 110) +
      `<rect x="84" y="176" width="10" height="86" rx="3" fill="${BANCO}" stroke="${K}" stroke-width="2.5"/>` +
      `<rect x="232" y="176" width="10" height="86" rx="3" fill="${BANCO}" stroke="${K}" stroke-width="2.5"/>` +
      `<rect x="66" y="168" width="196" height="14" rx="6" fill="${BANCO}" stroke="${K}" stroke-width="2.5"/>` +
      miembro([214, 156, 254, 142, 270, 250], 16) + zapato(270, 252) +
      `<rect x="98" y="142" width="104" height="26" rx="12" fill="${PIEL}" stroke="${K}" stroke-width="2.5"/>` +
      (grupo === "pecho" ? marca(126, 148, 15, 8) : "") +
      `<path d="M190 144H228Q234 144 234 150V162Q234 168 228 168H190Z" fill="${SHORT}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>` +
      cabeza(80, 154) + miembro(brazo, 12) + equipo;
  }

  /* ---------- Tumbado en suelo (core) ---------- */
  function enSuelo(final) {
    return sombra(180, 258, 120) +
      `<rect x="56" y="248" width="254" height="9" rx="4" fill="#b8bcc3" stroke="${K}" stroke-width="2"/>` +
      miembro([210, 234, 250, 196, 278, 242], 16) + zapato(278, 244) +
      `<g transform="rotate(${final ? -38 : 0} 205 236)">` +
      `<rect x="98" y="222" width="104" height="26" rx="12" fill="${PIEL}" stroke="${K}" stroke-width="2.5"/>` +
      (grupo === "core" ? marca(160, 233, 24, 8) : "") +
      miembro([120, 228, 100, 212, 86, 224], 10) + cabeza(80, 232) +
      `</g>` +
      `<path d="M190 222H226Q232 222 232 228V242Q232 248 226 248H190Z" fill="${SHORT}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
  }

  /* ---------- Plancha / flexiones ---------- */
  function plancha(final, flexion) {
    const sx = 132;
    const sy = flexion ? (final ? 226 : 176) : 204;
    const rodillas = !flexion && !final;
    const F = [292, 244];
    const fin = rodillas ? [238, 246] : F;
    const pt = (t) => [Math.round(sx + t * (fin[0] - sx)), Math.round(sy + t * (fin[1] - sy))];
    const H1 = pt(0.42), H2 = pt(0.78), cadera = pt(0.6);
    const brazos = flexion
      ? (final ? [sx, sy, sx + 26, sy + 12, sx, 246] : [sx, sy, sx, 246])
      : [sx, sy, sx, 246, sx - 30, 246];
    const resalte = grupo === "pecho" ? marca(sx + 16, sy + 8, 11, 9)
      : grupo === "core" ? marca(pt(0.3)[0], pt(0.3)[1], 14, 9) : "";
    return sombra(200, 255, 118) +
      (rodillas ? miembro([238, 246, 292, 245], 14) + zapato(292, 244) : miembro([pt(0.7)[0], pt(0.7)[1], F[0], F[1]], 14) + zapato(F[0] - 6, F[1] - 2)) +
      miembro([sx, sy, cadera[0], cadera[1]], 26) +
      miembro([H1[0], H1[1], H2[0], H2[1]], 26, SHORT) +
      resalte + miembro(brazos, 11) + cabeza(sx - 24, sy - 10);
  }

  const lado = (final) => {
    if (grupo === "pecho" && !/Flexiones|Fondos/.test(nombre)) return enBanco(final);
    if (/Flexiones|Fondos/.test(nombre)) return plancha(final, true);
    if (movimiento === "core") return enSuelo(final);
    if (movimiento === "plancha") return plancha(final, false);
    return dePie(final);
  };

  const rotulo = (x, t) => `<text x="${x}" y="297" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="16" letter-spacing="1.5" fill="${K}">${t}</text>`;

  return `
    <svg class="ilustracion-ejercicio" viewBox="0 0 760 310" role="img" aria-label="Ilustración de ${nombre}: posición inicial y posición final" style="background:#fff">
      <rect x="6" y="6" width="368" height="298" rx="8" fill="#fff" stroke="#d9d9d4" stroke-width="2"/>
      <rect x="386" y="6" width="368" height="298" rx="8" fill="#fff" stroke="#d9d9d4" stroke-width="2"/>
      <g>${lado(false)}</g>
      <g transform="translate(380 0)">${lado(true)}</g>
      ${rotulo(190, "INICIO")}${rotulo(570, "FINAL")}
    </svg>`;
}