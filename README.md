# js-form-validator

Zero-dependency form validation for the browser and Node.js.

```js
import { validate } from './validator.js';

const result = validate('hello@example.com', ['required', 'email']);
console.log(result.valid); // true
```
