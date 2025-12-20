/**
 * js-form-validator v0.3.0
 * Supports sync and async rules.
 */

const SYNC_RULES = {
  required:  (val)          => val !== null && val !== undefined && String(val).trim() !== '',
  email:     (val)          => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val)),
  url:       (val)          => { try { new URL(val); return true; } catch { return false; } },
  minLength: (val, n)       => String(val).length >= Number(n),
  maxLength: (val, n)       => String(val).length <= Number(n),
  min:       (val, n)       => Number(val) >= Number(n),
  max:       (val, n)       => Number(val) <= Number(n),
  numeric:   (val)          => !isNaN(parseFloat(val)) && isFinite(val),
  pattern:   (val, regex)   => new RegExp(regex).test(String(val)),
  in:        (val, ...opts) => opts.includes(String(val)),
};

const MESSAGES = {
  required:  () => 'This field is required.',
  email:     () => 'Please enter a valid email address.',
  url:       () => 'Please enter a valid URL.',
  minLength: (n) => `Must be at least ${n} characters.`,
  maxLength: (n) => `Must be no more than ${n} characters.`,
  min:       (n) => `Must be at least ${n}.`,
  max:       (n) => `Must be no more than ${n}.`,
  numeric:   () => 'Please enter a valid number.',
  pattern:   () => 'Invalid format.',
  in:        (...opts) => `Must be one of: ${opts.join(', ')}.`,
};

const _customRules = {};

export function addRule(name, fn, message) {
  _customRules[name] = { fn, message };
}

export function validate(value, rules) {
  const errors = [];
  for (const rule of rules) {
    const [name, ...params] = rule.split(':');
    if (_customRules[name]) {
      if (!_customRules[name].fn(value, ...params)) errors.push(_customRules[name].message);
      continue;
    }
    if (!SYNC_RULES[name]) throw new Error(`Unknown rule: ${name}`);
    if (!SYNC_RULES[name](value, ...params)) errors.push(MESSAGES[name](...params));
  }
  return { valid: errors.length === 0, errors };
}

export async function validateAsync(value, rules, asyncRules = {}) {
  const sync = validate(value, rules.filter(r => !asyncRules[r.split(':')[0]]));
  const asyncErrors = [];
  for (const [name, fn] of Object.entries(asyncRules)) {
    const ok = await fn(value);
    if (!ok) asyncErrors.push(`Validation failed: ${name}`);
  }
  const errors = [...sync.errors, ...asyncErrors];
  return { valid: errors.length === 0, errors };
}

export function validateForm(data, schema) {
  const result = {};
  let allValid = true;
  for (const [field, rules] of Object.entries(schema)) {
    const r = validate(data[field] ?? '', rules);
    result[field] = r;
    if (!r.valid) allValid = false;
  }
  return { valid: allValid, fields: result };
}
