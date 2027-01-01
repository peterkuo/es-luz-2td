'use strict';

// Single-source-of-truth adapter delegating all Spain 2027 (+ 2026 historical) Regulated 2.0TD Residential
// Electricity Bill calculations (CNMC Peajes + MITECO Cargos + PVPC margin + IEE 5.11269632% / 2026 RDL 7/2026 0.5%
// + Alquiler contador + IVA + dual-power & load-shifting optimization) to calculator-kit + descriptor.
const EsLuzCalc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const ES_PARAMS = DESCRIPTOR.params.es2027;
const ACTIVE_RULESET = DESCRIPTOR.ruleSets[DESCRIPTOR.ruleSets.length - 1];

const LAW_META = Object.freeze({
  region: 'ES',
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  const day = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  return day >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const MAX_KW_CENTI = Number(ES_PARAMS.maxKwCenti);
const MAX_MONTHLY_KWH = Number(ES_PARAMS.maxMonthlyKwh);
const MAX_PCT = Number(ES_PARAMS.maxPct);
const MAX_PRICE_MILLI = Number(ES_PARAMS.maxPriceMilliEur);
const ALQUILER_MONTHLY_CENTS = Number(ES_PARAMS.alquilerMonthlyCents);

const DEFAULT_STATE = Object.freeze({
  p1KwCenti: 460,
  p2KwCenti: 460,
  monthlyKwh: 300,
  puntaPct: 30,
  vallePct: 45,
  priceP1Milli: 195,
  priceP2Milli: 125,
  priceP3Milli: 85
});

const PRESET_SCENARIOS = Object.freeze({
  piso345: Object.freeze({
    p1KwCenti: 345,
    p2KwCenti: 345,
    monthlyKwh: 180,
    puntaPct: 25,
    vallePct: 50,
    priceP1Milli: 195,
    priceP2Milli: 125,
    priceP3Milli: 85
  }),
  hogar460: Object.freeze({
    p1KwCenti: 460,
    p2KwCenti: 460,
    monthlyKwh: 300,
    puntaPct: 30,
    vallePct: 45,
    priceP1Milli: 195,
    priceP2Milli: 125,
    priceP3Milli: 85
  }),
  familia575: Object.freeze({
    p1KwCenti: 575,
    p2KwCenti: 575,
    monthlyKwh: 450,
    puntaPct: 35,
    vallePct: 40,
    priceP1Milli: 195,
    priceP2Milli: 125,
    priceP3Milli: 85
  }),
  evDual: Object.freeze({
    p1KwCenti: 345,
    p2KwCenti: 730,
    monthlyKwh: 650,
    puntaPct: 15,
    vallePct: 70,
    priceP1Milli: 195,
    priceP2Milli: 125,
    priceP3Milli: 85
  })
});

function fmtEuro(n, lang = 'es') {
  const num = Number(n) || 0;
  const roundedMag = Math.round(Math.abs(num) * 100);
  const neg = num < 0 && roundedMag > 0 ? '−' : '';
  const absEur = roundedMag / 100;
  const formatted = new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(absEur);
  return lang === 'es' ? `${neg}${formatted}\u00A0€` : `${neg}€${formatted}`;
}

function fmtEuroCents(cents, lang = 'es') {
  return fmtEuro(Number(cents) / 100, lang);
}

function fmtEurPerKwhFromMilli(milli, lang = 'es') {
  const n = Math.round(Number(milli) || 0);
  const neg = n < 0 ? '−' : '';
  const abs = Math.abs(n);
  const sep = lang === 'es' ? ',' : '.';
  const whole = Math.floor(abs / 1000);
  const frac = String(abs % 1000).padStart(3, '0');
  return lang === 'es' ? `${neg}${whole}${sep}${frac}\u00A0€/kWh` : `${neg}€${whole}${sep}${frac}/kWh`;
}

function fmtKwFromCenti(centi, lang = 'es') {
  const n = Math.round(Number(centi) || 0);
  const sep = lang === 'es' ? ',' : '.';
  const whole = Math.floor(Math.abs(n) / 100);
  const frac = String(Math.abs(n) % 100).padStart(2, '0');
  return `${whole}${sep}${frac}\u00A0kW`;
}

function fmtKwhFromCenti(centi, lang = 'es') {
  const n = Math.max(0, Math.round(Number(centi) || 0));
  const whole = Math.floor(n / 100);
  const rem = n % 100;
  const intStr = new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
    maximumFractionDigits: 0
  }).format(whole);
  if (rem === 0) return intStr;
  const sep = lang === 'es' ? ',' : '.';
  const frac = String(rem).padStart(2, '0').replace(/0+$/, '');
  return `${intStr}${sep}${frac}`;
}

function fmtInt(n, lang = 'es') {
  return new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
    maximumFractionDigits: 0
  }).format(Math.round(Number(n) || 0));
}

function formatScaledForInput(minor, scale, lang = 'es') {
  const sep = lang === 'es' ? ',' : '.';
  return CK.formatMinorToDecimalString(BigInt(Math.round(Number(minor) || 0)), scale, sep);
}

function parseStrictInt(raw, { min = 0, max = MAX_MONTHLY_KWH } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseStrictDecimal(raw, { digits = 2, min = 0, max = MAX_KW_CENTI } = {}) {
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') && trimmed.includes('.')) {
    return { ok: false, status: 'invalid', reason: 'mixed-separators', value: null };
  }
  const decimal = trimmed.includes('.') ? '.' : ',';
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits,
    decimal,
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function clampInt(val, min, max, fallback) {
  if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
  return Math.min(max, Math.max(min, Math.round(val)));
}

function normalizeStateRuntime(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  // P1-01: Preserve both puntaPct and vallePct untouched without silent clamping so
  // puntaPct + vallePct > 100 triggers explicit cross-field error & full R266 retraction.
  return {
    p1KwCenti: clampInt(obj.p1KwCenti, 0, MAX_KW_CENTI, DEFAULT_STATE.p1KwCenti),
    p2KwCenti: clampInt(obj.p2KwCenti, 0, MAX_KW_CENTI, DEFAULT_STATE.p2KwCenti),
    monthlyKwh: clampInt(obj.monthlyKwh, 0, MAX_MONTHLY_KWH, DEFAULT_STATE.monthlyKwh),
    puntaPct: clampInt(obj.puntaPct, 0, MAX_PCT, DEFAULT_STATE.puntaPct),
    vallePct: clampInt(obj.vallePct, 0, MAX_PCT, DEFAULT_STATE.vallePct),
    priceP1Milli: clampInt(obj.priceP1Milli, 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP1Milli),
    priceP2Milli: clampInt(obj.priceP2Milli, 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP2Milli),
    priceP3Milli: clampInt(obj.priceP3Milli, 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP3Milli)
  };
}

function detectMatchingPreset(st) {
  if (!st || typeof st !== 'object') return null;
  for (const [key, p] of Object.entries(PRESET_SCENARIOS)) {
    if (
      st.p1KwCenti === p.p1KwCenti &&
      st.p2KwCenti === p.p2KwCenti &&
      st.monthlyKwh === p.monthlyKwh &&
      st.puntaPct === p.puntaPct &&
      st.vallePct === p.vallePct &&
      st.priceP1Milli === p.priceP1Milli &&
      st.priceP2Milli === p.priceP2Milli &&
      st.priceP3Milli === p.priceP3Milli
    ) {
      return key;
    }
  }
  return null;
}

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const p = new URLSearchParams({
    p1: String(s.p1KwCenti),
    p2: String(s.p2KwCenti),
    kwh: String(s.monthlyKwh),
    pu: String(s.puntaPct),
    va: String(s.vallePct),
    e1: String(s.priceP1Milli),
    e2: String(s.priceP2Milli),
    e3: String(s.priceP3Milli)
  });
  return '#' + p.toString();
}

function parseScenarioHash(hashStr) {
  if (typeof hashStr !== 'string' || hashStr.length < 2) return null;
  try {
    const raw = hashStr.startsWith('#') ? hashStr.slice(1) : hashStr;
    const p = new URLSearchParams(raw);
    if (!p.has('p1') && !p.has('kwh') && !p.has('e1')) return null;

    const parseBoundedInt = (key, min, max, fallback) => {
      if (!p.has(key)) return fallback;
      const v = p.get(key);
      if (!/^\d+$/.test(v)) return null;
      const n = Number(v);
      if (!Number.isSafeInteger(n) || n < min || n > max) return null;
      return n;
    };

    const p1 = parseBoundedInt('p1', 0, MAX_KW_CENTI, DEFAULT_STATE.p1KwCenti);
    const p2 = parseBoundedInt('p2', 0, MAX_KW_CENTI, DEFAULT_STATE.p2KwCenti);
    const kwh = parseBoundedInt('kwh', 0, MAX_MONTHLY_KWH, DEFAULT_STATE.monthlyKwh);
    const pu = parseBoundedInt('pu', 0, MAX_PCT, DEFAULT_STATE.puntaPct);
    const va = parseBoundedInt('va', 0, MAX_PCT, DEFAULT_STATE.vallePct);
    const e1 = parseBoundedInt('e1', 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP1Milli);
    const e2 = parseBoundedInt('e2', 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP2Milli);
    const e3 = parseBoundedInt('e3', 0, MAX_PRICE_MILLI, DEFAULT_STATE.priceP3Milli);

    if ([p1, p2, kwh, pu, va, e1, e2, e3].some(x => x === null)) return null;
    if (pu + va > 100) return null;

    return normalizeStateRuntime({
      p1KwCenti: p1,
      p2KwCenti: p2,
      monthlyKwh: kwh,
      puntaPct: pu,
      vallePct: va,
      priceP1Milli: e1,
      priceP2Milli: e2,
      priceP3Milli: e3
    });
  } catch {
    return null;
  }
}

const RUNTIME_FIELD_SPECS = Object.freeze([
  { stateKey: 'p1KwCenti', descKey: 'p1Kw', domId: 'p1KwInput', kind: 'kw2', min: 0, max: MAX_KW_CENTI },
  { stateKey: 'p2KwCenti', descKey: 'p2Kw', domId: 'p2KwInput', kind: 'kw2', min: 0, max: MAX_KW_CENTI },
  { stateKey: 'monthlyKwh', descKey: 'monthlyKwh', domId: 'monthlyKwhInput', kind: 'int', min: 0, max: MAX_MONTHLY_KWH },
  { stateKey: 'puntaPct', descKey: 'puntaPct', domId: 'puntaPctInput', kind: 'pct', min: 0, max: MAX_PCT },
  { stateKey: 'vallePct', descKey: 'vallePct', domId: 'vallePctInput', kind: 'pct', min: 0, max: MAX_PCT },
  { stateKey: 'priceP1Milli', descKey: 'priceP1', domId: 'priceP1Input', kind: 'price3', min: 0, max: MAX_PRICE_MILLI },
  { stateKey: 'priceP2Milli', descKey: 'priceP2', domId: 'priceP2Input', kind: 'price3', min: 0, max: MAX_PRICE_MILLI },
  { stateKey: 'priceP3Milli', descKey: 'priceP3', domId: 'priceP3Input', kind: 'price3', min: 0, max: MAX_PRICE_MILLI }
]);

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    state: cleanState,
    snapshot,
    dateCtx,
    pvpcEligible: Boolean(out.pvpcEligible),
    ieeMinApplied: Boolean(out.ieeMinApplied),
    llanoPct: intOut('llanoPct'),
    potenciaP1Cents: intOut('potenciaP1Cents'),
    potenciaP2Cents: intOut('potenciaP2Cents'),
    potenciaTotalCents: intOut('potenciaTotalCents'),
    energiaP1Cents: intOut('energiaP1Cents'),
    energiaP2Cents: intOut('energiaP2Cents'),
    energiaP3Cents: intOut('energiaP3Cents'),
    energiaTotalCents: intOut('energiaTotalCents'),
    ieeBaseCents: intOut('ieeBaseCents'),
    ieeCents: intOut('ieeCents'),
    alquilerCents: intOut('alquilerCents'),
    ivaBaseCents: intOut('ivaBaseCents'),
    ivaCents: intOut('ivaCents'),
    taxesTotalCents: intOut('taxesTotalCents'),
    totalMonthlyCents: intOut('totalMonthlyCents'),
    totalAnnualCents: intOut('totalAnnualCents'),
    hasConsumption: Boolean(out.hasConsumption),
    effectiveGrossMilliEur: intOut('effectiveGrossMilliEur'),
    optPowerDropCenti: intOut('optPowerDropCenti'),
    optPowerGrossAnnualCents: intOut('optPowerGrossAnnualCents'),
    optShiftPct: intOut('optShiftPct'),
    optShiftKwhCenti: intOut('optShiftKwhCenti'),
    optShiftGrossAnnualCents: intOut('optShiftGrossAnnualCents'),
    optTotalAnnualCents: intOut('optTotalAnnualCents')
  };
}

function evaluateRuntimeWithDrafts(state = DEFAULT_STATE, drafts = {}, options = {}) {
  const now = options.now instanceof Date ? options.now : new Date();
  const dateCtx = CK.resolveUiEvaluationDate(DESCRIPTOR, options.evaluationDate, now);
  if (dateCtx.status === 'notApplicable') {
    return {
      ok: false,
      status: 'notApplicable',
      errorDomId: null,
      errorKind: 'date',
      reason: dateCtx.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const cleanRuntime = { ...normalizeStateRuntime(state) };

  for (const fSpec of RUNTIME_FIELD_SPECS) {
    if (Object.hasOwn(drafts, fSpec.stateKey)) {
      const rawDraft = drafts[fSpec.stateKey] === '__BAD_INPUT__' ? '' : String(drafts[fSpec.stateKey]);
      const parsed = (fSpec.kind === 'int' || fSpec.kind === 'pct')
        ? parseStrictInt(rawDraft, { min: fSpec.min, max: fSpec.max })
        : parseStrictDecimal(rawDraft, { digits: fSpec.kind === 'kw2' ? 2 : 3, min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return {
          ok: false,
          status: parsed.status,
          errorDomId: fSpec.domId,
          errorKind: fSpec.kind,
          reason: parsed.reason,
          actionsAllowed: false,
          snapshot: null,
          dateCtx
        };
      }
      cleanRuntime[fSpec.stateKey] = parsed.value;
    }
  }

  // Explicit cross-field validation without silent clamping: puntaPct + vallePct <= 100
  if (cleanRuntime.puntaPct + cleanRuntime.vallePct > 100) {
    const offendingDomId = Object.hasOwn(drafts, 'puntaPct') ? 'puntaPctInput' : 'vallePctInput';
    return {
      ok: false,
      status: 'outOfRange',
      errorDomId: offendingDomId,
      errorKind: 'splitSum',
      reason: 'punta-plus-valle-gt-100',
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }

  const engineInputs = {
    p1Kw: CK.formatMinorToDecimalString(BigInt(cleanRuntime.p1KwCenti), 2, ','),
    p2Kw: CK.formatMinorToDecimalString(BigInt(cleanRuntime.p2KwCenti), 2, ','),
    monthlyKwh: String(cleanRuntime.monthlyKwh),
    puntaPct: String(cleanRuntime.puntaPct),
    vallePct: String(cleanRuntime.vallePct),
    priceP1: CK.formatMinorToDecimalString(BigInt(cleanRuntime.priceP1Milli), 3, ','),
    priceP2: CK.formatMinorToDecimalString(BigInt(cleanRuntime.priceP2Milli), 3, ','),
    priceP3: CK.formatMinorToDecimalString(BigInt(cleanRuntime.priceP3Milli), 3, ',')
  };

  const evalRes = kitEngine.evaluate(engineInputs, {
    evaluationDate: dateCtx.evaluationDate,
    now
  });
  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return {
      ok: false,
      status: evalRes.status,
      errorDomId: null,
      errorKind: 'engine',
      reason: evalRes.reason,
      actionsAllowed: false,
      snapshot: null,
      dateCtx
    };
  }
  return projectSnapshotToResult(cleanRuntime, evalRes.snapshot, dateCtx);
}

function computeBill2TD(input = {}, options = {}) {
  const src = input && typeof input === 'object' ? input : {};
  const runtimePatch = { ...DEFAULT_STATE };

  for (const fSpec of RUNTIME_FIELD_SPECS) {
    const hasDesc = Object.hasOwn(src, fSpec.descKey) && fSpec.descKey !== fSpec.stateKey;
    const rawVal = hasDesc ? src[fSpec.descKey] : src[fSpec.stateKey];
    if (rawVal === undefined) continue;

    if (typeof rawVal === 'string') {
      const parsed = (fSpec.kind === 'int' || fSpec.kind === 'pct')
        ? parseStrictInt(rawVal, { min: fSpec.min, max: fSpec.max })
        : parseStrictDecimal(rawVal, { digits: fSpec.kind === 'kw2' ? 2 : 3, min: fSpec.min, max: fSpec.max });
      if (!parsed.ok) {
        return { ok: false, status: parsed.status, errorField: fSpec.descKey, reason: parsed.reason, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = parsed.value;
    } else if (typeof rawVal === 'number') {
      if (!Number.isSafeInteger(rawVal) || rawVal < fSpec.min || rawVal > fSpec.max) {
        return { ok: false, status: 'outOfRange', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
      }
      runtimePatch[fSpec.stateKey] = rawVal;
    } else {
      return { ok: false, status: 'invalid', errorField: fSpec.stateKey, actionsAllowed: false, snapshot: null };
    }
  }

  if (runtimePatch.puntaPct + runtimePatch.vallePct > 100) {
    return { ok: false, status: 'outOfRange', errorField: 'vallePct', reason: 'punta-plus-valle-gt-100', actionsAllowed: false, snapshot: null };
  }

  const hasExplicitDateOrClock = src.evaluationDate !== undefined || options.evaluationDate !== undefined || options.now !== undefined;
  return evaluateRuntimeWithDrafts(runtimePatch, {}, {
    evaluationDate: src.evaluationDate ?? options.evaluationDate ?? (hasExplicitDateOrClock ? undefined : ACTIVE_RULESET.from),
    now: options.now
  });
}

return Object.freeze({
  LAW_META,
  isLawReviewDue,
  MAX_KW_CENTI,
  MAX_MONTHLY_KWH,
  MAX_PCT,
  MAX_PRICE_MILLI,
  ALQUILER_MONTHLY_CENTS,
  DEFAULT_STATE,
  PRESET_SCENARIOS,
  fmtEuro,
  fmtEuroCents,
  fmtEurPerKwhFromMilli,
  fmtKwFromCenti,
  fmtKwhFromCenti,
  fmtInt,
  formatScaledForInput,
  parseStrictInt,
  parseStrictDecimal,
  normalizeStateRuntime,
  detectMatchingPreset,
  encodeScenarioHash,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computeBill2TD
});
})();

if (typeof module !== 'undefined') {
  module.exports = EsLuzCalc;
}
