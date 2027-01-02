'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const luzCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof EsLuzCalc !== 'undefined' ? EsLuzCalc : null);

if (!luzCalcMod) {
  throw new Error('EsLuzCalc (calc.js) must be loaded before app.js');
}

const {
  LAW_META,
  isLawReviewDue,
  MAX_KW_CENTI,
  MAX_MONTHLY_KWH,
  MAX_PCT,
  MAX_PRICE_MILLI,
  DEFAULT_STATE,
  PRESET_SCENARIOS,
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
  evaluateRuntimeWithDrafts
} = luzCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266: Atomically retract every derived output, sub-metric, hint, and rule trace code on invalid draft
  const DERIVED_OUTPUT_IDS = [
    'traceRuleVal',
    'totalMonthlyOut',
    'totalAnnualOut',
    'barPotenciaVal',
    'barEnergiaVal',
    'barTaxesVal',
    'kpiPotenciaOut',
    'kpiPotenciaSub',
    'kpiEnergiaOut',
    'kpiEnergiaSub',
    'kpiTaxesOut',
    'kpiTaxesSub',
    'kpiSavingsOut',
    'kpiSavingsSub'
  ];

  const stateSchema = CalculatorKit.createStrictStateSchema({
    p1KwCenti: {
      type: 'int',
      min: 0,
      max: MAX_KW_CENTI,
      default: DEFAULT_STATE.p1KwCenti,
      v2String: true
    },
    p2KwCenti: {
      type: 'int',
      min: 0,
      max: MAX_KW_CENTI,
      default: DEFAULT_STATE.p2KwCenti,
      v2String: true
    },
    monthlyKwh: {
      type: 'int',
      min: 0,
      max: MAX_MONTHLY_KWH,
      default: DEFAULT_STATE.monthlyKwh,
      v2String: true
    },
    puntaPct: {
      type: 'int',
      min: 0,
      max: MAX_PCT,
      default: DEFAULT_STATE.puntaPct,
      v2String: true
    },
    vallePct: {
      type: 'int',
      min: 0,
      max: MAX_PCT,
      default: DEFAULT_STATE.vallePct,
      v2String: true
    },
    priceP1Milli: {
      type: 'int',
      min: 0,
      max: MAX_PRICE_MILLI,
      default: DEFAULT_STATE.priceP1Milli,
      v2String: true
    },
    priceP2Milli: {
      type: 'int',
      min: 0,
      max: MAX_PRICE_MILLI,
      default: DEFAULT_STATE.priceP2Milli,
      v2String: true
    },
    priceP3Milli: {
      type: 'int',
      min: 0,
      max: MAX_PRICE_MILLI,
      default: DEFAULT_STATE.priceP3Milli,
      v2String: true
    }
  }, {
    normalizeState: normalizeStateRuntime
  });

  const PRESET_BTN_MAP = [
    ['piso345', 'presetPisoBtn'],
    ['hogar460', 'presetHogarBtn'],
    ['familia575', 'presetFamiliaBtn'],
    ['evDual', 'presetEvDualBtn']
  ];

  const workbench = CalculatorKit.mountCalculatorWorkbench({
    appId: 'es-luz-2td',
    release: typeof RELEASE === 'string' ? RELEASE : '',
    messages,
    matchLanguage,
    detectLanguage,
    stateSchema,
    normalizeState: normalizeStateRuntime,
    parseHashState: () => parseScenarioHash(location.hash),
    isLawReviewDue,
    inputs: [
      {
        id: 'p1KwInput',
        field: 'p1KwCenti',
        parse: raw => parseStrictDecimal(raw, { digits: 2, min: 0, max: MAX_KW_CENTI }),
        formatDisplay: (val, { lang }) => formatScaledForInput(val, 2, lang),
        formatFocus: (val, { lang }) => formatScaledForInput(val, 2, lang),
        stepDownId: 'p1KwDown',
        stepUpId: 'p1KwUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_KW_CENTI
      },
      {
        id: 'p2KwInput',
        field: 'p2KwCenti',
        parse: raw => parseStrictDecimal(raw, { digits: 2, min: 0, max: MAX_KW_CENTI }),
        formatDisplay: (val, { lang }) => formatScaledForInput(val, 2, lang),
        formatFocus: (val, { lang }) => formatScaledForInput(val, 2, lang),
        stepDownId: 'p2KwDown',
        stepUpId: 'p2KwUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_KW_CENTI
      },
      {
        id: 'monthlyKwhInput',
        field: 'monthlyKwh',
        parse: raw => parseStrictInt(raw, { min: 0, max: MAX_MONTHLY_KWH }),
        formatDisplay: val => String(val),
        formatFocus: val => String(val),
        stepDownId: 'kwhDown',
        stepUpId: 'kwhUp',
        stepDelta: 50,
        stepMin: 0,
        stepMax: MAX_MONTHLY_KWH
      },
      {
        id: 'puntaPctInput',
        field: 'puntaPct',
        parse: raw => parseStrictInt(raw, { min: 0, max: MAX_PCT }),
        formatDisplay: val => String(val),
        formatFocus: val => String(val),
        stepDownId: 'puntaDown',
        stepUpId: 'puntaUp',
        stepDelta: 5,
        stepMin: 0,
        stepMax: MAX_PCT
      },
      {
        id: 'vallePctInput',
        field: 'vallePct',
        parse: raw => parseStrictInt(raw, { min: 0, max: MAX_PCT }),
        formatDisplay: val => String(val),
        formatFocus: val => String(val),
        stepDownId: 'valleDown',
        stepUpId: 'valleUp',
        stepDelta: 5,
        stepMin: 0,
        stepMax: MAX_PCT
      },
      {
        id: 'priceP1Input',
        field: 'priceP1Milli',
        parse: raw => parseStrictDecimal(raw, { digits: 3, min: 0, max: MAX_PRICE_MILLI }),
        formatDisplay: (val, { lang }) => formatScaledForInput(val, 3, lang),
        formatFocus: (val, { lang }) => formatScaledForInput(val, 3, lang),
        stepDownId: 'priceP1Down',
        stepUpId: 'priceP1Up',
        stepDelta: 10,
        stepMin: 0,
        stepMax: MAX_PRICE_MILLI
      },
      {
        id: 'priceP2Input',
        field: 'priceP2Milli',
        parse: raw => parseStrictDecimal(raw, { digits: 3, min: 0, max: MAX_PRICE_MILLI }),
        formatDisplay: (val, { lang }) => formatScaledForInput(val, 3, lang),
        formatFocus: (val, { lang }) => formatScaledForInput(val, 3, lang),
        stepDownId: 'priceP2Down',
        stepUpId: 'priceP2Up',
        stepDelta: 10,
        stepMin: 0,
        stepMax: MAX_PRICE_MILLI
      },
      {
        id: 'priceP3Input',
        field: 'priceP3Milli',
        parse: raw => parseStrictDecimal(raw, { digits: 3, min: 0, max: MAX_PRICE_MILLI }),
        formatDisplay: (val, { lang }) => formatScaledForInput(val, 3, lang),
        formatFocus: (val, { lang }) => formatScaledForInput(val, 3, lang),
        stepDownId: 'priceP3Down',
        stepUpId: 'priceP3Up',
        stepDelta: 10,
        stepMin: 0,
        stepMax: MAX_PRICE_MILLI
      }
    ],
    renderView({ state, drafts, hasDraftError, lang, t }) {
      const activeDraftKeys = Object.keys(drafts);
      const matchedPreset = activeDraftKeys.length > 0 ? null : detectMatchingPreset(state);
      for (const [key, btnId] of PRESET_BTN_MAP) {
        const btn = el(btnId);
        if (btn) btn.setAttribute('aria-pressed', String(matchedPreset === key));
      }

      const previousInvalid = document.querySelector('input[aria-invalid]');
      if (previousInvalid) {
        previousInvalid.removeAttribute('aria-invalid');
        previousInvalid.removeAttribute('aria-describedby');
      }
      const existingErr = el('fieldError');

      const res = evaluateRuntimeWithDrafts(state, drafts);
      const lawBannerEl = el('lawReview');
      if (lawBannerEl) {
        lawBannerEl.hidden = !(
          isLawReviewDue() ||
          Boolean(res?.dateCtx?.staleRuleFallback) ||
          Boolean(res?.dateCtx?.reviewDue)
        );
      }

      const pill = el('statusPill');
      const banner = el('insightBanner');
      const llanoHint = el('llanoInlineHint');

      if (!res.ok || (hasDraftError && activeDraftKeys.length > 0)) {
        const badInput = res.errorDomId ? el(res.errorDomId) : null;
        const minAttr = badInput?.dataset.min || '0';
        const maxAttr = badInput?.dataset.max || '';
        let errMsg = t.dateNotApplicableHint;
        if (res.status !== 'notApplicable') {
          if (res.errorKind === 'splitSum') errMsg = t.invalidSplitSum;
          else if (res.errorKind === 'kw2') errMsg = t.invalidKwFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
          else if (res.errorKind === 'int') errMsg = t.invalidIntFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
          else if (res.errorKind === 'pct') errMsg = t.invalidPctFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
          else errMsg = t.invalidPriceFmt.replaceAll('{min}', minAttr).replaceAll('{max}', maxAttr);
        }

        if (badInput) {
          const errorNode = existingErr || document.createElement('small');
          errorNode.id = 'fieldError';
          errorNode.className = 'field-error';
          errorNode.setAttribute('role', 'alert');
          errorNode.textContent = errMsg;
          badInput.closest('.field').append(errorNode);
          badInput.setAttribute('aria-invalid', 'true');
          badInput.setAttribute('aria-describedby', errorNode.id);
        } else if (existingErr) {
          existingErr.remove();
        }

        if (llanoHint) {
          llanoHint.textContent = res.errorKind === 'splitSum'
            ? t.llanoInvalidLabel
            : t.llanoInlineFmt.replaceAll('{pct}', '—');
        }

        for (const id of DERIVED_OUTPUT_IDS) {
          const node = el(id);
          if (node) node.textContent = '—';
        }
        el('barPotenciaFill').style.width = '0%';
        el('barEnergiaFill').style.width = '0%';
        el('barTaxesFill').style.width = '0%';
        pill.dataset.status = 'warn';
        pill.textContent = t.statusPaused;
        banner.dataset.tone = 'warn';
        banner.textContent = errMsg;
        return { actionsAllowed: false, snapshot: null };
      }

      if (existingErr) existingErr.remove();

      if (llanoHint) {
        llanoHint.textContent = t.llanoInlineFmt.replaceAll('{pct}', String(res.llanoPct));
      }

      const traceNode = el('traceRuleVal');
      if (traceNode && res.snapshot) {
        traceNode.textContent = `${res.snapshot.ruleSetId} · ${res.snapshot.evaluationDate}`;
      }

      const perMo = t.perMonthSuffix;
      const perYr = t.perYearSuffix;
      const unitStr = res.hasConsumption
        ? fmtEurPerKwhFromMilli(res.effectiveGrossMilliEur, lang)
        : t.unitNaZeroKwh;

      el('totalMonthlyOut').textContent = `${fmtEuroCents(res.totalMonthlyCents, lang)}${perMo}`;
      el('totalAnnualOut').textContent = `${fmtEuroCents(res.totalAnnualCents, lang)}${perYr}`;

      pill.dataset.status = 'ok';
      pill.textContent = res.hasConsumption
        ? t.statusReadyFmt.replaceAll('{unit}', unitStr)
        : t.statusZeroKwh;

      const taxesAndMeterCents = res.taxesTotalCents + res.alquilerCents;
      const maxBar = Math.max(res.potenciaTotalCents, res.energiaTotalCents, taxesAndMeterCents, 100);
      const barPct = v => (v > 0 ? Math.min(100, Math.max(4, (v / maxBar) * 100)) : 0);

      el('barPotenciaFill').style.width = `${barPct(res.potenciaTotalCents).toFixed(1)}%`;
      el('barEnergiaFill').style.width = `${barPct(res.energiaTotalCents).toFixed(1)}%`;
      el('barTaxesFill').style.width = `${barPct(taxesAndMeterCents).toFixed(1)}%`;

      el('barPotenciaVal').textContent = fmtEuroCents(res.potenciaTotalCents, lang);
      el('barEnergiaVal').textContent = fmtEuroCents(res.energiaTotalCents, lang);
      el('barTaxesVal').textContent = fmtEuroCents(taxesAndMeterCents, lang);

      // 4 KPI cells
      el('kpiPotenciaOut').textContent = fmtEuroCents(res.potenciaTotalCents, lang);
      el('kpiPotenciaSub').textContent = t.kpiPotenciaSubFmt
        .replaceAll('{p1}', fmtEuroCents(res.potenciaP1Cents, lang))
        .replaceAll('{p2}', fmtEuroCents(res.potenciaP2Cents, lang));

      el('kpiEnergiaOut').textContent = fmtEuroCents(res.energiaTotalCents, lang);
      el('kpiEnergiaSub').textContent = t.kpiEnergiaSubFmt
        .replaceAll('{p1}', fmtEuroCents(res.energiaP1Cents, lang))
        .replaceAll('{p2}', fmtEuroCents(res.energiaP2Cents, lang))
        .replaceAll('{p3}', fmtEuroCents(res.energiaP3Cents, lang));

      el('kpiTaxesOut').textContent = fmtEuroCents(taxesAndMeterCents, lang);
      el('kpiTaxesSub').textContent = t.kpiTaxesSubFmt
        .replaceAll('{iee}', fmtEuroCents(res.ieeCents, lang))
        .replaceAll('{alq}', fmtEuroCents(res.alquilerCents, lang))
        .replaceAll('{iva}', fmtEuroCents(res.ivaCents, lang));

      el('kpiSavingsOut').textContent = `${fmtEuroCents(res.optTotalAnnualCents, lang)}${perYr}`;
      el('kpiSavingsSub').textContent = res.optTotalAnnualCents > 0
        ? t.kpiSavingsSubFmt
            .replaceAll('{drop}', fmtKwFromCenti(res.optPowerDropCenti, lang))
            .replaceAll('{pw}', fmtEuroCents(res.optPowerGrossAnnualCents, lang))
            .replaceAll('{sh}', String(res.optShiftPct))
            .replaceAll('{kwhSh}', fmtKwhFromCenti(res.optShiftKwhCenti, lang))
            .replaceAll('{en}', fmtEuroCents(res.optShiftGrossAnnualCents, lang))
        : t.kpiSavingsNoneSub;

      // Contextual insight copy covering 0 kWh, 0 kW, no-shift, and normal optimization cases
      banner.dataset.tone = 'ok';
      if (!res.hasConsumption && res.potenciaTotalCents === 0) {
        banner.textContent = t.insightMinimalFmt
          .replaceAll('{total}', fmtEuroCents(res.totalMonthlyCents, lang))
          .replaceAll('{alq}', fmtEuroCents(res.alquilerCents, lang))
          .replaceAll('{iva}', fmtEuroCents(res.ivaCents, lang));
      } else if (!res.hasConsumption) {
        banner.textContent = t.insightZeroKwhFmt
          .replaceAll('{total}', fmtEuroCents(res.totalMonthlyCents, lang))
          .replaceAll('{pot}', fmtEuroCents(res.potenciaTotalCents, lang))
          .replaceAll('{iee}', fmtEuroCents(res.ieeCents, lang))
          .replaceAll('{alq}', fmtEuroCents(res.alquilerCents, lang))
          .replaceAll('{iva}', fmtEuroCents(res.ivaCents, lang))
          .replaceAll('{drop}', fmtKwFromCenti(res.optPowerDropCenti, lang))
          .replaceAll('{pw}', fmtEuroCents(res.optPowerGrossAnnualCents, lang));
      } else if (res.optShiftGrossAnnualCents === 0) {
        banner.textContent = t.insightNoShiftFmt
          .replaceAll('{drop}', fmtKwFromCenti(res.optPowerDropCenti, lang))
          .replaceAll('{pw}', fmtEuroCents(res.optPowerGrossAnnualCents, lang));
      } else {
        banner.textContent = t.insightDefaultFmt
          .replaceAll('{drop}', fmtKwFromCenti(res.optPowerDropCenti, lang))
          .replaceAll('{pw}', fmtEuroCents(res.optPowerGrossAnnualCents, lang))
          .replaceAll('{sh}', String(res.optShiftPct))
          .replaceAll('{kwhSh}', fmtKwhFromCenti(res.optShiftKwhCenti, lang))
          .replaceAll('{en}', fmtEuroCents(res.optShiftGrossAnnualCents, lang))
          .replaceAll('{tot}', fmtEuroCents(res.optTotalAnnualCents, lang));
      }

      return res;
    },
    buildSharePayload({ evalResult: res, state, lang, t, includePrivateScenario, isShareAction }) {
      const isHttp = typeof location !== 'undefined' && /^https?:$/.test(location.protocol);
      const baseUrl = isHttp ? location.origin + location.pathname : '';

      // Default-deny Share privacy: omit personal contracted power, usage & rates unless explicitly opted in
      if (isShareAction && !includePrivateScenario) {
        const pubText = t.sharePublicText;
        const copyText = baseUrl ? `${pubText}\n${baseUrl}` : pubText;
        return {
          title: document.title,
          text: pubText,
          url: baseUrl,
          copyText,
          copiedMessage: t.shareCopied
        };
      }

      const unitStr = res.hasConsumption
        ? fmtEurPerKwhFromMilli(res.effectiveGrossMilliEur, lang)
        : t.unitNaZeroKwh;

      const summary = t.summaryTemplate
        .replaceAll('{p1}', fmtKwFromCenti(state.p1KwCenti, lang))
        .replaceAll('{p2}', fmtKwFromCenti(state.p2KwCenti, lang))
        .replaceAll('{kwh}', fmtInt(state.monthlyKwh, lang))
        .replaceAll('{pu}', String(state.puntaPct))
        .replaceAll('{ll}', String(res.llanoPct))
        .replaceAll('{va}', String(state.vallePct))
        .replaceAll('{pot}', fmtEuroCents(res.potenciaTotalCents, lang))
        .replaceAll('{en}', fmtEuroCents(res.energiaTotalCents, lang))
        .replaceAll('{iee}', fmtEuroCents(res.ieeCents, lang))
        .replaceAll('{alq}', fmtEuroCents(res.alquilerCents, lang))
        .replaceAll('{iva}', fmtEuroCents(res.ivaCents, lang))
        .replaceAll('{total}', fmtEuroCents(res.totalMonthlyCents, lang))
        .replaceAll('{annual}', fmtEuroCents(res.totalAnnualCents, lang))
        .replaceAll('{unit}', unitStr)
        .replaceAll('{optTot}', fmtEuroCents(res.optTotalAnnualCents, lang))
        .replaceAll('{drop}', fmtKwFromCenti(res.optPowerDropCenti, lang))
        .replaceAll('{optPw}', fmtEuroCents(res.optPowerGrossAnnualCents, lang))
        .replaceAll('{sh}', String(res.optShiftPct))
        .replaceAll('{kwhSh}', fmtKwhFromCenti(res.optShiftKwhCenti, lang))
        .replaceAll('{optSh}', fmtEuroCents(res.optShiftGrossAnnualCents, lang));

      const shareUrl = isHttp && includePrivateScenario ? baseUrl + encodeScenarioHash(state) : '';
      const bodyWithDisclaimer = `${summary}\n${t.disclaimerShort}`;
      const copyText = shareUrl ? `${bodyWithDisclaimer}\n${shareUrl}` : bodyWithDisclaimer;

      return {
        title: document.title,
        text: bodyWithDisclaimer,
        url: shareUrl,
        copyText,
        copiedMessage: shareUrl ? t.copiedSuccess : t.copied
      };
    },
    buildCsvRows({ evalResult: res, state, t }) {
      const rows = [
        [{ kind: 'text', value: t.csvColItem }, { kind: 'text', value: t.csvColValue }, { kind: 'text', value: t.csvColUnit }],
        [{ kind: 'text', value: t.csvRowP1Kw }, { kind: 'validated-number', minor: BigInt(state.p1KwCenti), digits: 2 }, { kind: 'text', value: t.csvUnitKw }],
        [{ kind: 'text', value: t.csvRowP2Kw }, { kind: 'validated-number', minor: BigInt(state.p2KwCenti), digits: 2 }, { kind: 'text', value: t.csvUnitKw }],
        [{ kind: 'text', value: t.csvRowMonthlyKwh }, { kind: 'validated-number', minor: BigInt(state.monthlyKwh), digits: 0 }, { kind: 'text', value: t.csvUnitKwhMo }],
        [{ kind: 'text', value: t.csvRowSplit }, { kind: 'text', value: `${state.puntaPct}/${res.llanoPct}/${state.vallePct}` }, { kind: 'text', value: t.csvUnitPct }],
        [{ kind: 'text', value: t.csvRowPriceP1 }, { kind: 'validated-number', minor: BigInt(state.priceP1Milli), digits: 3 }, { kind: 'text', value: t.csvUnitEurKwh }],
        [{ kind: 'text', value: t.csvRowPriceP2 }, { kind: 'validated-number', minor: BigInt(state.priceP2Milli), digits: 3 }, { kind: 'text', value: t.csvUnitEurKwh }],
        [{ kind: 'text', value: t.csvRowPriceP3 }, { kind: 'validated-number', minor: BigInt(state.priceP3Milli), digits: 3 }, { kind: 'text', value: t.csvUnitEurKwh }],
        [{ kind: 'text', value: t.csvRowPotenciaP1 }, { kind: 'validated-number', minor: BigInt(res.potenciaP1Cents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowPotenciaP2 }, { kind: 'validated-number', minor: BigInt(res.potenciaP2Cents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowPotenciaTotal }, { kind: 'validated-number', minor: BigInt(res.potenciaTotalCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowEnergiaP1 }, { kind: 'validated-number', minor: BigInt(res.energiaP1Cents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowEnergiaP2 }, { kind: 'validated-number', minor: BigInt(res.energiaP2Cents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowEnergiaP3 }, { kind: 'validated-number', minor: BigInt(res.energiaP3Cents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowEnergiaTotal }, { kind: 'validated-number', minor: BigInt(res.energiaTotalCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowIee }, { kind: 'validated-number', minor: BigInt(res.ieeCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowAlquiler }, { kind: 'validated-number', minor: BigInt(res.alquilerCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowIva }, { kind: 'validated-number', minor: BigInt(res.ivaCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowTotalMonthly }, { kind: 'validated-number', minor: BigInt(res.totalMonthlyCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurMo }],
        [{ kind: 'text', value: t.csvRowTotalAnnual }, { kind: 'validated-number', minor: BigInt(res.totalAnnualCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }]
      ];
      if (res.hasConsumption) {
        rows.push([
          { kind: 'text', value: t.csvRowEffectiveUnit },
          { kind: 'validated-number', minor: BigInt(res.effectiveGrossMilliEur), digits: 3 },
          { kind: 'text', value: t.csvUnitEurKwh }
        ]);
      } else {
        rows.push([
          { kind: 'text', value: t.csvRowEffectiveUnit },
          { kind: 'text', value: t.unitNaZeroKwh },
          { kind: 'text', value: t.csvUnitEurKwh }
        ]);
      }
      rows.push(
        [{ kind: 'text', value: t.csvRowOptPower }, { kind: 'validated-number', minor: BigInt(res.optPowerGrossAnnualCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowOptShift }, { kind: 'validated-number', minor: BigInt(res.optShiftGrossAnnualCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }],
        [{ kind: 'text', value: t.csvRowOptTotal }, { kind: 'validated-number', minor: BigInt(res.optTotalAnnualCents), digits: 2 }, { kind: 'text', value: t.csvUnitEurYr }]
      );
      return rows;
    }
  });

  for (const [key, btnId] of PRESET_BTN_MAP) {
    const btn = el(btnId);
    if (!btn) continue;
    btn.onclick = () => {
      const preset = PRESET_SCENARIOS[key];
      if (!preset) return;
      workbench.applyExternalState(
        { ...preset },
        { persist: true, pushToHistory: true, historyLabel: `preset-${key}` }
      );
    };
  }

  globalThis.webAppCanReload = () => Object.keys(workbench.getDrafts()).length === 0;
}

if (typeof module !== 'undefined') {
  module.exports = luzCalcMod;
}
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
