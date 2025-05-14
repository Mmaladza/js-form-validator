/**
 * js-form-validator
 * Zero-dependency form validation library
 */

const RULES = {
  required: (val) => val !== null && val !== undefined && String(val).trim() !== '',
  email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val)),
  minLength: (val, n) => String(val).length >= Number(n),
  maxLength: (val, n) => String(val).length <= Number(n),
  numeric: (val) => !isNaN(parseFloat(val)) && isFinite(val),
};

const MESSAGES = {
  required: 'This field is required.',
  email: 'Please enter a valid email address.',
  minLength: (n) => `Must be at least ${n} characters.`,
  maxLength: (n) => `Must be no more than ${n} characters.`,
  numeric: 'Please enter a valid number.',
};

/**
 * @param {*} value
 * @param {string[]} rules
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validate(value, rules) {
  const errors = [];
  for (const rule of rules) {
    const [name, ...params] = rule.split(':');
    if (!RULES[name]) throw new Error(`Unknown rule: ${name}`);
    if (!RULES[name](value, ...params)) {
      const msg = typeof MESSAGES[name] === 'function'
        ? MESSAGES[name](...params)
        : MESSAGES[name];
      errors.push(msg);
    }
  }
  return { valid: errors.length === 0, errors };
}

export function validateForm(data, schema) {
  const result = {};
  let allValid = true;
  for (const [field, rules] of Object.entries(schema)) {
    const r = validate(data[field], rules);
    result[field] = r;
    if (!r.valid) allValid = false;
  }
  return { valid: allValid, fields: result };
}
