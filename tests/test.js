import { validate, validateForm } from '../validator.js';

let passed = 0, failed = 0;

function assert(cond, label) {
  if (cond) { console.log(`  PASS  ${label}`); passed++; }
  else       { console.error(`  FAIL  ${label}`); failed++; }
}

// required
assert(validate('hello', ['required']).valid, 'required: non-empty string');
assert(!validate('', ['required']).valid, 'required: empty string');
assert(!validate(null, ['required']).valid, 'required: null');

// email
assert(validate('user@example.com', ['email']).valid, 'email: valid');
assert(!validate('not-an-email', ['email']).valid, 'email: invalid');

// minLength / maxLength
assert(validate('hello', ['minLength:3']).valid, 'minLength: pass');
assert(!validate('hi', ['minLength:3']).valid, 'minLength: fail');
assert(validate('hi', ['maxLength:5']).valid, 'maxLength: pass');
assert(!validate('toolong', ['maxLength:5']).valid, 'maxLength: fail');

// numeric / min / max
assert(validate('42', ['numeric', 'min:0', 'max:100']).valid, 'numeric+range: pass');
assert(!validate('abc', ['numeric']).valid, 'numeric: fail');

// validateForm
const r = validateForm({ name: 'Alice', email: 'bad' }, {
  name: ['required', 'minLength:2'],
  email: ['required', 'email'],
});
assert(!r.valid, 'validateForm: invalid when email bad');
assert(r.fields.name.valid, 'validateForm: name valid');
assert(!r.fields.email.valid, 'validateForm: email invalid');

console.log(\`\n\${passed} passed, \${failed} failed\`);
if (failed > 0) process.exit(1);
