import { jsPDF } from "jspdf";
import { weddingConfig } from "@/config/wedding";

const GANESHA_SVG_MARKUP = `<svg viewBox="0 0 260 300" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="ganeshaAura" cx="50%" cy="46%" r="48%">
      <stop offset="0%" stop-color="#DFC07C" stop-opacity="0.34"/>
      <stop offset="60%" stop-color="#DFC07C" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#FCF8EE" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="dhotiGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EAD08D"/>
      <stop offset="55%" stop-color="#C9A252"/>
      <stop offset="100%" stop-color="#9B752E"/>
    </linearGradient>
  </defs>
  <circle cx="130" cy="145" r="112" fill="url(#ganeshaAura)"/>
  <g stroke="#C29B4E" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
    <path d="M130 16 C124 26 125 36 130 40 C135 36 136 26 130 16Z" fill="#FAF2DE"/>
    <path d="M130 40 C119 37 113 29 116 21 C122 25 126 32 130 40Z" fill="#FAF2DE"/>
    <path d="M130 40 C141 37 147 29 144 21 C138 25 134 32 130 40Z" fill="#FAF2DE"/>
    <path d="M130 284 C124 274 125 264 130 260 C135 264 136 274 130 284Z" fill="#FAF2DE"/>
    <path d="M130 260 C119 263 113 271 116 279 C122 275 126 268 130 260Z" fill="#FAF2DE"/>
    <path d="M130 260 C141 263 147 271 144 279 C138 275 134 268 130 260Z" fill="#FAF2DE"/>
    <path d="M108 32 C72 44 48 80 46 124 C45 150 56 176 48 206 C42 228 58 258 96 268"/>
    <path d="M152 32 C188 44 212 80 214 124 C215 150 204 176 212 206 C218 228 202 258 164 268"/>
    <path d="M36 184 C24 180 18 190 24 200 C32 198 37 191 36 184Z" fill="#FAF2DE"/>
    <path d="M36 184 C42 174 52 177 50 188 C45 192 40 189 36 184Z" fill="#FAF2DE"/>
    <path d="M224 184 C236 180 242 190 236 200 C228 198 223 191 224 184Z" fill="#FAF2DE"/>
    <path d="M224 184 C218 174 208 177 210 188 C215 192 220 189 224 184Z" fill="#FAF2DE"/>
    <path d="M62 82 C52 78 52 66 62 66 C69 66 71 74 65 77"/>
    <path d="M198 82 C208 78 208 66 198 66 C191 66 189 74 195 77"/>
    <path d="M66 238 C56 244 58 255 68 254 C74 253 75 246 70 243"/>
    <path d="M194 238 C204 244 202 255 192 254 C186 253 185 246 190 243"/>
  </g>
  <g stroke="#5E1518" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M84 95 C84 62 176 62 176 95" stroke="#C29B4E" stroke-width="1.5" stroke-dasharray="3 4"/>
    <path d="M104 90 L110 66 L130 52 L150 66 L156 90 Z" fill="#DFC07C"/>
    <path d="M114 76 L146 76" stroke="#72191C" stroke-width="1.3"/>
    <circle cx="130" cy="48" r="4" fill="#C29B4E"/>
    <circle cx="130" cy="68" r="3" fill="#72191C"/>
    <path d="M100 94 C78 86 68 106 75 124 C81 138 95 138 102 126" fill="#FCF8EE"/>
    <path d="M160 94 C182 86 192 106 185 124 C179 138 165 138 158 126" fill="#FCF8EE"/>
    <path d="M84 108 C79 112 80 122 88 124" stroke="#C29B4E" stroke-width="1.2"/>
    <path d="M176 108 C181 112 180 122 172 124" stroke="#C29B4E" stroke-width="1.2"/>
    <path d="M102 96 C102 78 158 78 158 96 C161 115 155 133 140 138 C134 148 134 161 144 163 C151 164 154 157 148 153" fill="#FCF8EE"/>
    <path d="M120 137 C118 152 121 171 141 171 C154 171 160 160 154 151" fill="#FCF8EE"/>
    <path d="M126 92 L126 101 M134 92 L134 101 M126 101 Q130 104 134 101" stroke="#72191C" stroke-width="1.4"/>
    <circle cx="130" cy="96" r="1.5" fill="#72191C"/>
    <path d="M112 110 Q117 107 122 110" stroke="#5E1518" stroke-width="1.6"/>
    <path d="M138 110 Q143 107 148 110" stroke="#5E1518" stroke-width="1.6"/>
    <circle cx="117" cy="112" r="1.7" fill="#5E1518"/>
    <circle cx="143" cy="112" r="1.7" fill="#5E1518"/>
    <path d="M100 136 C86 154 88 186 104 198 C120 208 144 208 158 196 C172 184 172 152 158 136" fill="#FCF8EE"/>
    <path d="M108 140 C118 155 142 155 152 140" stroke="#C29B4E" stroke-width="2.2"/>
    <path d="M103 145 C118 168 142 168 157 145" stroke="#C29B4E" stroke-width="1.6" stroke-dasharray="2 2.5"/>
    <path d="M98 140 C82 132 74 118 76 106" fill="none"/>
    <path d="M66 96 L84 114" stroke="#72191C" stroke-width="2.4"/>
    <path d="M64 98 C58 92 64 82 74 86 L68 98 Z" fill="#DFC07C"/>
    <path d="M162 140 C178 132 186 118 184 106" fill="none"/>
    <ellipse cx="187" cy="94" rx="7" ry="11" stroke="#C29B4E" stroke-width="2.2"/>
    <path d="M94 158 C82 164 78 176 88 180 C95 182 100 175 100 166" fill="#FCF8EE"/>
    <circle cx="91" cy="171" r="2.2" stroke="#72191C" stroke-width="1.1" fill="none"/>
    <path d="M166 158 C178 164 182 178 171 182 C164 184 159 177 160 168" fill="#FCF8EE"/>
    <path d="M166 173 L172 163 L178 173 Z" fill="#C29B4E"/>
    <path d="M94 192 C78 202 74 226 94 234 C112 240 128 232 132 222 C136 232 152 240 168 234 C186 226 182 202 166 192 Z" fill="url(#dhotiGold)"/>
    <path d="M116 218 L130 245 L144 218 Z" fill="#72191C"/>
    <circle cx="130" cy="204" r="5" fill="#FCF8EE" stroke="#72191C" stroke-width="1.4"/>
  </g>
</svg>`;

const MAROON: [number, number, number] = [114, 25, 28];
const GOLD: [number, number, number] = [194, 155, 78];
const GOLD_DEEP: [number, number, number] = [151, 116, 47];
const INK: [number, number, number] = [61, 18, 20];
const MUTED: [number, number, number] = [108, 67, 69];

function drawPageFrame(doc: jsPDF) {
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();

  // Warm ivory wedding paper background
  doc.setFillColor(252, 248, 238);
  doc.rect(0, 0, width, height, "F");

  // Outer deep maroon rounded frame
  doc.setDrawColor(...MAROON);
  doc.setLineWidth(0.75);
  doc.roundedRect(7.5, 7.5, width - 15, height - 15, 4.5, 4.5, "S");

  // Inner antique gold rounded frame
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.4);
  doc.roundedRect(11.5, 11.5, width - 23, height - 23, 3.2, 3.2, "S");
}

function drawDivider(doc: jsPDF, y: number, halfWidth = 32) {
  const cx = doc.internal.pageSize.getWidth() / 2;
  doc.setDrawColor(...MAROON);
  doc.setLineWidth(0.3);
  doc.line(cx - halfWidth, y, cx - 4.5, y);
  doc.line(cx + 4.5, y, cx + halfWidth, y);

  doc.setFillColor(...GOLD_DEEP);
  doc.circle(cx, y, 1.1, "F");
}

async function svgToPngDataUrl(svg: string, width: number, height: number): Promise<string | null> {
  if (typeof window === "undefined") return null;
  try {
    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error("SVG render failed"));
        el.src = url;
      });
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, width, height);
      return canvas.toDataURL("image/png");
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return null;
  }
}

function renderDevanagariToPng(
  text: string,
  fontSizePx = 28,
  color = "#72191C"
): { dataUrl: string; widthMm: number; heightMm: number } | null {
  if (typeof document === "undefined") return null;
  try {
    const scale = 3;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    const fontStack = `${fontSizePx}px "Noto Serif Devanagari", "Kohinoor Devanagari", serif`;
    ctx.font = fontStack;
    const metrics = ctx.measureText(text);
    const padX = 16;
    const padY = 12;
    const w = Math.ceil(metrics.width + padX * 2);
    const h = Math.ceil(fontSizePx * 1.45 + padY);

    canvas.width = w * scale;
    canvas.height = h * scale;
    ctx.scale(scale, scale);
    ctx.font = fontStack;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2);

    const pxToMm = 0.19;
    return {
      dataUrl: canvas.toDataURL("image/png"),
      widthMm: w * pxToMm,
      heightMm: h * pxToMm,
    };
  } catch {
    return null;
  }
}

/**
 * Generates and downloads a 3-page luxury digital wedding invitation PDF
 * (`Sahil-Weds-Mudra-Invitation.pdf`) matching the physical card design.
 */
export async function downloadWeddingInvitationPdf(): Promise<void> {
  // Ensure fonts (including Noto Serif Devanagari) are ready before canvas capture
  if (typeof document !== "undefined" && "fonts" in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness check isn't supported
    }
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a5",
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const cx = pageWidth / 2;

  // ---------------------------------------------------------------------------
  // PAGE 1: Cover Card (Ganesha Crest + Couple Names + Reception Date)
  // ---------------------------------------------------------------------------
  drawPageFrame(doc);

  const ganeshaPng = await svgToPngDataUrl(GANESHA_SVG_MARKUP, 420, 485);
  if (ganeshaPng) {
    doc.addImage(ganeshaPng, "PNG", cx - 22, 18, 44, 51);
  }

  drawDivider(doc, 74);

  doc.setFont("times", "bolditalic");
  doc.setFontSize(17);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.mainCelebration.title, cx, 84, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.mainCelebration.dateDisplay, cx, 91, { align: "center" });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(25);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.couple.groom.name, cx, 111, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(12);
  doc.setTextColor(...GOLD_DEEP);
  doc.text(`— ${weddingConfig.couple.connector} —`, cx, 120, { align: "center" });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(25);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.couple.bride.name, cx, 131, { align: "center" });

  drawDivider(doc, 143);

  doc.setFont("times", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text("A Cordial Invitation From :", cx, 155, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(12.5);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.hosts.primaryHost, cx, 162, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.hosts.address, cx, 169, { align: "center" });
  doc.text(
    `M.: ${weddingConfig.hosts.phoneNumbers.slice(0, 2).join(", ")}`,
    cx,
    175.5,
    { align: "center" }
  );
  doc.text(weddingConfig.hosts.phoneNumbers.slice(2).join(", "), cx, 181, {
    align: "center",
  });

  drawDivider(doc, 189);

  // ---------------------------------------------------------------------------
  // PAGE 2: Spiritual Invocations + Formal Family Invitation + R.S.V.P.
  // ---------------------------------------------------------------------------
  doc.addPage("a5", "portrait");
  drawPageFrame(doc);

  const radhaImg = renderDevanagariToPng(
    weddingConfig.invocations.radhaSoami,
    20,
    "#72191C"
  );
  if (radhaImg) {
    doc.addImage(radhaImg.dataUrl, "PNG", 17, 17, radhaImg.widthMm, radhaImg.heightMm);
    doc.addImage(
      radhaImg.dataUrl,
      "PNG",
      pageWidth - 17 - radhaImg.widthMm,
      17,
      radhaImg.widthMm,
      radhaImg.heightMm
    );
  }

  const ganeshTitleImg = renderDevanagariToPng(
    weddingConfig.invocations.ganeshMantra,
    22,
    "#72191C"
  );
  if (ganeshTitleImg) {
    doc.addImage(
      ganeshTitleImg.dataUrl,
      "PNG",
      cx - ganeshTitleImg.widthMm / 2,
      25,
      ganeshTitleImg.widthMm,
      ganeshTitleImg.heightMm
    );
  }

  const shloka1 = renderDevanagariToPng(
    weddingConfig.invocations.ganeshShlokaLine1,
    17,
    "#3D1214"
  );
  const shloka2 = renderDevanagariToPng(
    weddingConfig.invocations.ganeshShlokaLine2,
    17,
    "#3D1214"
  );
  if (shloka1 && shloka2) {
    doc.addImage(
      shloka1.dataUrl,
      "PNG",
      cx - shloka1.widthMm / 2,
      33,
      shloka1.widthMm,
      shloka1.heightMm
    );
    doc.addImage(
      shloka2.dataUrl,
      "PNG",
      cx - shloka2.widthMm / 2,
      39,
      shloka2.widthMm,
      shloka2.heightMm
    );
  }

  doc.setFont("times", "italic");
  doc.setFontSize(9.5);
  doc.setTextColor(...MUTED);
  doc.text(weddingConfig.invocations.divineBlessing, cx, 53, {
    align: "center",
  });

  doc.setFont("times", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.hosts.grandparents, cx, 60, { align: "center" });

  doc.setFont("times", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text("Cordially Invite You To Grace The Auspicious Occasion of", cx, 67, {
    align: "center",
  });
  doc.setFont("times", "bold");
  doc.text(
    `${weddingConfig.mainCelebration.title} of Their Loving Grandson`,
    cx,
    73,
    { align: "center" }
  );

  doc.setFont("times", "bolditalic");
  doc.setFontSize(22);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.couple.groom.name, cx, 87, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.couple.groom.parents, cx, 93.5, { align: "center" });

  doc.setFont("times", "italic");
  doc.setFontSize(11);
  doc.setTextColor(...GOLD_DEEP);
  doc.text(`— ${weddingConfig.couple.formalConnector} —`, cx, 102, {
    align: "center",
  });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(22);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.couple.bride.name, cx, 113, { align: "center" });

  doc.setFont("times", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.couple.bride.parents, cx, 119.5, { align: "center" });
  doc.text(weddingConfig.couple.bride.residence, cx, 125, { align: "center" });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(10);
  doc.setTextColor(...MAROON);
  doc.text("Please Join Us To Celebrate The Moments As Per The Programme", cx, 136, {
    align: "center",
  });

  drawDivider(doc, 143);

  // Two-column RSVP & Compliments footer
  doc.setFont("times", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...MAROON);
  doc.text("R.S.V.P.", 18, 152);
  doc.text("With Best Compliments From :", pageWidth - 18, 152, {
    align: "right",
  });

  doc.setFont("times", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...INK);
  weddingConfig.hosts.rsvpElders.forEach((name, idx) => {
    doc.text(name, 18, 158 + idx * 5.2);
  });
  weddingConfig.hosts.rsvpYounger.forEach((name, idx) => {
    doc.text(name, 46, 158 + idx * 5.2);
  });

  doc.text(weddingConfig.hosts.familyName, pageWidth - 18, 158, {
    align: "right",
  });
  doc.text("Relatives & Friends", pageWidth - 18, 163.2, { align: "right" });
  doc.text(
    `M.: ${weddingConfig.hosts.phoneNumbers.slice(0, 2).join(", ")}`,
    pageWidth - 18,
    170,
    { align: "right" }
  );
  doc.text(weddingConfig.hosts.phoneNumbers.slice(2).join(", "), pageWidth - 18, 175.2, {
    align: "right",
  });

  // ---------------------------------------------------------------------------
  // PAGE 3: Wedding Programme & Khushiyon Ke Pal Venue
  // ---------------------------------------------------------------------------
  doc.addPage("a5", "portrait");
  drawPageFrame(doc);

  doc.setFont("times", "bolditalic");
  doc.setFontSize(18);
  doc.setTextColor(...MAROON);
  doc.text("Wedding Programme", cx, 26, { align: "center" });

  drawDivider(doc, 32);

  const preEvents = weddingConfig.events.filter((e) => e.category !== "reception");
  let yCursor = 44;

  preEvents.forEach((evt) => {
    doc.setFont("times", "bolditalic");
    doc.setFontSize(13.5);
    doc.setTextColor(...MAROON);
    doc.text(evt.title, cx, yCursor, { align: "center" });

    doc.setFont("times", "bold");
    doc.setFontSize(9.5);
    doc.setTextColor(...INK);
    doc.text(`${evt.dayDisplay}, ${evt.dateDisplay} — ${evt.timeDisplay}`, cx, yCursor + 6, {
      align: "center",
    });

    yCursor += 20;
  });

  doc.setFont("times", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text(`Venue : ${weddingConfig.hosts.address}`, cx, yCursor - 4, {
    align: "center",
  });

  drawDivider(doc, yCursor + 4);

  // Reception Ceremony ("Khushiyon Ke Pal")
  const recY = yCursor + 15;
  doc.setFont("times", "bolditalic");
  doc.setFontSize(13);
  doc.setTextColor(...GOLD_DEEP);
  doc.text(weddingConfig.mainCelebration.subtitle, cx, recY, {
    align: "center",
  });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(18);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.mainCelebration.title, cx, recY + 8, {
    align: "center",
  });

  doc.setFont("times", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.mainCelebration.dateDisplay, cx, recY + 15, {
    align: "center",
  });
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.mainCelebration.dinnerTimeDisplay, cx, recY + 21, {
    align: "center",
  });

  doc.setFont("times", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...MUTED);
  doc.text("Celebration Venue :", cx, recY + 30, { align: "center" });

  doc.setFont("times", "bolditalic");
  doc.setFontSize(14);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.mainCelebration.venue.name, cx, recY + 37, {
    align: "center",
  });

  doc.setFont("times", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(...INK);
  doc.text(weddingConfig.mainCelebration.venue.addressLine1, cx, recY + 43, {
    align: "center",
  });
  doc.text(weddingConfig.mainCelebration.venue.addressLine2, cx, recY + 48, {
    align: "center",
  });
  doc.setFont("times", "bold");
  doc.text(weddingConfig.mainCelebration.venue.landmark, cx, recY + 53, {
    align: "center",
  });

  doc.setFont("times", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(weddingConfig.hosts.littleStarsLabel, cx, 178, { align: "center" });
  doc.setFont("times", "bolditalic");
  doc.setFontSize(12);
  doc.setTextColor(...MAROON);
  doc.text(weddingConfig.hosts.littleStars.join(", "), cx, 184, {
    align: "center",
  });

  doc.setFont("times", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text(weddingConfig.invitationMessage.awaitingText, cx, 192, {
    align: "center",
  });

  doc.save("Sahil-Weds-Mudra-Invitation.pdf");
}
