# Tests

The transliteration engine is pure JavaScript with no DOM, so it can be tested
with Node's built-in test runner — no install step.

```sh
node --test tests/
```

or, through npm:

```sh
npm test
```

`translit.test.mjs` covers the five transliterated languages, dictionary words,
Unicode block correctness, and that spaces, punctuation and digits survive a
conversion.
