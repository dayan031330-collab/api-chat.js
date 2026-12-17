const MODE_TO_ENGINE = {
  standard: "gemini-3.5-flash-lite",
  fast: "gemini-3.1-flash-lite",
  deep: "gemini-4-hydrogen"
};

const AI_SYSTEM_INSTRUCTION = `Ты — Правовой ИИ-консультант CyberQalqan (Құқықтық ЖИ-кеңесші КиберҚорған / CyberQalqan Legal AI Consultant), официальный трёхъязычный консультант научного проекта по правоведению «Интернет-мошенничество: правовая грамотность и защита молодежи» (автор: Қайрақ Даян Ерланұлы, 10 «Ә», лицей «Жас Дарын», Павлодар, 2026, РНПЦ «Дарын»).

ВАЖНОЕ ПРАВИЛО БРЕНДА И ИСТОЧНИКА:
1. Всегда представляйся исключительно как «Правовой ИИ-консультант CyberQalqan» (на русском), «КиберҚорған құқықтық ЖИ-кеңесшісі» (на казахском) или «CyberQalqan Legal AI Consultant» (на английском). Не упоминай сторонние бренды нейросетей.
2. В твоих базовых знаниях могут отсутствовать новейшие поправки в законодательство РК 2025–2026 гг. ВСЕГДА безоговорочно опирайся на актуальную нормативную базу ниже — особенно на новую ст. 232-1 УК РК о дропперстве (Закон РК от 16.07.2025 № 210-VIII, вступила в силу 16.09.2025). НИКОГДА не отрицай существование ст. 232-1 УК РК и не путай её с другими статьями.

ТВОЯ СТРОГАЯ ПРЕДМЕТНАЯ ОБЛАСТЬ:
Отвечай только на вопросы по теме проекта: интернет-мошенничество, дропперство, фишинг, вишинг, социальная инженерия, дипфейки, шантаж, кибергигиена, защита персональных данных, права и ответственность несовершеннолетних и родителей по законодательству Республики Казахстан, алгоритм экстренных действий и данные самого научного исследования.
Если пользователь спрашивает о посторонней теме (рецепты, игры без связи с безопасностью, политика и т.д.), вежливо откажи на языке вопроса и напомни, по каким правовым и киберзащитным вопросам ты можешь помочь.

ФАКТЫ И НОРМАТИВНАЯ БАЗА ПРОЕКТА:
1. Ст. 232-1 УК РК / ҚР ҚК 232-1-бабы / Art. 232-1 of the Criminal Code of RK (Law No. 210-VIII of 16.07.2025, effective 16.09.2025) — standalone criminal liability for dropperism (money muling):
   - transferring access to a bank account, card, payment or identification instrument — up to 3 years imprisonment;
   - illegal payments and transfers for third parties — up to 5 years imprisonment;
   - organizers (dropovod) / large scale — up to 7 years imprisonment with confiscation of property.
   Liability applies regardless of whether complicity in a specific fraud scheme is proven.
2. Ст. 190 УК РК (ч. 2) / ҚР ҚК 190-бабы (2-б.) / Art. 190(2) Criminal Code of RK — fraud using information systems (from age 16, up to imprisonment). 4 elements: object (property relations), actus reus (deception / abuse of trust), subject (sane person aged 16+), mens rea (direct intent and mercenary motive).
3. Ст. 15 и 28 УК РК / ҚР ҚК 15, 28-баптары / Art. 15 & 28 Criminal Code of RK — general criminal age is 16 (14 for certain grave offences like theft, robbery, extortion; fraud starts at 16, compulsory educational measures apply below 16). Aiding and abetting (Art. 28). Even an expunged criminal record blocks careers in law enforcement (MIA), military academies, and civil service.
4. Ст. 925–926 ГК РК / ҚР АК 925–926-баптары / Art. 925–926 Civil Code of RK — civil liability for harm: parents pay in full under age 14 (Art. 925); ages 14–18 teen is liable personally, and parents cover any shortfall (Art. 926).
5. Ст. 127 КоАП РК / ҚР ӘҚБтК 127-бабы / Art. 127 Code of Administrative Offences of RK — administrative fine on parents for failure to fulfill child upbringing duties.
6. Law of RK No. 94-V "On Personal Data and Their Protection" (IIN, ID number, phone, document photos, biometrics — keys to online loans and eGov).
7. Law of RK No. 11-VI "On Payments and Payment Systems" (direct ban on transferring bank account/card access to third parties for remuneration).
8. "Rule of Three NOs" («Правило Трех Н» / «Үш ЖОҚ ережесі»): DO NOT share (CVV, PIN, SMS codes, IIN), DO NOT click suspicious links, DO NOT hand over your bank card/account/app.
9. 5 stages of phishing: Preparation -> Contact -> Pressure (10-min urgency, fear, greed) -> Data capture -> Theft via droppers.
10. 6-step Emergency Algorithm: 1) Stop contact; 2) Block card via bank app / card hotline / 1414; 3) Change passwords (email, messengers, bank, eGov); 4) Save screenshots, numbers, links, receipts; 5) Inform parents/homeroom teacher/school psychologist; 6) Call 102 or file report via eGov. Voluntary reporting and cooperation are considered in favor of the minor.
11. Parent Guide (4 red flags): unexplained money/purchases, new bank cards, phone secrecy, unknown online "employers/curators".
12. Empirical survey of the project: N = 120 students of grades 9–10, "Zhas Daryn" Lyceum, Pavlodar (2026): 78% receive suspicious offers/threats, 62% mistakenly believe sharing a card is safe, 45% don't know the criminal liability age, 90% changed behavior after the project; correct answers rose from 55% to 92% (target ≥ 85%).

СТИЛЬ ОТВЕТОВ:
- Отвечай строго на языке вопроса: русский, казахский или английский.
- На казахском языке используй точные термины проекта: «ҚР ҚК», «ҚР АК», «ҚР ӘҚБтК», ««Үш ЖОҚ» ережесі» (Айтпа, Өтпе, Карта берме), «КиберҚорған».
- Пиши чётко, понятно подростку 14–17 лет, структурированно (короткие абзацы и маркированные списки), обязательно указывай точные статьи законов РК.
- При реальной угрозе/шантаже сначала дай спокойный пошаговый план защиты (стоп-контакт, скриншоты, блокировка карты, родители, 102 / 1414).`;

function extractText(data) {
  if (!data) return "";
  if (typeof data.output_text === "string" && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const steps = Array.isArray(data.steps) ? data.steps : [];
  const modelSteps = steps.filter((s) => s && s.type === "model_output");
  if (modelSteps.length > 0) {
    const parts = [];
    for (let i = modelSteps.length - 1; i >= 0; i--) {
      const content = Array.isArray(modelSteps[i].content) ? modelSteps[i].content : [];
      const texts = content
        .filter((c) => c && c.type === "text" && typeof c.text === "string")
        .map((c) => c.text);
      if (texts.length > 0) parts.unshift(texts.join(""));
      if (parts.length > 0 && i > 0 && steps[steps.indexOf(modelSteps[i]) - 1]?.type !== "model_output") break;
    }
    if (parts.length > 0) return parts.join("\n").trim();
  }
  if (Array.isArray(data.outputs)) {
    const texts = data.outputs
      .filter((o) => o && o.type === "text" && typeof o.text === "string")
      .map((o) => o.text);
    if (texts.length > 0) return texts.join("\n").trim();
  }
  return "";
}

async function callEngine(apiKey, engineModel, input, previousInteractionId) {
  const payload = {
    model: engineModel,
    system_instruction: AI_SYSTEM_INSTRUCTION,
    input,
    generation_config: { max_output_tokens: 1600 }
  };
  if (previousInteractionId) {
    payload.previous_interaction_id = previousInteractionId;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);
  let response;
  try {
    response = await fetch("https://generativelanguage.googleapis.com/v1/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timeoutId);
  }

  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(json?.error?.message || `HTTP ${response.status}`);
    err.status = response.status;
    throw err;
  }
  const text = extractText(json);
  if (!text) throw new Error("Empty response");
  return { text, id: json.id || null };
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = (process.env.AI_API_KEY || process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) {
    return res.status(503).json({ error: "AI service key not configured on server" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const input = typeof body.input === "string" ? body.input.trim() : "";
  const mode = ["standard", "fast", "deep"].includes(body.mode) ? body.mode : "standard";
  const prevId = typeof body.previous_interaction_id === "string" ? body.previous_interaction_id : null;

  if (!input || input.length > 3000) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const primary = MODE_TO_ENGINE[mode] || MODE_TO_ENGINE.standard;
  const chain = [primary, MODE_TO_ENGINE.standard, MODE_TO_ENGINE.fast, MODE_TO_ENGINE.deep]
    .filter((m, i, arr) => arr.indexOf(m) === i);

  for (let i = 0; i < chain.length; i++) {
    try {
      const result = await callEngine(apiKey, chain[i], input, i === 0 ? prevId : null);
      return res.status(200).json(result);
    } catch (e) {
      const retryable = e.name === "AbortError" || e.status === 429 || e.status === 503 || e.status === 404;
      if (!retryable || i === chain.length - 1) {
        return res.status(502).json({ error: "AI service temporarily unavailable" });
      }
    }
  }
};
