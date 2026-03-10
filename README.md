# js-form-validator

Zero-dependency JavaScript form validation library with chainable rules.

## Install

```bash
npm install js-form-validator
# or just copy validator.js into your project
```

## Usage

```js
import { validate, validateForm, addRule } from './validator.js';

// Single field
const r = validate('hello@example.com', ['required', 'email']);
// { valid: true, errors: [] }

// Form validation
const form = validateForm(
  { username: 'al', email: 'bad' },
  { username: ['required', 'minLength:3'], email: ['required', 'email'] }
);
// { valid: false, fields: { username: { valid: false, ... }, email: { valid: false, ... } } }

// Custom rule
addRule('phone', (v) => /^\+?[\d\s\-]{7,15}$/.test(v), 'Invalid phone number.');
```

## Built-in rules

| Rule | Example | Description |
|------|---------|-------------|
| `required` | `required` | Non-empty value |
| `email` | `email` | Valid email |
| `url` | `url` | Valid URL |
| `minLength:n` | `minLength:3` | Min string length |
| `maxLength:n` | `maxLength:100` | Max string length |
| `min:n` | `min:0` | Numeric minimum |
| `max:n` | `max:100` | Numeric maximum |
| `numeric` | `numeric` | Number check |
| `pattern:regex` | `pattern:^\d{4}$` | Regex match |
| `in:a:b:c` | `in:yes:no` | Enum check |

## License

MIT
