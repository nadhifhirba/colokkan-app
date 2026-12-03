const test = require('node:test');
const assert = require('node:assert');
const { json, parseJsonBody, getAdminToken } = require('../netlify/functions/_lib/http');
const cafes = require('../netlify/functions/_lib/cafes');

test('json() sets a no-store JSON response', () => {
    const res = json(200, { ok: true });
    assert.strictEqual(res.statusCode, 200);
    assert.match(res.headers['Content-Type'], /application\/json/);
    assert.strictEqual(res.headers['Cache-Control'], 'no-store');
    assert.deepStrictEqual(JSON.parse(res.body), { ok: true });
});

test('parseJsonBody() returns an empty object when there is no body', () => {
    assert.deepStrictEqual(parseJsonBody({}), {});
});

test('parseJsonBody() throws a readable error on malformed JSON', () => {
    assert.throws(() => parseJsonBody({ body: '{nope' }), /Invalid JSON payload/);
});

test('getAdminToken() reads the x-admin-token header in either case', () => {
    assert.strictEqual(getAdminToken({ headers: { 'x-admin-token': 'abc' } }), 'abc');
    assert.strictEqual(getAdminToken({ headers: { 'X-Admin-Token': 'abc' } }), 'abc');
});

test('getAdminToken() falls back to a Bearer token', () => {
    assert.strictEqual(getAdminToken({ headers: { authorization: 'Bearer xyz' } }), 'xyz');
});

test('getAdminToken() returns an empty string when nothing is supplied', () => {
    assert.strictEqual(getAdminToken({ headers: {} }), '');
    assert.strictEqual(getAdminToken({ headers: { authorization: 'Basic abc' } }), '');
});

test('slugify() produces a url-safe slug', () => {
    assert.strictEqual(cafes.slugify('1/15 Coffee (Senopati)'), '115-coffee-senopati');
    assert.strictEqual(cafes.slugify('  Kopi  Kenangan  '), 'kopi-kenangan');
    assert.strictEqual(cafes.slugify('Café Étoile'), 'cafe-etoile');
});
