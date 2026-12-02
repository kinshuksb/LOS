import test from "node:test";
import assert from "node:assert/strict";

import {
    hasTranslit,
    transliterate,
    transliterateText
} from "../js/core/translit.js";

const DEVANAGARI = /^[\u0900-\u097F]+$/;
const BENGALI = /^[\u0980-\u09FF]+$/;
const TAMIL = /^[\u0B80-\u0BFF]+$/;
const TELUGU = /^[\u0C00-\u0CFF]+$/;

test("hasTranslit covers the five transliterated languages only", () => {
    for (const code of ["hi", "mr", "bn", "ta", "te"]) {
        assert.equal(hasTranslit(code), true, code);
    }
    assert.equal(hasTranslit("en"), false);
    assert.equal(hasTranslit("fr"), false);
});

test("Hindi dictionary words keep their real spelling", () => {
    assert.equal(transliterate("namaste", "hi"), "नमस्ते");
    assert.equal(transliterate("dost", "hi"), "दोस्त");
    assert.equal(transliterate("hindi", "hi"), "हिंदी");
    assert.equal(transliterate("dhanyavad", "hi"), "धन्यवाद");
    assert.equal(transliterate("kya", "hi"), "क्या");
    assert.equal(transliterate("computer", "hi"), "कंप्यूटर");
    assert.equal(transliterate("school", "hi"), "स्कूल");
});

test("Hindi fallback stays inside the Devanagari block", () => {
    const result = transliterate("bharat", "hi");
    assert.ok(result.length > 0, "expected output");
    assert.match(result, DEVANAGARI);
});

test("Marathi dictionary words keep their real spelling", () => {
    assert.equal(transliterate("namaskar", "mr"), "नमस्कार");
    assert.equal(transliterate("marathi", "mr"), "मराठी");
    assert.equal(transliterate("ahe", "mr"), "आहे");
});

test("Bengali output uses the Bengali block", () => {
    const result = transliterate("namaste", "bn");
    assert.ok(result.length > 0);
    assert.match(result, BENGALI);
});

test("Tamil output uses the Tamil block", () => {
    const result = transliterate("namaste", "ta");
    assert.ok(result.length > 0);
    assert.match(result, TAMIL);
});

test("Telugu output uses the Telugu block", () => {
    const result = transliterate("namaste", "te");
    assert.ok(result.length > 0);
    assert.match(result, TELUGU);
});

test("transliterateText keeps spaces and punctuation", () => {
    const result = transliterateText("namaste dost!", "hi");
    assert.ok(result.includes("नमस्ते"), result);
    assert.ok(result.includes(" "), "space preserved");
    assert.ok(result.endsWith("!"), "exclamation mark preserved");
});

test("digits and punctuation pass through untouched", () => {
    assert.equal(transliterateText("1234, 56!", "hi"), "1234, 56!");
    assert.equal(transliterateText("hello, world.", "en"), "hello, world.");
});

test("unknown Latin letters still produce output", () => {
    for (const lang of ["hi", "mr", "bn", "ta", "te"]) {
        const result = transliterate("qzx", lang);
        assert.ok(result.length > 0, lang);
        assert.notEqual(result, "qzx", lang);
    }
});
