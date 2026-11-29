/**
 * Single source of truth for displaying and comparing NetRoot AI model pricing.
 * All prices already reflect upstream OpenRouter rates + platform margin from calculated_pricing.
 */

const safePos = (val) => {
  const n = Number(val);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function getPerMillionRates(model) {
  const cp = model?.calculated_pricing || {};
  const prompt = safePos(cp.prompt);
  const comp = safePos(cp.completion);
  const img = safePos(cp.image);
  const aud = safePos(cp.audio);

  const effectivePrompt = prompt > 0 ? prompt : (img > 0 && img < 0.001 ? img : (aud > 0 && aud < 0.001 ? aud : 0));
  const effectiveComp = comp > 0 ? comp : effectivePrompt;

  return {
    promptPer1M: effectivePrompt * 1_000_000,
    compPer1M: effectiveComp * 1_000_000,
  };
}

export function getModelPricingDisplay(model) {
  if (!model) {
    return { label: '—', cost: '—', unit: '', isFree: false, isVariable: false, numericCost: 0 };
  }

  const cat = model.media_category;
  const isVideo = cat === 'video';
  const isAudio = cat === 'audio';
  const isImage = cat === 'image';

  if (model.is_free) {
    const unit = isAudio ? 'free music generation' : isImage ? 'free image generation' : 'free tier';
    const label = isAudio ? 'Free Music' : isImage ? 'Free Image' : 'Free';
    return { label, cost: '$0.00', unit, isFree: true, isVariable: false, numericCost: 0 };
  }

  const cp = model.calculated_pricing || {};
  const v = safePos(cp.video);
  const a = safePos(cp.audio);
  const img = safePos(cp.image);
  const p = safePos(cp.prompt);
  const c = safePos(cp.completion);
  const req = safePos(cp.request);

  if (isVideo && v >= 0.001) {
    return { label: `$${v.toFixed(2)} / sec`, cost: `$${v.toFixed(2)}`, unit: 'sec of video', isFree: false, isVariable: false, numericCost: v };
  }
  if (isAudio && a >= 0.001) {
    return { label: `$${a.toFixed(3)} / req`, cost: `$${a.toFixed(3)}`, unit: 'synthesis / track', isFree: false, isVariable: false, numericCost: a };
  }
  if (img >= 0.001) {
    return { label: `$${img.toFixed(3)} / image`, cost: `$${img.toFixed(3)}`, unit: 'generated image', isFree: false, isVariable: false, numericCost: img };
  }

  const tokenRate = p > 0 ? p : (c > 0 ? c : (img > 0 ? img : (a > 0 ? a : (v > 0 ? v : 0))));
  if (tokenRate > 0) {
    const per1M = tokenRate * 1_000_000;
    return { label: `$${per1M.toFixed(2)} / 1M tok`, cost: `$${per1M.toFixed(2)}`, unit: 'per 1M tokens', isFree: false, isVariable: false, numericCost: tokenRate };
  }

  if (req > 0) {
    return { label: `$${req.toFixed(4)} / req`, cost: `$${req.toFixed(4)}`, unit: 'per request', isFree: false, isVariable: false, numericCost: req };
  }

  return isVideo
    ? { label: 'Varies by duration', cost: 'Varies', unit: 'by duration & res', isFree: false, isVariable: true, numericCost: 0 }
    : { label: 'Auto (Varies)', cost: 'Auto', unit: 'by routed model', isFree: false, isVariable: true, numericCost: 0 };
}

export function estimateModelSampleCost(model, words = 1000) {
  if (!model || model.is_free) return '0.00';
  const cp = model.calculated_pricing || {};
  const prompt = safePos(cp.prompt);
  const comp = safePos(cp.completion);
  const img = safePos(cp.image);
  const v = safePos(cp.video);
  const a = safePos(cp.audio);

  const calcTokens = Math.round(words * 1.33);
  const promptTokens = Math.round(calcTokens * 0.3);
  const compTokens = Math.round(calcTokens * 0.7);

  if (prompt > 0 || comp > 0) {
    return ((promptTokens * prompt) + (compTokens * comp)).toFixed(4);
  }
  if (img > 0 && img < 0.001) {
    return (calcTokens * img).toFixed(4);
  }
  if (a > 0 && a < 0.001) {
    return (calcTokens * a).toFixed(4);
  }
  const unitCost = img || v || a;
  return unitCost > 0 ? unitCost.toFixed(4) : null;
}
