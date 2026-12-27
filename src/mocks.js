const i = n => `style="--i:${n}"`;
const lines = (ws, s = 0) => ws.map((w, k) => `<div class="line" style="--i:${s + k};width:${w}%"></div>`).join('');
const wave = 'M0 40' + Array.from({ length: 5 }, (_, k) => ` h${20} q6 -12 12 0 h8 l5 8 l7 -42 l8 52 l6 -18 h8 q10 -18 20 0 h${6}`).join('');
const ecg = `<svg class="ecgline" viewBox="0 0 500 80" preserveAspectRatio="none"><path d="${wave}"/></svg>`;
const ringSvg = `<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" stroke="#e4e7ee"/><circle class="p" cx="50" cy="50" r="42" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" font-size="13" fill="#0a0b0f">Analyzed</text></svg>`;
const heat = `<div class="heat">${Array.from({ length: 60 }, (_, k) => `<i style="--i:${k};--o:${(.15 + ((k * 37) % 11) / 13).toFixed(2)}"></i>`).join('')}</div>`;
const scene = c => `<div class="scene">${c}</div>`;
export const mocks = {
  ecg: scene(`<b ${i(0)}>Scanning ECG signal…</b>${ecg}${lines([90, 70], 3)}`) +
    scene(`<div class="row" ${i(0)}><div class="card">CNN model</div><div class="card">Transformer</div><div class="card">LLM</div></div>${ringSvg}`) +
    scene(`<span class="tag" ${i(0)}>Diagnostic report</span>${ecg}<div class="card" ${i(3)}>Findings, written in natural language</div>${lines([96, 84, 62], 5)}`),
  medi: scene(`<b ${i(0)}>Ingesting CSV records</b>${[1, 2, 3, 4].map(k => `<div class="card row" ${i(k)}><div class="line"></div><div class="line"></div><div class="line"></div></div>`).join('')}`) +
    scene(`<b ${i(0)}>Data-quality audit</b>${heat}<div class="card" ${i(6)}>50+ clinical queries</div>`) +
    scene(`<span class="tag" ${i(0)}>30-day readmission</span>${heat}<div class="card" ${i(4)}><b>Higher-risk group flagged</b><br>for follow-up review</div>`),
  shop: scene(`<div class="bubble" ${i(1)}>Where can I find books under my budget?</div><div class="card" ${i(4)}>Search · category · min and max price</div>${lines([60, 45], 6)}`) +
    scene(`<b ${i(0)}>REST API</b>${['GET  /products', 'POST /auth/login', 'POST /cart', 'POST /orders'].map((t, k) => `<div class="card" style="--i:${k + 1};font-family:'Space Mono'">${t}</div>`).join('')}`) +
    scene(`<div class="bubble" ${i(0)}>Show me the catalog</div><div class="row">${[1, 2, 3].map(k => `<div class="card" ${i(k * 2)}><div class="thumb"></div><div class="line"></div><br><span class="tag">Add to cart</span></div>`).join('')}</div>`),
};
