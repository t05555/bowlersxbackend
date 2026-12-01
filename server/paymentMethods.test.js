import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizePaymentMethod } from './paymentMethods.js';

for (const method of ['etransfer', 'applepay']) {
  test(`normalizes ${method} as a supported payment method`, () => {
    assert.equal(normalizePaymentMethod(method), method);
    assert.equal(normalizePaymentMethod(method.toUpperCase()), method);
  });
}
