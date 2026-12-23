var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// patch.js
import { DurableObject } from "cloudflare:workers";
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
var Urgency = {
  VERY_LOW: "very-low",
  LOW: "low",
  NORMAL: "normal",
  HIGH: "high"
};
var WebPushError = class extends Error {
  static {
    __name(this, "WebPushError");
  }
  static {
    __name2(this, "WebPushError");
  }
  statusCode;
  headers;
  body;
  endpoint;
  constructor(message2, statusCode, headers, body2, endpoint) {
    super(message2);
    this.name = "WebPushError";
    this.statusCode = statusCode;
    this.headers = headers;
    this.body = body2;
    this.endpoint = endpoint;
  }
};
function base64UrlToUint8Array(base64url) {
  const base64 = base64url.replaceAll("-", "+").replaceAll("_", "/");
  const pad = (4 - base64.length % 4) % 4;
  const padded = base64 + "=".repeat(pad);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
__name(base64UrlToUint8Array, "base64UrlToUint8Array");
__name2(base64UrlToUint8Array, "base64UrlToUint8Array");
function uint8ArrayToBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}
__name(uint8ArrayToBase64Url, "uint8ArrayToBase64Url");
__name2(uint8ArrayToBase64Url, "uint8ArrayToBase64Url");
function validateBase64Url(value) {
  return /^[A-Za-z0-9\-_]+$/.test(value);
}
__name(validateBase64Url, "validateBase64Url");
__name2(validateBase64Url, "validateBase64Url");
var encoder = new TextEncoder();
var decoder = new TextDecoder();
var strictDecoder = new TextDecoder("utf-8", { fatal: true });
var UINT32_RANGE = 2 ** 32;
function concat(...buffers) {
  const size = buffers.reduce((acc, { length }) => acc + length, 0), buf = new Uint8Array(size);
  let i = 0;
  for (const buffer of buffers)
    buf.set(buffer, i), i += buffer.length;
  return buf;
}
__name(concat, "concat");
__name2(concat, "concat");
var NON_ASCII = /[^\x00-\x7f]/;
function encode(string) {
  if (typeof string == "string" && string.length >= 128) {
    if (NON_ASCII.test(string))
      throw new TypeError("non-ASCII string encountered in encode()");
    return encoder.encode(string);
  }
  const bytes = new Uint8Array(string.length);
  for (let i = 0; i < string.length; i++) {
    const code = string.charCodeAt(i);
    if (code > 127)
      throw new TypeError("non-ASCII string encountered in encode()");
    bytes[i] = code;
  }
  return bytes;
}
__name(encode, "encode");
__name2(encode, "encode");
function encodeBase64(input, url = false) {
  if (Uint8Array.prototype.toBase64)
    return input.toBase64({ alphabet: url ? "base64url" : "base64", omitPadding: url });
  const CHUNK_SIZE = 32768, arr = [];
  for (let i = 0; i < input.length; i += CHUNK_SIZE)
    arr.push(String.fromCharCode.apply(null, input.subarray(i, i + CHUNK_SIZE)));
  const encoded = btoa(arr.join(""));
  return url ? encoded.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_") : encoded;
}
__name(encodeBase64, "encodeBase64");
__name2(encodeBase64, "encodeBase64");
function decodeBase64(encoded, url = false) {
  if (Uint8Array.fromBase64)
    return Uint8Array.fromBase64(encoded, { alphabet: url ? "base64url" : "base64" });
  if (url) {
    if (encoded.includes("+") || encoded.includes("/"))
      throw new TypeError("Invalid base64url");
    encoded = encoded.replace(/-/g, "+").replace(/_/g, "/");
  }
  const binary = atob(encoded), bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++)
    bytes[i] = binary.charCodeAt(i);
  return bytes;
}
__name(decodeBase64, "decodeBase64");
__name2(decodeBase64, "decodeBase64");
var JOSEError = class extends Error {
  static {
    __name(this, "JOSEError");
  }
  static {
    __name2(this, "JOSEError");
  }
  static code = "ERR_JOSE_GENERIC";
  code = "ERR_JOSE_GENERIC";
  constructor(message2, options) {
    super(message2, options), this.name = this.constructor.name, Error.captureStackTrace?.(this, this.constructor);
  }
};
var JOSENotSupported = class extends JOSEError {
  static {
    __name(this, "JOSENotSupported");
  }
  static {
    __name2(this, "JOSENotSupported");
  }
  static code = "ERR_JOSE_NOT_SUPPORTED";
  code = "ERR_JOSE_NOT_SUPPORTED";
};
var JWSInvalid = class extends JOSEError {
  static {
    __name(this, "JWSInvalid");
  }
  static {
    __name2(this, "JWSInvalid");
  }
  static code = "ERR_JWS_INVALID";
  code = "ERR_JWS_INVALID";
};
var JWTInvalid = class extends JOSEError {
  static {
    __name(this, "JWTInvalid");
  }
  static {
    __name2(this, "JWTInvalid");
  }
  static code = "ERR_JWT_INVALID";
  code = "ERR_JWT_INVALID";
};
var invalid = "The input to be decoded is not correctly encoded.";
function decode(input) {
  try {
    return decodeBase64(typeof input == "string" ? input : decoder.decode(input), true);
  } catch (cause) {
    throw new TypeError(invalid, { cause });
  }
}
__name(decode, "decode");
__name2(decode, "decode");
function encode2(input) {
  return encodeBase64(typeof input == "string" ? encoder.encode(input) : input, true);
}
__name(encode2, "encode2");
__name2(encode2, "encode");
function isObject(input) {
  if (typeof input != "object" || input === null || Object.prototype.toString.call(input) !== "[object Object]")
    return false;
  const prototype = Object.getPrototypeOf(input);
  return prototype === null || Object.getPrototypeOf(prototype) === null;
}
__name(isObject, "isObject");
__name2(isObject, "isObject");
function isDisjoint(...headers) {
  const parameters = /* @__PURE__ */ new Set();
  for (const header of headers)
    if (header)
      for (const parameter of Object.keys(header)) {
        if (parameters.has(parameter))
          return false;
        parameters.add(parameter);
      }
  return true;
}
__name(isDisjoint, "isDisjoint");
__name2(isDisjoint, "isDisjoint");
function assertNotSet(value, name) {
  if (value !== void 0)
    throw new TypeError(`${name} can only be called once`);
}
__name(assertNotSet, "assertNotSet");
__name2(assertNotSet, "assertNotSet");
var JWS_RECOGNIZED = { __proto__: null, b64: true };
function validateCritDuplicates(Err, protectedHeader) {
  const { crit } = protectedHeader ?? {};
  if (Array.isArray(crit) && new Set(crit).size !== crit.length)
    throw new Err('"crit" (Critical) Header Parameter MUST NOT contain duplicate values');
}
__name(validateCritDuplicates, "validateCritDuplicates");
__name2(validateCritDuplicates, "validateCritDuplicates");
function validateCrit(Err, recognizedDefault, recognizedOption, protectedHeader, joseHeader) {
  if (joseHeader.crit !== void 0 && protectedHeader?.crit === void 0)
    throw new Err('"crit" (Critical) Header Parameter MUST be integrity protected');
  if (!protectedHeader || protectedHeader.crit === void 0)
    return [];
  if (!Array.isArray(protectedHeader.crit) || protectedHeader.crit.length === 0 || protectedHeader.crit.some((input) => typeof input != "string" || input.length === 0))
    throw new Err('"crit" (Critical) Header Parameter MUST be an array of non-empty strings when present');
  const recognized = recognizedOption === void 0 ? recognizedDefault : { __proto__: null, ...recognizedOption, ...recognizedDefault };
  for (const parameter of protectedHeader.crit) {
    if (!(parameter in recognized))
      throw new JOSENotSupported(`Extension Header Parameter "${parameter}" is not recognized`);
    if (!Object.hasOwn(joseHeader, parameter) || joseHeader[parameter] === void 0)
      throw new Err(`Extension Header Parameter "${parameter}" is missing`);
    if (recognized[parameter] && (!Object.hasOwn(protectedHeader, parameter) || protectedHeader[parameter] === void 0))
      throw new Err(`Extension Header Parameter "${parameter}" MUST be integrity protected`);
  }
  return protectedHeader.crit;
}
__name(validateCrit, "validateCrit");
__name2(validateCrit, "validateCrit");
function validateB64(protectedHeader, extensions) {
  if (extensions.includes("b64")) {
    const b64 = protectedHeader.b64;
    if (typeof b64 != "boolean")
      throw new JWSInvalid('The "b64" (base64url-encode payload) Header Parameter must be a boolean');
    return b64;
  }
  return true;
}
__name(validateB64, "validateB64");
__name2(validateB64, "validateB64");
function serializeJoseHeader(Err, header) {
  let serialized, parsed;
  try {
    serialized = JSON.stringify(header), parsed = JSON.parse(serialized);
  } catch (cause) {
    throw new Err("JOSE Header is not valid JSON", { cause });
  }
  if (!isObject(parsed))
    throw new Err("JOSE Header is not a JSON object");
  return [parsed, serialized];
}
__name(serializeJoseHeader, "serializeJoseHeader");
__name2(serializeJoseHeader, "serializeJoseHeader");
var tag = /* @__PURE__ */ __name2((key) => key[Symbol.toStringTag], "tag");
var jwkMatchesOp = /* @__PURE__ */ __name2((entry, key, usage) => {
  const { alg } = entry;
  if (key.use !== void 0) {
    const expected = usage === "sign" || usage === "verify" ? "sig" : "enc";
    if (key.use !== expected)
      throw new TypeError(`Invalid key for this operation, its "use" must be "${expected}" when present`);
  }
  if (key.kty === "AKP" && key.alg === void 0)
    throw new TypeError('missing "alg" (Algorithm) Parameter value');
  if (key.alg !== void 0 && key.alg !== alg)
    throw new TypeError(`Invalid key for this operation, its "alg" must be "${alg}" when present`);
  if (Array.isArray(key.key_ops)) {
    const expectedKeyOp = usage === "encrypt" || usage === "decrypt" ? entry.ops?.[usage === "encrypt" ? 0 : 1] : usage;
    if (expectedKeyOp && !key.key_ops.includes(expectedKeyOp))
      throw new TypeError(`Invalid key for this operation, its "key_ops" must include "${expectedKeyOp}" when present`);
  }
}, "jwkMatchesOp");
async function prepareKey(entry, key, usage) {
  const { alg, secret } = entry, requiresPrivateKey = usage === "decrypt" || usage === "sign";
  if (secret && key instanceof Uint8Array)
    return key;
  let normalized, keyObject;
  if (isObject(key)) {
    if (normalized = normalizeJwk(key), typeof normalized.kty != "string")
      throw invalidKeyType(alg, key, secret);
    if (!(secret ? normalized.kty === "oct" && typeof normalized.k == "string" : normalized.kty !== "oct" && (requiresPrivateKey ? normalized.kty === "AKP" && typeof normalized.priv == "string" || typeof normalized.d == "string" : normalized.d === void 0 && normalized.priv === void 0)))
      throw new TypeError(secret ? 'JSON Web Key for symmetric algorithms must have JWK "kty" (Key Type) equal to "oct" and the JWK "k" (Key Value) present' : `JSON Web Key for this operation must be a ${requiresPrivateKey ? "private" : "public"} JWK`);
    if (jwkMatchesOp(entry, normalized, usage), normalized.kty === "oct")
      return decode(normalized.k);
    if (!Object.isFrozen(key)) {
      const { key_ops } = key;
      Array.isArray(key_ops) && Object.freeze(key_ops), Object.freeze(key);
    }
  } else {
    if (!isKeyLike(key))
      throw invalidKeyType(alg, key, secret);
    const expectedType = secret ? "secret" : requiresPrivateKey ? "private" : "public";
    if (key.type !== expectedType && (secret || ["secret", "public", "private"].includes(key.type)))
      throw new TypeError(`${tag(key)} instances must be of type "${expectedType}" for the ${alg} algorithm`);
    if (isCryptoKey(key))
      return key;
    if (keyObject = key, keyObject.type === "secret")
      return keyObject.export();
  }
  cache ||= /* @__PURE__ */ new WeakMap();
  const cacheKey = key;
  let cached = cache.get(cacheKey);
  if (cached?.[alg])
    return cached[alg];
  if (cached || cache.set(cacheKey, cached = {}), keyObject && typeof keyObject.toCryptoKey == "function") {
    const isPublic = keyObject.type === "public", crv = nist[keyObject.asymmetricKeyDetails?.namedCurve], params = entry.resolve?.({ crv, asymmetricKeyType: keyObject.asymmetricKeyType }) ?? entry.subtle;
    return cached[alg] = keyObject.toCryptoKey(params, isPublic, entry.usages[isPublic ? 0 : 1]);
  }
  return normalized ??= keyObject.export({ format: "jwk" }), normalized.alg = alg, cached[alg] = await jwkToKey(entry, normalized);
}
__name(prepareKey, "prepareKey");
__name2(prepareKey, "prepareKey");
var cache;
var nist = {
  __proto__: null,
  prime256v1: "P-256",
  secp384r1: "P-384",
  secp521r1: "P-521"
};
var isCryptoKey = /* @__PURE__ */ __name2((key) => {
  if (key?.[Symbol.toStringTag] === "CryptoKey")
    return true;
  try {
    return key instanceof CryptoKey;
  } catch {
    return false;
  }
}, "isCryptoKey");
var isKeyObject = /* @__PURE__ */ __name2((key) => key?.[Symbol.toStringTag] === "KeyObject", "isKeyObject");
var isKeyLike = /* @__PURE__ */ __name2((key) => isCryptoKey(key) || isKeyObject(key), "isKeyLike");
function message(msg, actual, ...types) {
  if (types.length > 2) {
    const last = types.pop();
    msg += `one of type ${types.join(", ")}, or ${last}.`;
  } else types.length === 2 ? msg += `one of type ${types[0]} or ${types[1]}.` : msg += `of type ${types[0]}.`;
  return actual == null ? msg += ` Received ${actual}` : typeof actual == "function" && actual.name ? msg += ` Received function ${actual.name}` : typeof actual == "object" && actual != null && actual.constructor?.name && (msg += ` Received an instance of ${actual.constructor.name}`), msg;
}
__name(message, "message");
__name2(message, "message");
function invalidKeyType(alg, actual, secret) {
  const types = ["CryptoKey", "KeyObject", "JSON Web Key"];
  return secret && types.push("Uint8Array"), new TypeError(message(`Key for the ${alg} algorithm must be `, actual, ...types));
}
__name(invalidKeyType, "invalidKeyType");
__name2(invalidKeyType, "invalidKeyType");
var unusable = /* @__PURE__ */ __name2((name, prop = "algorithm.name") => new TypeError(`CryptoKey does not support this operation, its ${prop} must be ${name}`), "unusable");
function checkUsage(key, usage) {
  if (usage && !key.usages.includes(usage))
    throw new TypeError(`CryptoKey does not support this operation, its usages must include ${usage}.`);
}
__name(checkUsage, "checkUsage");
__name2(checkUsage, "checkUsage");
function checkModulusLength(alg, key) {
  const { modulusLength } = key.algorithm;
  if (typeof modulusLength != "number" || modulusLength < 2048)
    throw new TypeError(`${alg} requires key modulusLength to be 2048 bits or larger`);
}
__name(checkModulusLength, "checkModulusLength");
__name2(checkModulusLength, "checkModulusLength");
function checkCryptoKey(key, expected, usage) {
  const algorithm = key.algorithm;
  if (algorithm.name !== expected.name)
    throw unusable(expected.name);
  if (expected.hash && algorithm.hash?.name !== expected.hash)
    throw unusable(expected.hash, "algorithm.hash");
  if (expected.namedCurve && algorithm.namedCurve !== expected.namedCurve)
    throw unusable(expected.namedCurve, "algorithm.namedCurve");
  if (expected.length !== void 0 && algorithm.length !== expected.length)
    throw unusable(expected.length, "algorithm.length");
  checkUsage(key, usage);
}
__name(checkCryptoKey, "checkCryptoKey");
__name2(checkCryptoKey, "checkCryptoKey");
function snapshotJwk(jwk) {
  return { __proto__: null, ...jwk };
}
__name(snapshotJwk, "snapshotJwk");
__name2(snapshotJwk, "snapshotJwk");
function normalizeJwk(jwk) {
  const normalized = snapshotJwk(jwk);
  if (normalized.ext !== void 0 && typeof normalized.ext != "boolean")
    throw new TypeError('"ext" (Extractable) Parameter must be a boolean');
  if (normalized.key_ops !== void 0) {
    const value = normalized.key_ops, keyOps = Array.isArray(value) ? [...value] : void 0;
    if (!keyOps || keyOps.some((operation) => typeof operation != "string") || new Set(keyOps).size !== keyOps.length)
      throw new TypeError('"key_ops" (Key Operations) Parameter must be an array of unique strings');
    normalized.key_ops = keyOps;
  }
  return normalized;
}
__name(normalizeJwk, "normalizeJwk");
__name2(normalizeJwk, "normalizeJwk");
function validateExtractableOption(extractable) {
  if (extractable !== void 0 && typeof extractable != "boolean")
    throw new TypeError('"extractable" option must be a boolean');
  return extractable;
}
__name(validateExtractableOption, "validateExtractableOption");
__name2(validateExtractableOption, "validateExtractableOption");
async function jwkToKey(entry, jwk, extractable) {
  if (!entry.kty.includes(jwk.kty))
    throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
  const algorithm = entry.resolve?.({ kty: jwk.kty, crv: jwk.crv }) ?? entry.subtle, isPrivate = !!(jwk.d || jwk.priv), keyData = { ...jwk, ext: extractable ?? jwk.ext };
  return keyData.kty !== "AKP" && delete keyData.alg, delete keyData.use, crypto.subtle.importKey("jwk", keyData, algorithm, keyData.ext ?? !isPrivate, jwk.key_ops ?? entry.usages[isPrivate ? 1 : 0]);
}
__name(jwkToKey, "jwkToKey");
__name2(jwkToKey, "jwkToKey");
async function rawKey(key, expected, usage, extractable = false) {
  return key instanceof Uint8Array && (key = await crypto.subtle.importKey("raw", key, expected, extractable, [usage])), checkCryptoKey(key, expected, usage), key;
}
__name(rawKey, "rawKey");
__name2(rawKey, "rawKey");
function table(entries) {
  const out = { __proto__: null };
  for (const alg in entries)
    out[alg] = { ...entries[alg], alg };
  return out;
}
__name(table, "table");
__name2(table, "table");
var wrap = [
  ["encrypt", "wrapKey"],
  ["decrypt", "unwrapKey"]
];
var derive = [[], ["deriveBits"]];
var none = [[], []];
function rsaes(bits) {
  return {
    kty: ["RSA"],
    mode: "key-encryption",
    subtle: { name: "RSA-OAEP", hash: `SHA-${bits}` },
    usages: wrap,
    ops: ["wrapKey", "unwrapKey"]
  };
}
__name(rsaes, "rsaes");
__name2(rsaes, "rsaes");
function ecdh(mode) {
  return {
    kty: ["EC", "OKP"],
    rawKeyFormats: ["raw"],
    mode,
    subtle: { name: "ECDH" },
    resolve: /* @__PURE__ */ __name2(({ kty, crv, asymmetricKeyType }) => {
      if (crv === "X25519" || asymmetricKeyType === "x25519")
        return { name: "X25519" };
      if (kty === "OKP")
        throw new JOSENotSupported('Invalid or unsupported JWK "alg" (Algorithm) Parameter value');
      return { name: "ECDH", namedCurve: crv };
    }, "resolve"),
    usages: derive,
    ops: [void 0, "deriveBits"]
  };
}
__name(ecdh, "ecdh");
__name2(ecdh, "ecdh");
function aeskw(bits, gcm = false) {
  return {
    kty: ["oct"],
    mode: "key-wrapping",
    secret: true,
    subtle: { name: gcm ? "AES-GCM" : "AES-KW", length: bits },
    usages: none,
    ops: gcm ? ["encrypt", "decrypt"] : ["wrapKey", "unwrapKey"]
  };
}
__name(aeskw, "aeskw");
__name2(aeskw, "aeskw");
function pbes2() {
  return {
    kty: ["oct"],
    mode: "key-wrapping",
    secret: true,
    subtle: { name: "PBKDF2" },
    usages: none,
    ops: ["deriveBits", "deriveBits"]
  };
}
__name(pbes2, "pbes2");
__name2(pbes2, "pbes2");
var JWE = table({
  dir: {
    kty: ["oct"],
    mode: "direct-encryption",
    secret: true,
    subtle: { name: "AES-GCM" },
    usages: none,
    ops: ["encrypt", "decrypt"]
  },
  "RSA-OAEP": rsaes(1),
  "RSA-OAEP-256": rsaes(256),
  "RSA-OAEP-384": rsaes(384),
  "RSA-OAEP-512": rsaes(512),
  "ECDH-ES": ecdh("direct-key-agreement"),
  "ECDH-ES+A128KW": ecdh("key-agreement-with-key-wrapping"),
  "ECDH-ES+A192KW": ecdh("key-agreement-with-key-wrapping"),
  "ECDH-ES+A256KW": ecdh("key-agreement-with-key-wrapping"),
  A128KW: aeskw(128),
  A192KW: aeskw(192),
  A256KW: aeskw(256),
  A128GCMKW: aeskw(128, true),
  A192GCMKW: aeskw(192, true),
  A256GCMKW: aeskw(256, true),
  "PBES2-HS256+A128KW": pbes2(),
  "PBES2-HS384+A192KW": pbes2(),
  "PBES2-HS512+A256KW": pbes2()
});
var contentOps = ["encrypt", "decrypt"];
function contentEncryption(bits, cbc = false) {
  return {
    kty: ["oct"],
    secret: true,
    subtle: { name: cbc ? "AES-CBC" : "AES-GCM", length: bits },
    usages: none,
    ops: contentOps,
    cekBits: bits,
    ivBits: cbc ? 128 : 96,
    cbc
  };
}
__name(contentEncryption, "contentEncryption");
__name2(contentEncryption, "contentEncryption");
var ENC = table({
  A128GCM: contentEncryption(128),
  A192GCM: contentEncryption(192),
  A256GCM: contentEncryption(256),
  "A128CBC-HS256": contentEncryption(256, true),
  "A192CBC-HS384": contentEncryption(384, true),
  "A256CBC-HS512": contentEncryption(512, true)
});
var sig = [["verify"], ["sign"]];
function hmac(bits) {
  const subtle = { name: "HMAC", hash: `SHA-${bits}` };
  return { kty: ["oct"], secret: true, subtle, signing: subtle, usages: sig };
}
__name(hmac, "hmac");
__name2(hmac, "hmac");
function rsa(bits, saltLength) {
  const subtle = { name: saltLength ? "RSA-PSS" : "RSASSA-PKCS1-v1_5", hash: `SHA-${bits}` };
  return {
    kty: ["RSA"],
    subtle,
    signing: saltLength ? { ...subtle, saltLength } : subtle,
    usages: sig,
    minRsaBits: 2048
  };
}
__name(rsa, "rsa");
__name2(rsa, "rsa");
function ecdsa(crv, bits) {
  return {
    kty: ["EC"],
    crv,
    rawKeyFormats: ["raw"],
    subtle: { name: "ECDSA", namedCurve: crv },
    signing: { name: "ECDSA", hash: `SHA-${bits}` },
    usages: sig
  };
}
__name(ecdsa, "ecdsa");
__name2(ecdsa, "ecdsa");
function eddsa() {
  const subtle = { name: "Ed25519" };
  return {
    kty: ["OKP"],
    crv: "Ed25519",
    rawKeyFormats: ["raw"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
__name(eddsa, "eddsa");
__name2(eddsa, "eddsa");
function mldsa(parameterSet) {
  const subtle = { name: `ML-DSA-${parameterSet}` };
  return {
    kty: ["AKP"],
    rawKeyFormats: ["raw-public", "raw-seed"],
    subtle,
    signing: subtle,
    usages: sig
  };
}
__name(mldsa, "mldsa");
__name2(mldsa, "mldsa");
var JWS = table({
  HS256: hmac(256),
  HS384: hmac(384),
  HS512: hmac(512),
  RS256: rsa(256),
  RS384: rsa(384),
  RS512: rsa(512),
  PS256: rsa(256, 32),
  PS384: rsa(384, 48),
  PS512: rsa(512, 64),
  ES256: ecdsa("P-256", 256),
  ES384: ecdsa("P-384", 384),
  ES512: ecdsa("P-521", 512),
  EdDSA: eddsa(),
  Ed25519: eddsa(),
  "ML-DSA-44": mldsa(44),
  "ML-DSA-65": mldsa(65),
  "ML-DSA-87": mldsa(87)
});
function jwsAlgorithm(alg) {
  const entry = typeof alg == "string" ? JWS[alg] : void 0;
  if (!entry)
    throw new JOSENotSupported(`alg ${alg} is not supported either by JOSE or your javascript runtime`);
  return entry;
}
__name(jwsAlgorithm, "jwsAlgorithm");
__name2(jwsAlgorithm, "jwsAlgorithm");
var epoch = /* @__PURE__ */ __name2((date) => Math.floor(date.getTime() / 1e3), "epoch");
var multipliers = {
  s: 1,
  m: 60,
  h: 3600,
  d: 86400,
  w: 604800,
  y: 31557600
};
var REGEX = /^(\+|\-)? ?(\d+|\d+\.\d+) ?(seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)(?: (ago|from now))?$/i;
function invalidDuration() {
  throw new TypeError("Invalid time period format");
}
__name(invalidDuration, "invalidDuration");
__name2(invalidDuration, "invalidDuration");
function secs(str) {
  typeof str != "string" && invalidDuration();
  const matched = REGEX.exec(str);
  (!matched || matched[4] && matched[1]) && invalidDuration();
  const value = parseFloat(matched[2]), durationSeconds = Math.round(value * multipliers[matched[3][0].toLowerCase()]);
  return Number.isFinite(durationSeconds) || invalidDuration(), matched[1] === "-" || matched[4]?.toLowerCase() === "ago" ? -durationSeconds : durationSeconds;
}
__name(secs, "secs");
__name2(secs, "secs");
function validateInput(label, input) {
  if (!Number.isFinite(input))
    throw new TypeError(`Invalid ${label} input`);
  return input;
}
__name(validateInput, "validateInput");
__name2(validateInput, "validateInput");
function validateStringClaim(claim, value) {
  if (typeof value != "string")
    throw new TypeError(`"${claim}" claim must be a string`);
}
__name(validateStringClaim, "validateStringClaim");
__name2(validateStringClaim, "validateStringClaim");
function validateAudienceClaim(value) {
  if (typeof value != "string" && (!Array.isArray(value) || Array.from(value).some((member) => typeof member != "string")))
    throw new TypeError('"aud" claim must be a string or an array of strings');
}
__name(validateAudienceClaim, "validateAudienceClaim");
__name2(validateAudienceClaim, "validateAudienceClaim");
function numericDate(value, label) {
  return typeof value == "number" ? validateInput(label, value) : value instanceof Date ? validateInput(label, epoch(value)) : epoch(/* @__PURE__ */ new Date()) + secs(value);
}
__name(numericDate, "numericDate");
__name2(numericDate, "numericDate");
var producerClaimsSets;
function producerClaimsSet(producer) {
  return producerClaimsSets.get(producer);
}
__name(producerClaimsSet, "producerClaimsSet");
__name2(producerClaimsSet, "producerClaimsSet");
function jwtClaimsSetBytes(producer) {
  const claimsSet = producerClaimsSet(producer);
  for (const claim of ["iat", "nbf", "exp"]) {
    const value = claimsSet[claim];
    if (typeof value == "number" && !Number.isFinite(value))
      throw new TypeError(`"${claim}" claim must be a finite number`);
  }
  return encoder.encode(JSON.stringify(claimsSet));
}
__name(jwtClaimsSetBytes, "jwtClaimsSetBytes");
__name2(jwtClaimsSetBytes, "jwtClaimsSetBytes");
var JWTClaimsBuilder = class {
  static {
    __name(this, "JWTClaimsBuilder");
  }
  static {
    __name2(this, "JWTClaimsBuilder");
  }
  constructor(claimsSet = {}) {
    if (!isObject(claimsSet))
      throw new TypeError("JWT Claims Set MUST be an object");
    (producerClaimsSets ||= /* @__PURE__ */ new WeakMap()).set(this, structuredClone(claimsSet));
  }
  setIssuer(value) {
    return validateStringClaim("iss", value), producerClaimsSet(this).iss = value, this;
  }
  setSubject(value) {
    return validateStringClaim("sub", value), producerClaimsSet(this).sub = value, this;
  }
  setAudience(value) {
    return validateAudienceClaim(value), producerClaimsSet(this).aud = value, this;
  }
  setJti(value) {
    return validateStringClaim("jti", value), producerClaimsSet(this).jti = value, this;
  }
  setNotBefore(value) {
    return producerClaimsSet(this).nbf = numericDate(value, "setNotBefore"), this;
  }
  setExpirationTime(value) {
    return producerClaimsSet(this).exp = numericDate(value, "setExpirationTime"), this;
  }
  setIssuedAt(value) {
    const claimsSet = producerClaimsSet(this);
    return value === void 0 ? claimsSet.iat = epoch(/* @__PURE__ */ new Date()) : typeof value == "string" ? claimsSet.iat = validateInput("setIssuedAt", epoch(/* @__PURE__ */ new Date()) + secs(value)) : claimsSet.iat = numericDate(value, "setIssuedAt"), this;
  }
};
async function createSignature(input, key, rejectUnencoded) {
  let [payload, protectedHeader, unprotectedHeader, crit] = input, encodedProtectedHeader = "";
  if (protectedHeader !== void 0) {
    const normalized = serializeJoseHeader(JWSInvalid, protectedHeader);
    protectedHeader = normalized[0], encodedProtectedHeader = encode2(normalized[1]);
  }
  if (unprotectedHeader !== void 0 && (unprotectedHeader = serializeJoseHeader(JWSInvalid, unprotectedHeader)[0]), !protectedHeader && !unprotectedHeader)
    throw new JWSInvalid("either setProtectedHeader or setUnprotectedHeader must be called before #sign()");
  if (!isDisjoint(protectedHeader, unprotectedHeader))
    throw new JWSInvalid("JWS Protected and JWS Unprotected Header Parameter names must be disjoint");
  const joseHeader = { ...protectedHeader, ...unprotectedHeader };
  validateCritDuplicates(JWSInvalid, protectedHeader);
  const b64 = validateB64(protectedHeader, validateCrit(JWSInvalid, JWS_RECOGNIZED, crit, protectedHeader, joseHeader));
  b64 || rejectUnencoded?.();
  const { alg } = joseHeader;
  if (typeof alg != "string" || !alg)
    throw new JWSInvalid('JWS "alg" (Algorithm) Header Parameter missing or invalid');
  const entry = jwsAlgorithm(alg);
  let encodedPayload = "", signingPayload = payload, signingInput;
  if (b64) {
    const encodedPayloadCache = input[4];
    encodedPayloadCache ? (encodedPayload = encodedPayloadCache[0] ??= encode2(payload), signingPayload = encodedPayloadCache[1] ??= encode(encodedPayload)) : (encodedPayload = encode2(payload), signingInput = encoder.encode(`${encodedProtectedHeader}.${encodedPayload}`));
  }
  signingInput ??= concat(encode(encodedProtectedHeader), encode("."), signingPayload);
  const signingKey = await rawKey(await prepareKey(entry, key, "sign"), entry.subtle, "sign");
  entry.minRsaBits && checkModulusLength(entry.alg, signingKey);
  const jws = {
    signature: encode2(new Uint8Array(await crypto.subtle.sign(entry.signing, signingKey, signingInput))),
    payload: encodedPayload
  };
  return protectedHeader && (jws.protected = encodedProtectedHeader), unprotectedHeader && (jws.header = unprotectedHeader), [jws, b64];
}
__name(createSignature, "createSignature");
__name2(createSignature, "createSignature");
async function createCompactSignature(payload, protectedHeader, crit, key, rejectUnencoded) {
  const [jws] = await createSignature([payload, protectedHeader, void 0, crit], key, rejectUnencoded);
  return `${jws.protected}.${jws.payload}.${jws.signature}`;
}
__name(createCompactSignature, "createCompactSignature");
__name2(createCompactSignature, "createCompactSignature");
var SignJWT_base = JWTClaimsBuilder;
var SignJWT = class extends SignJWT_base {
  static {
    __name(this, "SignJWT");
  }
  static {
    __name2(this, "SignJWT");
  }
  #protectedHeader;
  setProtectedHeader(protectedHeader) {
    return assertNotSet(this.#protectedHeader, "setProtectedHeader"), this.#protectedHeader = protectedHeader, this;
  }
  async sign(key, options) {
    return createCompactSignature(jwtClaimsSetBytes(this), this.#protectedHeader, options?.crit, key, () => {
      throw new JWTInvalid("JWTs MUST NOT use unencoded payload");
    });
  }
};
var algArgument = '"alg" (Algorithm)';
function unsupportedAlg(source = 'JWK "alg" (Algorithm) Parameter') {
  throw new JOSENotSupported(`Invalid or unsupported ${source} value`);
}
__name(unsupportedAlg, "unsupportedAlg");
__name2(unsupportedAlg, "unsupportedAlg");
function keyAlgorithm(alg, source) {
  return (typeof alg == "string" ? JWS[alg] ?? JWE[alg] : void 0) ?? unsupportedAlg(source);
}
__name(keyAlgorithm, "keyAlgorithm");
__name2(keyAlgorithm, "keyAlgorithm");
var bytesEqual = /* @__PURE__ */ __name2((a, b) => {
  if (a.byteLength !== b.length)
    return false;
  for (let i = 0; i < a.byteLength; i++)
    if (a[i] !== b[i])
      return false;
  return true;
}, "bytesEqual");
var createASN1State = /* @__PURE__ */ __name2((data) => ({ data, pos: 0 }), "createASN1State");
var readByte = /* @__PURE__ */ __name2((state) => {
  const byte = state.data[state.pos++];
  if (byte === void 0)
    throw new Error("Unexpected end of ASN.1 input");
  return byte;
}, "readByte");
var parseLength = /* @__PURE__ */ __name2((state) => {
  const first = readByte(state);
  if (first & 128) {
    const lengthOfLen = first & 127;
    let length = 0;
    for (let i = 0; i < lengthOfLen; i++)
      length = length << 8 | readByte(state);
    return length;
  }
  return first;
}, "parseLength");
var expectTag = /* @__PURE__ */ __name2((state, expectedTag, errorMessage) => {
  if (readByte(state) !== expectedTag)
    throw new Error(errorMessage);
}, "expectTag");
var getSubarray = /* @__PURE__ */ __name2((state, length) => {
  if (length < 0 || state.pos + length > state.data.length)
    throw new Error("Unexpected end of ASN.1 input");
  const result = state.data.subarray(state.pos, state.pos + length);
  return state.pos += length, result;
}, "getSubarray");
var parseAlgorithmOID = /* @__PURE__ */ __name2((state) => {
  expectTag(state, 6, "Expected algorithm OID");
  const oidLen = parseLength(state);
  return getSubarray(state, oidLen);
}, "parseAlgorithmOID");
function parseKeyHeader(state, keyFormat) {
  if (expectTag(state, 48, `Invalid ${keyFormat === "spki" ? "SPKI" : "PKCS#8"} structure`), parseLength(state), keyFormat === "pkcs8") {
    expectTag(state, 2, "Expected version field");
    const length = parseLength(state);
    state.pos += length;
  }
  expectTag(state, 48, "Expected algorithm identifier"), parseLength(state);
}
__name(parseKeyHeader, "parseKeyHeader");
__name2(parseKeyHeader, "parseKeyHeader");
var parseECAlgorithmIdentifier = /* @__PURE__ */ __name2((state) => {
  const algOid = parseAlgorithmOID(state);
  if (bytesEqual(algOid, [43, 101, 110]))
    return "X25519";
  if (!bytesEqual(algOid, [42, 134, 72, 206, 61, 2, 1]))
    throw new Error("Unsupported key algorithm");
  expectTag(state, 6, "Expected curve OID");
  const curveOidLen = parseLength(state), curveOid = getSubarray(state, curveOidLen);
  if (bytesEqual(curveOid, [42, 134, 72, 206, 61, 3, 1, 7]))
    return "P-256";
  if (bytesEqual(curveOid, [43, 129, 4, 0, 34]))
    return "P-384";
  if (bytesEqual(curveOid, [43, 129, 4, 0, 35]))
    return "P-521";
  throw new Error("Unsupported named curve");
}, "parseECAlgorithmIdentifier");
var genericImport = /* @__PURE__ */ __name2(async (keyFormat, keyData, alg, options) => {
  const extractable = validateExtractableOption(options?.extractable), entry = keyAlgorithm(alg, algArgument);
  entry.secret && unsupportedAlg(algArgument);
  const isPublic = keyFormat === "spki";
  let algorithm;
  if (entry.resolve)
    try {
      const state = createASN1State(keyData);
      parseKeyHeader(state, keyFormat), algorithm = entry.resolve({ crv: parseECAlgorithmIdentifier(state) });
    } catch (cause) {
      throw new JOSENotSupported("Invalid or unsupported key format", { cause });
    }
  else
    algorithm = entry.subtle;
  return crypto.subtle.importKey(keyFormat, keyData, algorithm, extractable ?? isPublic, entry.usages[isPublic ? 0 : 1]);
}, "genericImport");
var processPEMData = /* @__PURE__ */ __name2((pem, pattern) => decodeBase64(pem.replace(pattern, "")), "processPEMData");
var fromPKCS8 = /* @__PURE__ */ __name2((pem, alg, options) => {
  const keyData = processPEMData(pem, /(?:-----(?:BEGIN|END) PRIVATE KEY-----|\s)/g);
  return genericImport("pkcs8", keyData, alg, options);
}, "fromPKCS8");
async function importPKCS8(pkcs8, alg, options) {
  if (typeof pkcs8 != "string" || pkcs8.indexOf("-----BEGIN PRIVATE KEY-----") !== 0)
    throw new TypeError('"pkcs8" must be PKCS#8 formatted string');
  return fromPKCS8(pkcs8, alg, options);
}
__name(importPKCS8, "importPKCS8");
__name2(importPKCS8, "importPKCS8");
var DEFAULT_EXPIRATION_SECONDS = 720 * 60;
var RAW_PRIVATE_KEY_LENGTH = 32;
function importPrivateKey(decodedPrivateKey, decodedPublicKey) {
  if (decodedPrivateKey.length === RAW_PRIVATE_KEY_LENGTH) {
    const x = uint8ArrayToBase64Url(decodedPublicKey.slice(1, 33));
    const y = uint8ArrayToBase64Url(decodedPublicKey.slice(33, 65));
    const d = uint8ArrayToBase64Url(decodedPrivateKey);
    return crypto.subtle.importKey("jwk", {
      kty: "EC",
      crv: "P-256",
      x,
      y,
      d
    }, {
      name: "ECDSA",
      namedCurve: "P-256"
    }, false, ["sign"]);
  }
  return importPKCS8(`-----BEGIN PRIVATE KEY-----
${btoa(String.fromCharCode(...decodedPrivateKey))}
-----END PRIVATE KEY-----`, "ES256");
}
__name(importPrivateKey, "importPrivateKey");
__name2(importPrivateKey, "importPrivateKey");
function validateSubject(subject) {
  if (typeof subject !== "string" || subject.length === 0) throw new Error("The subject value must be a string containing an https: URL or mailto: address.");
  let parsed;
  try {
    parsed = new URL(subject);
  } catch {
    throw new Error(`Vapid subject is not a valid URL. ${subject}`);
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "mailto:") throw new Error(`Vapid subject is not an https: or mailto: URL. ${subject}`);
}
__name(validateSubject, "validateSubject");
__name2(validateSubject, "validateSubject");
function validatePublicKey(publicKey) {
  if (typeof publicKey !== "string" || publicKey.length === 0) throw new Error("Vapid public key must be a URL-safe Base64 encoded string.");
  if (!validateBase64Url(publicKey)) throw new Error('Vapid public key must be URL-safe Base64 (without "=").');
  if (base64UrlToUint8Array(publicKey).length !== 65) throw new Error("Vapid public key should be 65 bytes long when decoded.");
}
__name(validatePublicKey, "validatePublicKey");
__name2(validatePublicKey, "validatePublicKey");
function validatePrivateKey(privateKey) {
  if (typeof privateKey !== "string" || privateKey.length === 0) throw new Error("Vapid private key must be a URL-safe Base64 encoded string.");
  if (!validateBase64Url(privateKey)) throw new Error('Vapid private key must be URL-safe Base64 (without "=").');
}
__name(validatePrivateKey, "validatePrivateKey");
__name2(validatePrivateKey, "validatePrivateKey");
async function createVapidAuthHeader(endpoint, publicKey, privateKey, subject, expiration) {
  const url = new URL(endpoint);
  const audience = `${url.protocol}//${url.host}`;
  const key = await importPrivateKey(base64UrlToUint8Array(privateKey), base64UrlToUint8Array(publicKey));
  const exp = expiration ?? Math.floor(Date.now() / 1e3) + DEFAULT_EXPIRATION_SECONDS;
  return `vapid t=${await new SignJWT({
    aud: audience,
    sub: subject
  }).setProtectedHeader({ alg: "ES256" }).setExpirationTime(exp).sign(key)},k=${publicKey}`;
}
__name(createVapidAuthHeader, "createVapidAuthHeader");
__name2(createVapidAuthHeader, "createVapidAuthHeader");
function concat2(...arrays) {
  const totalLength = arrays.reduce((sum, arr) => sum + arr.length, 0);
  const result = new Uint8Array(totalLength);
  let offset = 0;
  for (const arr of arrays) {
    result.set(arr, offset);
    offset += arr.length;
  }
  return result;
}
__name(concat2, "concat2");
__name2(concat2, "concat");
async function hkdfDerive(salt, ikm, info, length) {
  const key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({
    name: "HKDF",
    hash: "SHA-256",
    salt,
    info
  }, key, length * 8));
}
__name(hkdfDerive, "hkdfDerive");
__name2(hkdfDerive, "hkdfDerive");
async function encryptPayload(payload, subscriberPublicKey, authSecret) {
  const payloadBytes = typeof payload === "string" ? new TextEncoder().encode(payload) : payload;
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const localKeyPair = await crypto.subtle.generateKey({
    name: "ECDH",
    namedCurve: "P-256"
  }, true, ["deriveBits"]);
  const localPublicKeyRaw = new Uint8Array(await crypto.subtle.exportKey("raw", localKeyPair.publicKey));
  const subscriberPubKey = await crypto.subtle.importKey("raw", subscriberPublicKey, {
    name: "ECDH",
    namedCurve: "P-256"
  }, false, []);
  const ikm = await hkdfDerive(authSecret, new Uint8Array(await crypto.subtle.deriveBits({
    name: "ECDH",
    public: subscriberPubKey
  }, localKeyPair.privateKey, 256)), concat2(new TextEncoder().encode("WebPush: info\0"), subscriberPublicKey, localPublicKeyRaw), 32);
  const contentEncryptionKey = await hkdfDerive(salt, ikm, new TextEncoder().encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdfDerive(salt, ikm, new TextEncoder().encode("Content-Encoding: nonce\0"), 12);
  const paddedPayload = concat2(payloadBytes, new Uint8Array([2]));
  const aesKey = await crypto.subtle.importKey("raw", contentEncryptionKey, "AES-GCM", false, ["encrypt"]);
  const encrypted = new Uint8Array(await crypto.subtle.encrypt({
    name: "AES-GCM",
    iv: nonce
  }, aesKey, paddedPayload));
  const recordSize = new Uint8Array(4);
  new DataView(recordSize.buffer).setUint32(0, 4096);
  return concat2(concat2(salt, recordSize, new Uint8Array([localPublicKeyRaw.length]), localPublicKeyRaw), encrypted);
}
__name(encryptPayload, "encryptPayload");
__name2(encryptPayload, "encryptPayload");
var URGENCY_VALUES = new Set(Object.values(Urgency));
function validateUrgency(urgency) {
  return URGENCY_VALUES.has(urgency);
}
__name(validateUrgency, "validateUrgency");
__name2(validateUrgency, "validateUrgency");
function validateSubscription(subscription, hasPayload) {
  if (typeof subscription?.endpoint !== "string" || subscription.endpoint.length === 0) throw new Error("You must pass in a subscription with at least an endpoint.");
  if (!hasPayload) return;
  if (typeof subscription.keys?.p256dh !== "string" || typeof subscription.keys?.auth !== "string" || subscription.keys.p256dh.length === 0 || subscription.keys.auth.length === 0) throw new Error("To send a message with a payload, the subscription must have 'auth' and 'p256dh' keys.");
  if (base64UrlToUint8Array(subscription.keys.p256dh).length !== 65) throw new Error("The subscription p256dh value should be 65 bytes long.");
  if (base64UrlToUint8Array(subscription.keys.auth).length < 16) throw new Error("The subscription auth key should be at least 16 bytes long.");
}
__name(validateSubscription, "validateSubscription");
__name2(validateSubscription, "validateSubscription");
function validateOptions(options) {
  const ttl = options?.TTL ?? 2419200;
  if (typeof ttl !== "number" || !Number.isInteger(ttl) || ttl < 0) throw new Error("TTL should be a non-negative integer.");
  const urgency = options?.urgency ?? Urgency.NORMAL;
  if (!validateUrgency(urgency)) throw new Error("Unsupported urgency specified.");
  const topic = options?.topic;
  if (topic !== void 0 && !validateBase64Url(topic)) throw new Error("Topic must use URL or filename-safe Base64 characters.");
  if (topic !== void 0 && topic.length > 32) throw new Error("Topic must be maximum 32 characters.");
  return {
    ttl,
    urgency,
    topic
  };
}
__name(validateOptions, "validateOptions");
__name2(validateOptions, "validateOptions");
async function generateRequestDetails(subscription, payload, options) {
  const hasPayload = payload != null;
  validateSubscription(subscription, hasPayload);
  const { ttl, urgency, topic } = validateOptions(options);
  const headers = {
    TTL: String(ttl),
    Urgency: urgency,
    ...options?.headers
  };
  if (topic !== void 0) headers["Topic"] = topic;
  let body2 = null;
  if (hasPayload) {
    body2 = await encryptPayload(payload, base64UrlToUint8Array(subscription.keys.p256dh), base64UrlToUint8Array(subscription.keys.auth));
    headers["Content-Length"] = String(body2.length);
    headers["Content-Type"] = "application/octet-stream";
    headers["Content-Encoding"] = "aes128gcm";
  } else headers["Content-Length"] = "0";
  if (options?.vapidDetails !== void 0) {
    const { subject, publicKey, privateKey } = options.vapidDetails;
    validateSubject(subject);
    validatePublicKey(publicKey);
    validatePrivateKey(privateKey);
    headers["Authorization"] = await createVapidAuthHeader(subscription.endpoint, publicKey, privateKey, subject);
  }
  return {
    endpoint: subscription.endpoint,
    method: "POST",
    headers,
    body: body2
  };
}
__name(generateRequestDetails, "generateRequestDetails");
__name2(generateRequestDetails, "generateRequestDetails");
async function sendNotification(subscription, payload, options) {
  const requestDetails = await generateRequestDetails(subscription, payload, options);
  const response = await fetch(requestDetails.endpoint, {
    method: requestDetails.method,
    headers: requestDetails.headers,
    body: requestDetails.body,
    signal: options?.signal
  });
  const responseBody = await response.text();
  if (!response.ok) throw new WebPushError("Received unexpected response code", response.status, response.headers, responseBody, requestDetails.endpoint);
  return {
    statusCode: response.status,
    headers: response.headers,
    body: responseBody
  };
}
__name(sendNotification, "sendNotification");
__name2(sendNotification, "sendNotification");
function cleanEmail(v) {
  return String(v ?? "").trim().toLowerCase().slice(0, 160);
}
__name(cleanEmail, "cleanEmail");
__name2(cleanEmail, "cleanEmail");
function cleanName(v) {
  return String(v ?? "").trim().replace(/[<>]/g, "").slice(0, 80);
}
__name(cleanName, "cleanName");
__name2(cleanName, "cleanName");
function cleanPhone(v) {
  let p = String(v ?? "").replace(/[^0-9+]/g, "").replace(/^00/, "+");
  if (/^01[0125]\d{8}$/.test(p)) p = "+20" + p.slice(1);
  else if (/^201[0125]\d{8}$/.test(p)) p = "+" + p;
  return p.slice(0, 20);
}
__name(cleanPhone, "cleanPhone");
__name2(cleanPhone, "cleanPhone");
function validPhone(v) {
  return /^\+?[1-9]\d{7,14}$/.test(v);
}
__name(validPhone, "validPhone");
__name2(validPhone, "validPhone");
function bytesToHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(bytesToHex, "bytesToHex");
__name2(bytesToHex, "bytesToHex");
function randomHex(n = 32) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return bytesToHex(a);
}
__name(randomHex, "randomHex");
__name2(randomHex, "randomHex");
async function sha256(value) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return bytesToHex(new Uint8Array(b));
}
__name(sha256, "sha256");
__name2(sha256, "sha256");
async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: new TextEncoder().encode(salt), iterations: 1e5, hash: "SHA-256" }, key, 256);
  return bytesToHex(new Uint8Array(bits));
}
__name(hashPassword, "hashPassword");
__name2(hashPassword, "hashPassword");
async function verifyPassword(password, salt, hash) {
  return await hashPassword(password, salt) === hash;
}
__name(verifyPassword, "verifyPassword");
__name2(verifyPassword, "verifyPassword");
var socialSchemaReady = /* @__PURE__ */ new WeakSet();
async function ensureSocialSchema(env) {
  if (socialSchemaReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_days (user_id TEXT NOT NULL,day TEXT NOT NULL,minutes INTEGER NOT NULL DEFAULT 0,sessions INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL,PRIMARY KEY(user_id,day))").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_days_day ON study_days(day)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS coin_ledger (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,amount INTEGER NOT NULL,reason TEXT NOT NULL,ref TEXT NOT NULL,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE UNIQUE INDEX IF NOT EXISTS idx_coin_ledger_unique ON coin_ledger(user_id,reason,ref)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS social_profile (user_id TEXT PRIMARY KEY,nickname TEXT NOT NULL DEFAULT '',opt_in INTEGER NOT NULL DEFAULT 0,perks_json TEXT NOT NULL DEFAULT '[]',updated_at INTEGER NOT NULL)").run();
  try {
    await env.DB.prepare("ALTER TABLE social_profile ADD COLUMN avatar TEXT NOT NULL DEFAULT ''").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE study_days ADD COLUMN base_minutes INTEGER NOT NULL DEFAULT -1").run();
  } catch {
  }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_sessions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,day TEXT NOT NULL,minutes INTEGER NOT NULL DEFAULT 0,started_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_sessions_user_day ON study_sessions(user_id,day)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_prefs (user_id TEXT PRIMARY KEY,goal_minutes INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL)").run();
  socialSchemaReady.add(env.DB);
}
__name(ensureSocialSchema, "ensureSocialSchema");
__name2(ensureSocialSchema, "ensureSocialSchema");
var COINS_PER_BLOCK = 30;
var COINS_DAY_CAP = 40;
var STUDY_DAY_MAX_MINUTES = 960;
var STUDY_SESSION_MAX_MINUTES = 480;
var STUDY_SESSION_GRACE_MINUTES = 3;
var STUDY_CAP_DEPLOY_TS = 1798023354462;
var STREAK_MIN_MINUTES = 30;
function socialDay(v) {
  const s = String(v ?? "");
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : "";
}
__name(socialDay, "socialDay");
__name2(socialDay, "socialDay");
function socialDayMinus(day, n) {
  const parts = socialDay(day).split("-").map(Number);
  if (parts.length !== 3 || parts.some((x) => !Number.isFinite(x))) return "";
  const t = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  t.setUTCDate(t.getUTCDate() - n);
  return t.toISOString().slice(0, 10);
}
__name(socialDayMinus, "socialDayMinus");
__name2(socialDayMinus, "socialDayMinus");
function socialToday() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
__name(socialToday, "socialToday");
__name2(socialToday, "socialToday");
function socialPerks(raw) {
  if (Array.isArray(raw)) return raw.filter((x) => typeof x === "string").slice(0, 20);
  try {
    const parsed = JSON.parse(String(raw ?? "[]"));
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string").slice(0, 20) : [];
  } catch {
    return [];
  }
}
__name(socialPerks, "socialPerks");
__name2(socialPerks, "socialPerks");
function socialCoinsFor(minutes) {
  return Math.max(0, Math.min(COINS_DAY_CAP, Math.floor(Math.max(0, minutes) / COINS_PER_BLOCK)));
}
__name(socialCoinsFor, "socialCoinsFor");
__name2(socialCoinsFor, "socialCoinsFor");
async function studyRecomputeDay(env, userId, day) {
  const row = await env.DB.prepare("SELECT minutes,base_minutes,sessions FROM study_days WHERE user_id=? AND day=?").bind(userId, day).first();
  const base = row && Number(row.base_minutes) >= 0 ? Number(row.base_minutes) : Number(row?.minutes || 0);
  const sum = await env.DB.prepare("SELECT COALESCE(SUM(minutes),0) AS m,COUNT(*) AS c FROM study_sessions WHERE user_id=? AND day=? AND minutes>0").bind(userId, day).first();
  const room = Math.max(0, Number(sum?.m || 0));
  const total = Math.min(STUDY_DAY_MAX_MINUTES, Math.max(0, base + room));
  const sessions = Math.max(Number(row?.sessions || 0), Number(sum?.c || 0));
  await env.DB.prepare("INSERT INTO study_days(user_id,day,minutes,sessions,base_minutes,updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT(user_id,day) DO UPDATE SET minutes=excluded.minutes,sessions=excluded.sessions,base_minutes=excluded.base_minutes,updated_at=excluded.updated_at").bind(userId, day, total, sessions, base, Date.now()).run();
  let coinsAdded = 0;
  const coins = socialCoinsFor(total);
  if (coins > 0) {
    const res = await env.DB.prepare("INSERT OR IGNORE INTO coin_ledger(id,user_id,amount,reason,ref,created_at) VALUES(?,?,?,?,?,?)").bind(randomHex(12), userId, coins, "study", "day:" + day, Date.now()).run();
    if (res.meta?.changes) coinsAdded = coins;
  }
  return { minutes: total, baseMinutes: base, roomMinutes: room, coinsAdded };
}
__name(studyRecomputeDay, "studyRecomputeDay");
__name2(studyRecomputeDay, "studyRecomputeDay");
function socialStreak(days, todayKey) {
  const studied = new Set(days.filter((d) => Number(d.minutes) >= STREAK_MIN_MINUTES).map((d) => d.day));
  let n = 0, cursor = todayKey;
  if (!studied.has(cursor)) cursor = socialDayMinus(cursor, 1);
  while (studied.has(cursor) && n < 400) {
    n++;
    cursor = socialDayMinus(cursor, 1);
  }
  return n;
}
__name(socialStreak, "socialStreak");
__name2(socialStreak, "socialStreak");
async function socialProfileRow(env, userId) {
  await ensureSocialSchema(env);
  return await env.DB.prepare("SELECT nickname,opt_in,perks_json,avatar FROM social_profile WHERE user_id=?").bind(userId).first() || null;
}
__name(socialProfileRow, "socialProfileRow");
__name2(socialProfileRow, "socialProfileRow");
async function socialCoinTotal(env, userId) {
  const row = await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS coins FROM coin_ledger WHERE user_id=?").bind(userId).first();
  return Number(row?.coins || 0);
}
__name(socialCoinTotal, "socialCoinTotal");
__name2(socialCoinTotal, "socialCoinTotal");
async function socialMePayload(env, userId, todayKey) {
  const profile = await socialProfileRow(env, userId);
  const perks = socialPerks(profile?.perks_json);
  const coins = await socialCoinTotal(env, userId);
  const todayRow = await env.DB.prepare("SELECT minutes,sessions FROM study_days WHERE user_id=? AND day=?").bind(userId, todayKey).first();
  const days = await env.DB.prepare("SELECT day,minutes FROM study_days WHERE user_id=? AND day>=? AND day<=?").bind(userId, socialDayMinus(todayKey, 400), todayKey).all();
  const rows = days.results || [];
  const history = await env.DB.prepare("SELECT amount,reason,ref,created_at FROM coin_ledger WHERE user_id=? ORDER BY created_at DESC LIMIT 12").bind(userId).all();
  return {
    coins,
    todayMinutes: Number(todayRow?.minutes || 0),
    todaySessions: Number(todayRow?.sessions || 0),
    todayCoins: socialCoinsFor(Number(todayRow?.minutes || 0)),
    streak: socialStreak(rows, todayKey),
    totalMinutes: rows.reduce((n, r) => n + Number(r.minutes || 0), 0),
    optIn: !!profile?.opt_in,
    nickname: profile?.nickname || "",
    avatar: profile?.avatar || "",
    perks,
    history: (history.results || []).map((h) => ({ amount: Number(h.amount || 0), reason: String(h.reason || ""), ref: String(h.ref || ""), at: Number(h.created_at || 0) }))
  };
}
__name(socialMePayload, "socialMePayload");
__name2(socialMePayload, "socialMePayload");
function egyptDay() {
  const p = new Intl.DateTimeFormat("en", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(/* @__PURE__ */ new Date());
  const v = Object.fromEntries(p.filter((x) => x.type !== "literal").map((x) => [x.type, x.value]));
  return `${v.year}-${v.month}-${v.day}`;
}
__name(egyptDay, "egyptDay");
__name2(egyptDay, "egyptDay");
async function addRoomUsage(env, userId, seconds) {
  const delta = Math.max(0, Math.min(120, Math.round(Number(seconds) || 0)));
  if (delta < 1) return;
  await env.DB.prepare("INSERT INTO study_room_usage(user_id,day,seconds,updated_at) VALUES(?,?,?,?) ON CONFLICT(user_id,day) DO UPDATE SET seconds=seconds+excluded.seconds,updated_at=excluded.updated_at").bind(userId, egyptDay(), delta, Date.now()).run();
}
__name(addRoomUsage, "addRoomUsage");
__name2(addRoomUsage, "addRoomUsage");
async function closeStudyRoomIfUnstaffed(env, roomId) {
  const room = await env.DB.prepare("SELECT owner_user_id FROM study_rooms WHERE id=? AND status='open'").bind(roomId).first();
  if (!room) return;
  const ownerPresent = await env.DB.prepare("SELECT 1 AS yes FROM study_room_members WHERE room_id=? AND user_id=?").bind(roomId, String(room.owner_user_id)).first();
  if (ownerPresent) return;
  const moderatorPresent = await env.DB.prepare("SELECT 1 AS yes FROM study_room_members m JOIN study_room_moderators r ON r.room_id=m.room_id AND r.user_id=m.user_id WHERE m.room_id=? LIMIT 1").bind(roomId).first();
  if (moderatorPresent) return;
  await env.DB.prepare("UPDATE study_rooms SET status='closed',updated_at=? WHERE id=? AND status='open'").bind(Date.now(), roomId).run();
  await env.DB.prepare("DELETE FROM study_room_members WHERE room_id=?").bind(roomId).run();
  const stub = env.STUDY_ROOM_HUB.getByName(roomId);
  await stub.fetch("https://study-room.internal/close", { method: "POST", headers: { "x-room-user-id": "system" } });
}
__name(closeStudyRoomIfUnstaffed, "closeStudyRoomIfUnstaffed");
__name2(closeStudyRoomIfUnstaffed, "closeStudyRoomIfUnstaffed");
var StudyRoomHub = class extends DurableObject {
  static {
    __name(this, "StudyRoomHub");
  }
  static {
    __name2(this, "StudyRoomHub");
  }
  constructor(ctx, env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS members (user_id TEXT PRIMARY KEY,name TEXT NOT NULL,joined_at INTEGER NOT NULL,last_seen INTEGER NOT NULL,study_started_at INTEGER)");
      try {
        ctx.storage.sql.exec("ALTER TABLE members ADD COLUMN study_started_at INTEGER");
      } catch {
      }
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS study_totals (user_id TEXT PRIMARY KEY,seconds INTEGER NOT NULL DEFAULT 0)");
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS messages (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,name TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL)");
      ctx.storage.sql.exec("CREATE INDEX IF NOT EXISTS idx_room_messages_created ON messages(created_at DESC)");
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS room_state (key TEXT PRIMARY KEY,value TEXT NOT NULL)");
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS mic_mutes (user_id TEXT PRIMARY KEY,muted_at INTEGER NOT NULL)");
      ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS network_quality (user_id TEXT PRIMARY KEY,quality TEXT NOT NULL,latency_ms INTEGER NOT NULL,updated_at INTEGER NOT NULL)");
    });
  }
  members() {
    return this.ctx.storage.sql.exec("SELECT m.user_id,m.name,m.joined_at,COALESCE(t.seconds,0) AS saved_seconds,m.study_started_at,COALESCE(q.quality,'unknown') AS connection_quality,q.latency_ms FROM members m LEFT JOIN study_totals t ON t.user_id=m.user_id LEFT JOIN network_quality q ON q.user_id=m.user_id ORDER BY m.joined_at ASC").toArray().map((m) => {
      const active = Number(m.study_started_at || 0);
      return { user_id: m.user_id, name: m.name, joined_at: m.joined_at, studySeconds: Number(m.saved_seconds || 0), studyStartedAt: active || null, connectionQuality: m.connection_quality, latencyMs: m.latency_ms === null ? null : Number(m.latency_ms) };
    });
  }
  settleMember(userId, now = Date.now()) {
    const row = this.ctx.storage.sql.exec("SELECT study_started_at,last_seen FROM members WHERE user_id=?", userId).toArray()[0];
    const started = Number(row?.study_started_at || 0);
    if (!started) return;
    const timerRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='timer'").toArray()[0];
    let timer = null;
    try {
      timer = timerRow ? JSON.parse(timerRow.value) : null;
    } catch {
    }
    const until = timer?.endsAt ? Math.min(now, Number(timer.endsAt)) : now;
    const seconds = Math.max(0, Math.floor((until - started) / 1e3));
    if (seconds) this.ctx.storage.sql.exec("INSERT INTO study_totals(user_id,seconds) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET seconds=seconds+excluded.seconds", userId, seconds);
    this.ctx.storage.sql.exec("UPDATE members SET study_started_at=NULL WHERE user_id=?", userId);
  }
  settleAllMembers(now = Date.now()) {
    const rows = this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE study_started_at IS NOT NULL").toArray();
    for (const row of rows) this.settleMember(row.user_id, now);
  }
  async finishTimerIfExpired() {
    const row = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='timer'").toArray()[0];
    if (!row) return;
    let timer;
    try {
      timer = JSON.parse(row.value);
    } catch {
      return;
    }
    if (!timer?.running || Number(timer.endsAt) > Date.now()) return;
    const now = Number(timer.endsAt) || Date.now();
    this.settleAllMembers(now);
    const ended = { ...timer, running: false, duration: 0 };
    this.ctx.storage.sql.exec("INSERT INTO room_state(key,value) VALUES('timer',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", JSON.stringify(ended));
    this.broadcast({ type: "timer", timer: ended });
    this.broadcast({ type: "presence", members: this.members() });
  }
  broadcast(payload, except) {
    const data = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      const state = ws.deserializeAttachment();
      if (state?.userId === except) continue;
      try {
        ws.send(data);
      } catch {
      }
    }
  }
  async fetch(request) {
    const url = new URL(request.url), action = url.pathname.replace(/^\//, ""), userId = String(request.headers.get("x-room-user-id") || ""), name = String(request.headers.get("x-room-user-name") || "\u0637\u0627\u0644\u0628");
    if (!userId) return new Response("Unauthorized", { status: 401 });
    if (action === "reserve") {
      const roomKey = String(request.headers.get("x-room-id") || "");
      if (roomKey) await this.ctx.storage.put("roomId", roomKey);
      const existing = this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE user_id=?", userId).toArray()[0];
      const now = Date.now();
      const timerRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='timer'").toArray()[0];
      let activeTimer = null;
      try {
        activeTimer = timerRow ? JSON.parse(timerRow.value) : null;
      } catch {
      }
      if (!existing) {
        const count = this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM members").one().n;
        if (count >= 5) return Response.json({ error: "\u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0643\u062A\u0645\u0644\u0629 (5 \u0637\u0644\u0627\u0628)." }, { status: 409 });
        this.ctx.storage.sql.exec("INSERT INTO members(user_id,name,joined_at,last_seen,study_started_at) VALUES(?,?,?,?,?)", userId, name, now, now, activeTimer?.running && Number(activeTimer.endsAt) > now ? now : null);
      } else this.ctx.storage.sql.exec("UPDATE members SET name=?,last_seen=?,study_started_at=CASE WHEN ?=1 AND study_started_at IS NULL THEN ? ELSE study_started_at END WHERE user_id=?", name, now, activeTimer?.running && Number(activeTimer.endsAt) > now ? 1 : 0, now, userId);
      const alarmAt = activeTimer?.running ? Math.min(now + 45e3, Number(activeTimer.endsAt)) : now + 45e3;
      await this.ctx.storage.setAlarm(alarmAt);
      this.broadcast({ type: "presence", members: this.members() });
      return Response.json({ ok: true, members: this.members() });
    }
    if (action === "broadcast") {
      const member = this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE user_id=?", userId).toArray()[0];
      if (!member) return new Response("Forbidden", { status: 403 });
      const payload = await request.json().catch(() => null);
      if (payload?.type !== "tasks_refresh") return new Response("Invalid event", { status: 400 });
      this.broadcast({ type: "tasks_refresh" });
      return Response.json({ ok: true });
    }
    if (action === "release") {
      this.settleMember(userId);
      this.ctx.storage.sql.exec("DELETE FROM members WHERE user_id=?", userId);
      for (const ws of this.ctx.getWebSockets()) {
        const state = ws.deserializeAttachment();
        if (state?.userId === userId) try {
          ws.close(1e3, "left room");
        } catch {
        }
      }
      this.broadcast({ type: "presence", members: this.members() });
      if (this.members().length) await this.ctx.storage.setAlarm(Date.now() + 45e3);
      else await this.ctx.storage.deleteAlarm();
      return Response.json({ ok: true });
    }
    if (action === "roles") {
      const payload = await request.json().catch(() => ({}));
      const ownerId = String(payload?.ownerId || "");
      const moderatorIds = new Set((Array.isArray(payload?.moderatorIds) ? payload.moderatorIds : []).map((x) => String(x)));
      for (const ws of this.ctx.getWebSockets()) {
        const state = ws.deserializeAttachment();
        if (!state?.userId) continue;
        state.isOwner = state.userId === ownerId;
        state.isModerator = moderatorIds.has(state.userId);
        ws.serializeAttachment(state);
      }
      this.broadcast({ type: "room_roles", ownerId, moderatorIds: [...moderatorIds] });
      return Response.json({ ok: true });
    }
    if (action === "close") {
      this.settleAllMembers();
      for (const ws of this.ctx.getWebSockets()) try {
        ws.send(JSON.stringify({ type: "room_closed" }));
        ws.close(1e3, "room closed");
      } catch {
      }
      this.ctx.storage.sql.exec("DELETE FROM members");
      await this.ctx.storage.deleteAlarm();
      return Response.json({ ok: true });
    }
    if (action === "history") {
      if (!this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE user_id=?", userId).toArray().length) return Response.json({ error: "\u0644\u0633\u062A \u0639\u0636\u0648\u064B\u0627 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629." }, { status: 403 });
      const messages = this.ctx.storage.sql.exec("SELECT id,user_id,name,content,created_at FROM messages ORDER BY created_at DESC LIMIT 60").toArray().reverse();
      return Response.json({ messages, members: this.members() });
    }
    if (action === "websocket") {
      await this.finishTimerIfExpired();
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Expected websocket", { status: 426 });
      const member = this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE user_id=?", userId).toArray()[0];
      if (!member) return new Response("Join the room first", { status: 403 });
      for (const ws of this.ctx.getWebSockets()) {
        const state = ws.deserializeAttachment();
        if (state?.userId === userId) try {
          ws.close(4001, "reconnected");
        } catch {
        }
      }
      const pair = new WebSocketPair(), [client, server] = Object.values(pair);
      this.ctx.acceptWebSocket(server);
      server.serializeAttachment({ userId, name, isOwner: request.headers.get("x-room-is-owner") === "1", isModerator: request.headers.get("x-room-is-moderator") === "1", roomId: String(request.headers.get("x-room-id") || ""), joinedAt: Date.now() });
      const timerRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='timer'").toArray()[0];
      const messages = this.ctx.storage.sql.exec("SELECT id,user_id,name,content,created_at FROM messages ORDER BY created_at DESC LIMIT 60").toArray().reverse();
      const chatLockRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='chat_locked'").toArray()[0];
      server.send(JSON.stringify({ type: "hello", members: this.members(), messages, timer: timerRow ? JSON.parse(timerRow.value) : { running: false, duration: 0, startedAt: 0, endsAt: 0 }, chatLocked: chatLockRow?.value === "1" }));
      const mutedUsers = this.ctx.storage.sql.exec("SELECT user_id FROM mic_mutes").toArray().map((row) => row.user_id);
      server.send(JSON.stringify({ type: "hello_muted", mutedUsers }));
      this.broadcast({ type: "presence", members: this.members() });
      return new Response(null, { status: 101, webSocket: client });
    }
    return new Response("Not found", { status: 404 });
  }
  async webSocketMessage(ws, message2) {
    const state = ws.deserializeAttachment();
    if (!state?.userId || typeof message2 !== "string") return;
    let data;
    try {
      data = JSON.parse(message2);
    } catch {
      return;
    }
    if (data?.type === "ping") {
      const sentAt = Number(data.sentAt) || 0;
      if (sentAt > 0) try {
        ws.send(JSON.stringify({ type: "pong", sentAt }));
      } catch {
      }
      return;
    }
    if (data?.type === "network_quality") {
      const quality = ["good", "fair", "weak", "unknown"].includes(String(data.quality)) ? String(data.quality) : "unknown";
      const latency = Math.max(0, Math.min(6e4, Math.floor(Number(data.latencyMs) || 0))), now = Date.now();
      this.ctx.storage.sql.exec("INSERT INTO network_quality(user_id,quality,latency_ms,updated_at) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET quality=excluded.quality,latency_ms=excluded.latency_ms,updated_at=excluded.updated_at", state.userId, quality, latency, now);
      this.broadcast({ type: "presence", members: this.members() });
      return;
    }
    if (data?.type === "heartbeat") {
      const beatAt = Date.now();
      const previous = this.ctx.storage.sql.exec("SELECT last_seen FROM members WHERE user_id=?", state.userId).toArray()[0];
      this.ctx.storage.sql.exec("UPDATE members SET last_seen=? WHERE user_id=?", beatAt, state.userId);
      const elapsed = Math.round((beatAt - Number(previous?.last_seen || beatAt)) / 1e3);
      if (elapsed >= 5) {
        try {
          await addRoomUsage(this.env, state.userId, Math.min(elapsed, 90));
        } catch (error) {
          console.error("Room usage accrual failed", error);
        }
      }
      await this.finishTimerIfExpired();
      return;
    }
    if (data?.type === "chat") {
      const lockRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='chat_locked'").toArray()[0];
      const chatLocked = lockRow?.value === "1";
      if (chatLocked && !state.isOwner && !state.isModerator) {
        try {
          ws.send(JSON.stringify({ type: "notice", message: "\u0627\u0644\u0634\u0627\u062A \u0645\u062A\u0648\u0642\u0641 \u0645\u0624\u0642\u062A\u064B\u0627 \u0644\u0644\u062A\u0631\u0643\u064A\u0632. \u0627\u0646\u062A\u0638\u0631 \u0641\u062A\u062D\u0647 \u0645\u0646 \u0627\u0644\u0645\u0627\u0644\u0643 \u0623\u0648 \u0627\u0644\u0645\u0634\u0631\u0641." }));
        } catch {
        }
        ;
        return;
      }
      const content = String(data.content || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim().slice(0, 500);
      if (!content) return;
      const recent = this.ctx.storage.sql.exec("SELECT COUNT(*) AS n FROM messages WHERE user_id=? AND created_at>?", state.userId, Date.now() - 1e4).one().n;
      if (recent >= 8) {
        try {
          ws.send(JSON.stringify({ type: "notice", message: "\u062A\u0645\u0647\u0644 \u0642\u0644\u064A\u0644\u064B\u0627 \u0642\u0628\u0644 \u0625\u0631\u0633\u0627\u0644 \u0631\u0633\u0627\u0626\u0644 \u0623\u062E\u0631\u0649." }));
        } catch {
        }
        ;
        return;
      }
      const row = { id: crypto.randomUUID(), user_id: state.userId, name: state.name, content, created_at: Date.now() };
      this.ctx.storage.sql.exec("INSERT INTO messages(id,user_id,name,content,created_at) VALUES(?,?,?,?,?)", row.id, row.user_id, row.name, row.content, row.created_at);
      this.ctx.storage.sql.exec("DELETE FROM messages WHERE created_at<?", Date.now() - 864e5);
      this.ctx.storage.sql.exec("DELETE FROM messages WHERE id IN (SELECT id FROM messages ORDER BY created_at DESC LIMIT -1 OFFSET 100)");
      this.broadcast({ type: "chat", message: row });
      return;
    }
    if (data?.type === "timer") {
      if (!state.isOwner && !state.isModerator) return;
      const action = String(data.action || "");
      if (action === "start") {
        const duration = Math.max(10, Math.min(180, Math.floor(Number(data.duration) || 25)));
        const now = Date.now();
        const timer = { running: true, duration, startedAt: now, endsAt: now + duration * 6e4 };
        this.ctx.storage.sql.exec("UPDATE members SET study_started_at=? WHERE study_started_at IS NULL", now);
        this.ctx.storage.sql.exec("INSERT INTO room_state(key,value) VALUES('timer',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", JSON.stringify(timer));
        await this.ctx.storage.setAlarm(Math.min(now + 45e3, timer.endsAt));
        this.broadcast({ type: "timer", timer });
        this.broadcast({ type: "presence", members: this.members() });
      } else if (action === "pause" || action === "stop") {
        this.settleAllMembers();
        const timer = { running: false, duration: 0, startedAt: 0, endsAt: 0 };
        this.ctx.storage.sql.exec("INSERT INTO room_state(key,value) VALUES('timer',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", JSON.stringify(timer));
        this.broadcast({ type: "timer", timer });
        this.broadcast({ type: "presence", members: this.members() });
      }
      return;
    }
    if (data?.type === "chat_lock") {
      if (!state.isOwner && !state.isModerator) return;
      const locked = !!data.locked;
      this.ctx.storage.sql.exec("INSERT INTO room_state(key,value) VALUES('chat_locked',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", locked ? "1" : "0");
      this.broadcast({ type: "chat_lock", locked });
      return;
    }
    if (data?.type === "owner_mute") {
      if (!state.isOwner && !state.isModerator) return;
      const target = String(data.target || "").slice(0, 100), muted = !!data.muted;
      if (!target || target === state.userId) return;
      const exists = this.ctx.storage.sql.exec("SELECT user_id FROM members WHERE user_id=?", target).toArray()[0];
      if (!exists) return;
      const targetSocket = this.ctx.getWebSockets().find((peer) => peer.deserializeAttachment()?.userId === target);
      const targetState = targetSocket?.deserializeAttachment();
      if (state.isModerator && !state.isOwner && (targetState?.isOwner || targetState?.isModerator)) return;
      if (muted) this.ctx.storage.sql.exec("INSERT INTO mic_mutes(user_id,muted_at) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET muted_at=excluded.muted_at", target, Date.now());
      else this.ctx.storage.sql.exec("DELETE FROM mic_mutes WHERE user_id=?", target);
      this.broadcast({ type: "mic_forced", userId: target, muted });
      return;
    }
    if (data?.type === "mic") {
      const forced = this.ctx.storage.sql.exec("SELECT user_id FROM mic_mutes WHERE user_id=?", state.userId).toArray()[0];
      if (forced && data.enabled) {
        try {
          ws.send(JSON.stringify({ type: "mic_forced", userId: state.userId, muted: true }));
        } catch {
        }
        ;
        return;
      }
      this.broadcast({ type: "mic", userId: state.userId, enabled: !!data.enabled });
      return;
    }
    if (data?.type === "signal") {
      const target = String(data.target || "");
      if (!target || target === state.userId) return;
      for (const peer of this.ctx.getWebSockets()) {
        const peerState = peer.deserializeAttachment();
        if (peerState?.userId === target) {
          try {
            peer.send(JSON.stringify({ type: "signal", from: state.userId, payload: data.payload }));
          } catch {
          }
          ;
          break;
        }
      }
    }
  }
  async webSocketClose(ws) {
    const state = ws.deserializeAttachment();
    if (!state?.userId) return;
    const stillConnected = this.ctx.getWebSockets().some((peer) => peer !== ws && peer.deserializeAttachment()?.userId === state.userId);
    if (!stillConnected) {
      this.ctx.storage.sql.exec("UPDATE members SET last_seen=? WHERE user_id=?", Date.now(), state.userId);
      if (this.members().length) await this.ctx.storage.setAlarm(Date.now() + 45e3);
    }
  }
  async alarm() {
    await this.finishTimerIfExpired();
    const stale = this.ctx.storage.sql.exec("SELECT user_id,last_seen FROM members WHERE last_seen<?", Date.now() - 18e4).toArray();
    for (const row of stale) {
      this.settleMember(row.user_id, Number(row.last_seen || Date.now()));
      this.ctx.storage.sql.exec("DELETE FROM members WHERE user_id=?", row.user_id);
      try {
        const roomId = await this.ctx.storage.get("roomId");
        if (roomId) await this.env.DB.prepare("DELETE FROM study_room_members WHERE room_id=? AND user_id=?").bind(roomId, row.user_id).run();
      } catch {
      }
    }
    if (stale.length) {
      this.broadcast({ type: "presence", members: this.members() });
      const roomId = await this.ctx.storage.get("roomId");
      if (roomId) await closeStudyRoomIfUnstaffed(this.env, roomId);
    }
    if (this.members().length) {
      const timerRow = this.ctx.storage.sql.exec("SELECT value FROM room_state WHERE key='timer'").toArray()[0];
      let timer = null;
      try {
        timer = timerRow ? JSON.parse(timerRow.value) : null;
      } catch {
      }
      await this.ctx.storage.setAlarm(timer?.running ? Math.min(Date.now() + 45e3, Number(timer.endsAt) || Date.now() + 45e3) : Date.now() + 45e3);
    }
  }
};
var COOKIE = "thanaweya_session";
var ADMIN_COOKIE = "thanaweya_admin_session";
var SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(self), microphone=(self), geolocation=(self)",
  "strict-transport-security": "max-age=31536000; includeSubDomains"
};
var CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' https://accounts.google.com https://www.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob:",
  "connect-src 'self' https://accounts.google.com",
  "frame-src https://accounts.google.com https://phet.colorado.edu",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'"
].join("; ");
var ROOM_JOIN_JS = `/* \u062B\u0627\u0646\u0648\u064A\u0629 \u2014 \u0641\u062A\u062D \u063A\u0631\u0641\u0629 \u0645\u0630\u0627\u0643\u0631\u0629 \u0645\u0646 \u0644\u064A\u0646\u0643 \u0627\u0644\u062F\u0639\u0648\u0629 /r/<code> */
(function () {
  var m = /^\\/r\\/([A-Za-z0-9]{6,32})\\/?$/.exec(window.location.pathname);
  if (!m) return;
  var raw = m[1];
  try { localStorage.setItem("thanaweya_page", "studyRooms"); } catch (e) {}
  var KEY = "thanaweya_join_room";
  var started = false;
  var finished = false;
  var msgEl = null;
  var actEl = null;

  function card() {
    if (msgEl) return;
    var wrap = document.createElement("div");
    wrap.setAttribute("dir", "rtl");
    wrap.setAttribute("lang", "ar");
    wrap.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483000;display:flex;justify-content:center;padding:14px;pointer-events:none;font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif";
    var box = document.createElement("div");
    box.style.cssText = "pointer-events:auto;max-width:430px;width:100%;background:#101722;color:#e8eef7;border:1px solid #24313f;border-radius:16px;padding:14px 16px;box-shadow:0 12px 34px rgba(0,0,0,.5);font-size:14px;line-height:1.75";
    var title = document.createElement("div");
    title.textContent = "\u062F\u0639\u0648\u0629 \u063A\u0631\u0641\u0629 \u0645\u0630\u0627\u0643\u0631\u0629";
    title.style.cssText = "font-weight:700;margin-bottom:4px;color:#cfe3ff";
    msgEl = document.createElement("div");
    msgEl.textContent = "\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645...";
    actEl = document.createElement("div");
    actEl.style.cssText = "margin-top:10px;display:none";
    box.appendChild(title);
    box.appendChild(msgEl);
    box.appendChild(actEl);
    wrap.appendChild(box);
    (document.body || document.documentElement).appendChild(wrap);
  }

  function say(text) {
    card();
    msgEl.textContent = text;
  }

  function offer(text, label, href) {
    card();
    actEl.textContent = "";
    actEl.style.display = "block";
    if (!text) return;
    var a = document.createElement("a");
    a.href = href || "/";
    a.textContent = label || "\u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0648\u0642\u0639";
    a.style.cssText = "display:inline-block;background:#1d4ed8;color:#fff;text-decoration:none;padding:8px 14px;border-radius:10px;font-weight:600";
    actEl.appendChild(a);
    if (text) msgEl.textContent = text;
  }

  function api(path, body) {
    return fetch(path, {
      method: "POST",
      credentials: "include",
      cache: "no-store",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.text().then(function (t) {
        var d = {};
        try { d = JSON.parse(t) || {}; } catch (e) { d = {}; }
        return { ok: r.ok, status: r.status, data: d };
      });
    });
  }

  function finish(roomId) {
    if (finished) return;
    finished = true;
    try { localStorage.setItem(KEY, String(roomId)); } catch (e) {}
    try { localStorage.setItem("thanaweya_page", "studyRooms"); } catch (e) {}
    say("\u062A\u0645 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u2705 \u0628\u0646\u0641\u062A\u062D \u0627\u0644\u063A\u0631\u0641\u0629...");
    window.location.replace("/rooms");
  }

  function fail(text) {
    say(text || "\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0644\u0644\u063A\u0631\u0641\u0629.");
    offer("", "\u0627\u0641\u062A\u062D \u063A\u0631\u0641 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629", "/");
  }

  function waitForLogin() {
    say("\u0627\u0646\u062A \u0645\u0634 \u0645\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644. \u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0645\u0646 \u0627\u0644\u0634\u0627\u0634\u0629 \u062F\u064A\u060C \u0648\u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0647\u064A\u0643\u0645\u0644 \u0644\u0648\u062D\u062F\u0647.");
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if (tries > 240) { clearInterval(timer); return; }
      fetch("/api/auth/me", { credentials: "include", cache: "no-store" })
        .then(function (r) { if (r.ok) { clearInterval(timer); started = false; join(); } })
        .catch(function () {});
    }, 2500);
  }

  function join() {
    if (started || finished) return;
    started = true;
    var isId = /^[0-9a-fA-F]{32}$/.test(raw);
    if (isId) {
      api("/api/study-rooms/" + encodeURIComponent(raw), { action: "join" })
        .then(function (r) {
          if (r.ok) return finish(raw);
          if (r.status === 401) return waitForLogin();
          fail(r.data && r.data.error);
        })
        .catch(function () { fail("\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645. \u062C\u0631\u0651\u0628 \u062A\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u062A\u0627\u0646\u064A."); });
      return;
    }
    api("/api/study-rooms", { action: "joinByCode", inviteCode: String(raw).toUpperCase() })
      .then(function (r) {
        if (r.ok && r.data && r.data.room && r.data.room.id) return finish(r.data.room.id);
        if (r.status === 401) return waitForLogin();
        fail(r.data && r.data.error);
      })
      .catch(function () { fail("\u062A\u0639\u0630\u0631 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0628\u0627\u0644\u062E\u0627\u062F\u0645. \u062C\u0631\u0651\u0628 \u062A\u0641\u062A\u062D \u0627\u0644\u0644\u064A\u0646\u0643 \u062A\u0627\u0646\u064A."); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", join);
  } else {
    join();
  }
})();
`;
var ROOM_INVITE_PATH = /^\/r\/([A-Za-z0-9]{6,32})\/?$/;
var APP_PAGE_PATHS = /* @__PURE__ */ new Set(["/curriculum", "/rooms", "/settings", "/tasks", "/plan", "/focus", "/schedule", "/community", "/sims", "/stats", "/lectures", "/review", "/questions", "/notes", "/mistakes", "/family", "/achievements", "/calendar", "/memory", "/mission", "/rpg", "/time", "/mods", "/dna"]);
function withSecurityHeaders(headers) {
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!headers.has(k)) headers.set(k, v);
  return headers;
}
__name(withSecurityHeaders, "withSecurityHeaders");
__name2(withSecurityHeaders, "withSecurityHeaders");
function json(data, status = 200, headers = {}, request) {
  const origin = request?.headers.get("Origin") || "";
  const allowed = origin === "https://thanaweya.sheenomatp.workers.dev" ? origin : "";
  return new Response(JSON.stringify(data), { status, headers: {
    ...SECURITY_HEADERS,
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store, no-cache, must-revalidate",
    "pragma": "no-cache",
    ...allowed ? { "access-control-allow-origin": allowed, "access-control-allow-credentials": "true", "vary": "Origin" } : {},
    ...headers
  } });
}
__name(json, "json");
__name2(json, "json");
function cookieNamed(request, name) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return rest.join("=");
  }
  return "";
}
__name(cookieNamed, "cookieNamed");
__name2(cookieNamed, "cookieNamed");
function cookieValue(request) {
  return cookieNamed(request, COOKIE);
}
__name(cookieValue, "cookieValue");
__name2(cookieValue, "cookieValue");
function adminCookieValue(request) {
  return cookieNamed(request, ADMIN_COOKIE);
}
__name(adminCookieValue, "adminCookieValue");
__name2(adminCookieValue, "adminCookieValue");
async function body(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
__name(body, "body");
__name2(body, "body");
var schemaReady = /* @__PURE__ */ new WeakSet();
var pageViewsReady = /* @__PURE__ */ new WeakSet();
async function ensurePageViews(env) {
  if (pageViewsReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_page_views (id INTEGER PRIMARY KEY AUTOINCREMENT, day TEXT NOT NULL, created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_page_views_day ON site_page_views(day)").run();
  pageViewsReady.add(env.DB);
}
__name(ensurePageViews, "ensurePageViews");
__name2(ensurePageViews, "ensurePageViews");
async function ensureSchema(env) {
  if (schemaReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY,email TEXT NOT NULL UNIQUE,name TEXT NOT NULL,password_hash TEXT NOT NULL,password_salt TEXT NOT NULL,phone TEXT,email_verified_at INTEGER,role TEXT NOT NULL DEFAULT 'user',verified INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)").run();
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN email_verified_at INTEGER").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN verified INTEGER NOT NULL DEFAULT 0").run();
  } catch {
  }
  await env.DB.prepare("INSERT OR IGNORE INTO users(id,email,name,password_hash,password_salt,email_verified_at,role,verified,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind("owner-hamza", "hamza@thanaweya.dev", "Hamza Shaheen", "OWNER_LOGIN_ONLY", "OWNER_LOGIN_ONLY", Date.now(), "owner", 1, Date.now(), Date.now()).run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_phones (user_id TEXT PRIMARY KEY, phone TEXT UNIQUE, updated_at INTEGER NOT NULL, FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN phone TEXT").run();
  } catch {
  }
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO user_phones(user_id,phone,updated_at) SELECT id,phone,updated_at FROM users WHERE phone IS NOT NULL AND phone<>''").run();
  } catch {
  }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at INTEGER NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS auth_codes (id TEXT PRIMARY KEY,email TEXT NOT NULL,type TEXT NOT NULL,code_hash TEXT NOT NULL,payload_json TEXT,expires_at INTEGER NOT NULL,attempts INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_auth_codes_lookup ON auth_codes(email,type,expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(user_id,day), FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_chats (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,title TEXT NOT NULL DEFAULT '\u0645\u062D\u0627\u062F\u062B\u0629 \u062C\u062F\u064A\u062F\u0629',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_messages (id TEXT PRIMARY KEY,chat_id TEXT NOT NULL,role TEXT NOT NULL,text TEXT NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(chat_id) REFERENCES ai_chats(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_ai_chats_user_updated ON ai_chats(user_id,updated_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_ai_messages_chat_created ON ai_messages(chat_id,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_data (user_id TEXT PRIMARY KEY,data_json TEXT NOT NULL DEFAULT '{}',updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS parent_link_requests (id TEXT PRIMARY KEY,parent_id TEXT NOT NULL,student_id TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(parent_id) REFERENCES users(id) ON DELETE CASCADE,FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_parent_requests_student_status ON parent_link_requests(student_id,status)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_parent_requests_parent_status ON parent_link_requests(parent_id,status)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS parent_student_links (id TEXT PRIMARY KEY,parent_id TEXT NOT NULL,student_id TEXT NOT NULL,created_at INTEGER NOT NULL,UNIQUE(parent_id,student_id),FOREIGN KEY(parent_id) REFERENCES users(id) ON DELETE CASCADE,FOREIGN KEY(student_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_parent_links_student ON parent_student_links(student_id)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_parent_links_parent ON parent_student_links(parent_id)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS family_messages (id TEXT PRIMARY KEY,link_id TEXT NOT NULL,sender_id TEXT NOT NULL,recipient_id TEXT NOT NULL,message TEXT NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(link_id) REFERENCES parent_student_links(id) ON DELETE CASCADE,FOREIGN KEY(sender_id) REFERENCES users(id) ON DELETE CASCADE,FOREIGN KEY(recipient_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_family_messages_link_created ON family_messages(link_id,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS family_goals (id TEXT PRIMARY KEY,link_id TEXT NOT NULL,title TEXT NOT NULL,proposed_by TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',student_approved INTEGER NOT NULL DEFAULT 0,parent_approved INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(link_id) REFERENCES parent_student_links(id) ON DELETE CASCADE,FOREIGN KEY(proposed_by) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_family_goals_link_created ON family_goals(link_id,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS global_lectures (id TEXT PRIMARY KEY,title TEXT NOT NULL,subject_name TEXT NOT NULL,url TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',kind TEXT NOT NULL DEFAULT 'link',enabled INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_global_lectures_subject ON global_lectures(subject_name,enabled)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS global_notifications (id TEXT PRIMARY KEY,title TEXT NOT NULL,message TEXT NOT NULL,type TEXT NOT NULL DEFAULT 'info',enabled INTEGER NOT NULL DEFAULT 1,expires_at INTEGER,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_global_notifications_active ON global_notifications(enabled,expires_at,created_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_subscriptions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,endpoint TEXT NOT NULL UNIQUE,p256dh TEXT NOT NULL,auth TEXT NOT NULL,user_agent TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_push_subscriptions_user ON push_subscriptions(user_id)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_push_subscriptions_updated ON push_subscriptions(updated_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS subscriptions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'active',started_at INTEGER NOT NULL,expires_at INTEGER NOT NULL,payment_reference TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_subscriptions_user ON subscriptions(user_id,expires_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_subscriptions_active ON subscriptions(status,expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS verification_requests (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',transfer_phone TEXT NOT NULL,receipt_file_id TEXT NOT NULL,telegram_message_id TEXT,created_at INTEGER NOT NULL,reviewed_at INTEGER,reviewed_by TEXT,rejection_reason TEXT,payment_reference TEXT,subscription_id TEXT,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_verification_requests_status ON verification_requests(status,created_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_verification_requests_user ON verification_requests(user_id,created_at)").run();
  schemaReady.add(env.DB);
}
__name(ensureSchema, "ensureSchema");
__name2(ensureSchema, "ensureSchema");
var authSchemaReady = /* @__PURE__ */ new WeakSet();
var studyRoomSchemaReady = /* @__PURE__ */ new WeakSet();
async function ensureStudyRoomSchema(env) {
  if (studyRoomSchemaReady.has(env.DB)) return;
  await ensureAuthSchema(env);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_rooms (id TEXT PRIMARY KEY,title TEXT NOT NULL,subject TEXT NOT NULL DEFAULT '\u0639\u0627\u0645',description TEXT NOT NULL DEFAULT '',visibility TEXT NOT NULL DEFAULT 'public',invite_hash TEXT,owner_user_id TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(owner_user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_room_members (room_id TEXT NOT NULL,user_id TEXT NOT NULL,joined_at INTEGER NOT NULL,PRIMARY KEY(room_id,user_id),FOREIGN KEY(room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_room_moderators (room_id TEXT NOT NULL,user_id TEXT NOT NULL,created_by TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(room_id,user_id),FOREIGN KEY(room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_room_usage (user_id TEXT NOT NULL,day TEXT NOT NULL,seconds INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL,PRIMARY KEY(user_id,day))").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_room_moderators_room ON study_room_moderators(room_id,user_id)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_rooms_open ON study_rooms(status,visibility,created_at DESC)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_room_members_user ON study_room_members(user_id,joined_at DESC)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_room_reports (id TEXT PRIMARY KEY,room_id TEXT NOT NULL,reporter_id TEXT NOT NULL,target_user_id TEXT NOT NULL,reason TEXT NOT NULL,details TEXT NOT NULL DEFAULT '',status TEXT NOT NULL DEFAULT 'open',evidence_json TEXT NOT NULL DEFAULT '{}',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,FOREIGN KEY(reporter_id) REFERENCES users(id) ON DELETE CASCADE,FOREIGN KEY(target_user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS study_room_tasks (id TEXT PRIMARY KEY,room_id TEXT NOT NULL,user_id TEXT NOT NULL,title TEXT NOT NULL,completed INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(room_id) REFERENCES study_rooms(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_room_tasks_room_user ON study_room_tasks(room_id,user_id,created_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_study_room_reports_status ON study_room_reports(status,created_at DESC)").run();
  studyRoomSchemaReady.add(env.DB);
}
__name(ensureStudyRoomSchema, "ensureStudyRoomSchema");
__name2(ensureStudyRoomSchema, "ensureStudyRoomSchema");
async function ensureAuthSchema(env) {
  if (authSchemaReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY,email TEXT NOT NULL UNIQUE,name TEXT NOT NULL,password_hash TEXT NOT NULL,password_salt TEXT NOT NULL,phone TEXT,email_verified_at INTEGER,role TEXT NOT NULL DEFAULT 'user',verified INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)").run();
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN email_verified_at INTEGER").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'user'").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN verified INTEGER NOT NULL DEFAULT 0").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE users ADD COLUMN phone TEXT").run();
  } catch {
  }
  const now = Date.now();
  await env.DB.prepare("INSERT OR IGNORE INTO users(id,email,name,password_hash,password_salt,email_verified_at,role,verified,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind("owner-hamza", "hamza@thanaweya.dev", "Hamza Shaheen", "OWNER_LOGIN_ONLY", "OWNER_LOGIN_ONLY", now, "owner", 1, now, now).run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_phones (user_id TEXT PRIMARY KEY, phone TEXT UNIQUE, updated_at INTEGER NOT NULL, FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  try {
    await env.DB.prepare("INSERT OR IGNORE INTO user_phones(user_id,phone,updated_at) SELECT id,phone,updated_at FROM users WHERE phone IS NOT NULL AND phone<>''").run();
  } catch {
  }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at INTEGER NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_sessions_expiry ON sessions(expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS auth_codes (id TEXT PRIMARY KEY,email TEXT NOT NULL,type TEXT NOT NULL,code_hash TEXT NOT NULL,payload_json TEXT,expires_at INTEGER NOT NULL,attempts INTEGER NOT NULL DEFAULT 0,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_auth_codes_lookup ON auth_codes(email,type,expires_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_data (user_id TEXT PRIMARY KEY,data_json TEXT NOT NULL DEFAULT '{}',updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  authSchemaReady.add(env.DB);
}
__name(ensureAuthSchema, "ensureAuthSchema");
__name2(ensureAuthSchema, "ensureAuthSchema");
var SESSION_DAYS = 30;
function generateOtpCode() {
  const value = new Uint32Array(1);
  crypto.getRandomValues(value);
  return String(1e5 + value[0] % 9e5);
}
__name(generateOtpCode, "generateOtpCode");
__name2(generateOtpCode, "generateOtpCode");
async function otpHash(email, type, code) {
  return sha256(email + ":" + type + ":" + code);
}
__name(otpHash, "otpHash");
__name2(otpHash, "otpHash");
var GOOGLE_CERTS_URL = "https://www.googleapis.com/oauth2/v3/certs";
var googleCertsCache = null;
function base64UrlToBytes(value) {
  const normalized = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + (normalized.length % 4 === 2 ? "==" : normalized.length % 4 === 3 ? "=" : "");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}
__name(base64UrlToBytes, "base64UrlToBytes");
__name2(base64UrlToBytes, "base64UrlToBytes");
async function googleSigningKeys(forceRefresh = false) {
  if (!forceRefresh && googleCertsCache && googleCertsCache.expiresAt > Date.now()) return googleCertsCache.keys;
  const res = await fetch(GOOGLE_CERTS_URL, { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error("GOOGLE_CERTS_UNAVAILABLE");
  const data = await res.json().catch(() => null);
  const keys = Array.isArray(data?.keys) ? data.keys : [];
  if (!keys.length) throw new Error("GOOGLE_CERTS_UNAVAILABLE");
  const maxAge = Number((res.headers.get("cache-control") || "").match(/max-age=(\d+)/)?.[1] || 3600);
  googleCertsCache = { keys, expiresAt: Date.now() + Math.max(60, Math.min(maxAge, 21600)) * 1e3 };
  return keys;
}
__name(googleSigningKeys, "googleSigningKeys");
__name2(googleSigningKeys, "googleSigningKeys");
async function verifyGoogleIdToken(credential, clientId) {
  const parts = String(credential || "").split(".");
  if (parts.length !== 3) throw new Error("GOOGLE_TOKEN_INVALID");
  let header = null, claims = null;
  try {
    header = JSON.parse(new TextDecoder().decode(base64UrlToBytes(parts[0])));
    claims = JSON.parse(new TextDecoder().decode(base64UrlToBytes(parts[1])));
  } catch {
    throw new Error("GOOGLE_TOKEN_INVALID");
  }
  if (!header || header.alg !== "RS256") throw new Error("GOOGLE_TOKEN_INVALID");
  const issuer = String(claims?.iss || "");
  if (issuer !== "accounts.google.com" && issuer !== "https://accounts.google.com") throw new Error("GOOGLE_TOKEN_INVALID");
  const audiences = (Array.isArray(claims?.aud) ? claims.aud : [claims?.aud]).map((v) => String(v || ""));
  if (!clientId || !audiences.includes(clientId)) throw new Error("GOOGLE_TOKEN_AUDIENCE");
  const expiresAt = Number(claims?.exp || 0) * 1e3;
  if (!expiresAt || expiresAt <= Date.now()) throw new Error("GOOGLE_TOKEN_EXPIRED");
  const issuedAt = Number(claims?.iat || 0) * 1e3;
  if (issuedAt && issuedAt > Date.now() + 5 * 60 * 1e3) throw new Error("GOOGLE_TOKEN_INVALID");
  const signature = base64UrlToBytes(parts[2]);
  const signed = new TextEncoder().encode(parts[0] + "." + parts[1]);
  const kid = String(header.kid || "");
  for (const refresh of [false, true]) {
    const keys = await googleSigningKeys(refresh);
    const jwk = kid ? keys.find((k) => String(k?.kid || "") === kid) : keys.length === 1 ? keys[0] : null;
    if (!jwk) continue;
    try {
      const key = await crypto.subtle.importKey("jwk", { kty: "RSA", n: String(jwk.n || ""), e: String(jwk.e || "") }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
      if (await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, signature, signed)) return claims;
    } catch {
    }
  }
  throw new Error("GOOGLE_TOKEN_INVALID");
}
__name(verifyGoogleIdToken, "verifyGoogleIdToken");
__name2(verifyGoogleIdToken, "verifyGoogleIdToken");
var loginThrottleReady = /* @__PURE__ */ new WeakSet();
var LOGIN_MAX_FAILS = 8;
var LOGIN_WINDOW_MS = 15 * 60 * 1e3;
async function ensureLoginThrottle(env) {
  if (loginThrottleReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY,fails INTEGER NOT NULL DEFAULT 0,first_at INTEGER NOT NULL,last_at INTEGER NOT NULL)").run();
  loginThrottleReady.add(env.DB);
}
__name(ensureLoginThrottle, "ensureLoginThrottle");
__name2(ensureLoginThrottle, "ensureLoginThrottle");
var LOGIN_IP_LIMITS = [[15, 10 * 60 * 1e3], [50, 60 * 60 * 1e3]];
var loginIpReady = /* @__PURE__ */ new WeakSet();
async function ensureLoginIpTable(env) {
  if (loginIpReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS login_ip_fails (k TEXT NOT NULL, ts INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_login_ip_fails ON login_ip_fails(k, ts)").run();
  loginIpReady.add(env.DB);
}
__name(ensureLoginIpTable, "ensureLoginIpTable");
__name2(ensureLoginIpTable, "ensureLoginIpTable");
async function loginIpKey(ip) {
  return "ip:" + await sha256(String(ip || "unknown"));
}
__name(loginIpKey, "loginIpKey");
__name2(loginIpKey, "loginIpKey");
async function loginIpBlockSeconds(env, ip) {
  try {
    await ensureLoginIpTable(env);
    const key = await loginIpKey(ip);
    const now = Date.now();
    for (const [max, win] of LOGIN_IP_LIMITS) {
      const row = await env.DB.prepare("SELECT COUNT(*) n, MIN(ts) oldest FROM login_ip_fails WHERE k=? AND ts>?").bind(key, now - win).first();
      if (Number(row?.n || 0) >= max) {
        const oldest = Number(row?.oldest || 0);
        return Math.max(1, Math.ceil((oldest + win - now) / 1e3));
      }
    }
    return 0;
  } catch {
    return 0;
  }
}
__name(loginIpBlockSeconds, "loginIpBlockSeconds");
__name2(loginIpBlockSeconds, "loginIpBlockSeconds");
async function loginIpFailed(env, ip) {
  try {
    await ensureLoginIpTable(env);
    const key = await loginIpKey(ip);
    const now = Date.now();
    await env.DB.prepare("INSERT INTO login_ip_fails(k, ts) VALUES (?,?)").bind(key, now).run();
    if (Math.random() < 0.05) await env.DB.prepare("DELETE FROM login_ip_fails WHERE ts < ?").bind(now - 2 * 60 * 60 * 1e3).run();
  } catch {
  }
}
__name(loginIpFailed, "loginIpFailed");
__name2(loginIpFailed, "loginIpFailed");
async function loginThrottleKey(request, email) {
  const ip = String(request.headers.get("CF-Connecting-IP") || "unknown");
  return sha256(ip + "|" + email);
}
__name(loginThrottleKey, "loginThrottleKey");
__name2(loginThrottleKey, "loginThrottleKey");
async function loginBlocked(env, key) {
  try {
    await ensureLoginThrottle(env);
    const row = await env.DB.prepare("SELECT fails,first_at FROM login_attempts WHERE key=?").bind(key).first();
    if (!row) return false;
    if (Date.now() - Number(row.first_at) > LOGIN_WINDOW_MS) return false;
    return Number(row.fails) >= LOGIN_MAX_FAILS;
  } catch {
    return false;
  }
}
__name(loginBlocked, "loginBlocked");
__name2(loginBlocked, "loginBlocked");
async function loginFailed(env, key) {
  try {
    await ensureLoginThrottle(env);
    const now = Date.now();
    await env.DB.prepare("INSERT INTO login_attempts(key,fails,first_at,last_at) VALUES(?,1,?,?) ON CONFLICT(key) DO UPDATE SET fails=CASE WHEN ?-first_at>? THEN 1 ELSE fails+1 END,first_at=CASE WHEN ?-first_at>? THEN ? ELSE first_at END,last_at=?").bind(key, now, now, now, LOGIN_WINDOW_MS, now, LOGIN_WINDOW_MS, now, now).run();
  } catch {
  }
}
__name(loginFailed, "loginFailed");
__name2(loginFailed, "loginFailed");
async function loginSucceeded(env, key) {
  try {
    await env.DB.prepare("DELETE FROM login_attempts WHERE key=?").bind(key).run();
  } catch {
  }
}
__name(loginSucceeded, "loginSucceeded");
__name2(loginSucceeded, "loginSucceeded");
async function userFrom(request, env) {
  const token = cookieValue(request);
  if (!token) return null;
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare("SELECT u.id,u.email,u.name,u.role,u.verified FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(tokenHash, Date.now()).first();
  return row || null;
}
__name(userFrom, "userFrom");
__name2(userFrom, "userFrom");
async function adminUserFrom(request, env) {
  const token = adminCookieValue(request);
  if (!token) return null;
  await ensureLoginAudit(env);
  const tokenHash = await sha256(token);
  const row = await env.DB.prepare("SELECT u.id,u.email,u.name,u.role,u.verified FROM admin_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.role='owner'").bind(tokenHash, Date.now()).first();
  return row || null;
}
__name(adminUserFrom, "adminUserFrom");
__name2(adminUserFrom, "adminUserFrom");
var sessionCookie = /* @__PURE__ */ __name2((token) => `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`, "sessionCookie");
var clearCookie = /* @__PURE__ */ __name2(() => `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`, "clearCookie");
var adminSessionCookie = /* @__PURE__ */ __name2((token) => `${ADMIN_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${SESSION_DAYS * 86400}`, "adminSessionCookie");
var clearAdminCookie = /* @__PURE__ */ __name2(() => `${ADMIN_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`, "clearAdminCookie");
async function createSession(userId, env) {
  const token = randomHex(32), hash = await sha256(token), expires = Date.now() + SESSION_DAYS * 864e5;
  await env.DB.prepare("INSERT INTO sessions(id,user_id,token_hash,expires_at,created_at) VALUES(?,?,?,?,?)").bind(randomHex(16), userId, hash, expires, Date.now()).run();
  return token;
}
__name(createSession, "createSession");
__name2(createSession, "createSession");
async function ensureClientErrors(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS client_errors (id TEXT PRIMARY KEY,source_key TEXT NOT NULL,source TEXT NOT NULL DEFAULT 'client',page TEXT NOT NULL,message TEXT NOT NULL,stack TEXT NOT NULL,user_agent TEXT NOT NULL,user_id TEXT,created_at INTEGER NOT NULL,resolved_at INTEGER)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_client_errors_created ON client_errors(created_at DESC)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_client_errors_resolved ON client_errors(resolved_at,created_at DESC)").run();
}
__name(ensureClientErrors, "ensureClientErrors");
__name2(ensureClientErrors, "ensureClientErrors");
async function ensureLoginAudit(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_sessions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,token_hash TEXT NOT NULL UNIQUE,expires_at INTEGER NOT NULL,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_admin_sessions_user ON admin_sessions(user_id)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS login_history (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,email TEXT NOT NULL,name TEXT NOT NULL,device_name TEXT NOT NULL,user_agent TEXT NOT NULL,login_type TEXT NOT NULL,logged_in_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_login_history_time ON login_history(logged_in_at DESC)").run();
}
__name(ensureLoginAudit, "ensureLoginAudit");
__name2(ensureLoginAudit, "ensureLoginAudit");
function loginDeviceName(ua) {
  const s = ua.toLowerCase();
  const os = s.includes("windows") ? "Windows" : s.includes("android") ? "Android" : s.includes("iphone") || s.includes("ipad") ? "iOS" : s.includes("mac os") || s.includes("macintosh") ? "macOS" : s.includes("linux") ? "Linux" : "\u062C\u0647\u0627\u0632 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641";
  const browser = s.includes("edg/") ? "Edge" : s.includes("opr/") || s.includes("opera") ? "Opera" : s.includes("firefox/") ? "Firefox" : s.includes("chrome/") || s.includes("crios/") ? "Chrome" : s.includes("safari/") ? "Safari" : "\u0645\u062A\u0635\u0641\u062D \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641";
  const device = s.includes("ipad") ? "iPad" : s.includes("iphone") ? "iPhone" : s.includes("android") ? s.includes("mobile") ? "\u0645\u0648\u0628\u0627\u064A\u0644 Android" : "\u062A\u0627\u0628\u0644\u062A Android" : s.includes("windows") || s.includes("macintosh") || s.includes("linux") ? "\u0643\u0645\u0628\u064A\u0648\u062A\u0631" : "\u062C\u0647\u0627\u0632";
  return device + " \xB7 " + os + " \xB7 " + browser;
}
__name(loginDeviceName, "loginDeviceName");
__name2(loginDeviceName, "loginDeviceName");
async function recordLogin(env, user, request, loginType) {
  await ensureLoginAudit(env);
  const ua = String(request.headers.get("User-Agent") || "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D").slice(0, 500);
  await env.DB.prepare("INSERT INTO login_history(id,user_id,email,name,device_name,user_agent,login_type,logged_in_at) VALUES(?,?,?,?,?,?,?,?)").bind(randomHex(12), String(user.id), String(user.email || ""), String(user.name || ""), loginDeviceName(ua), ua, loginType, Date.now()).run();
}
__name(recordLogin, "recordLogin");
__name2(recordLogin, "recordLogin");
function egyptDay2() {
  const p = new Intl.DateTimeFormat("en", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(/* @__PURE__ */ new Date());
  const v = Object.fromEntries(p.filter((x) => x.type !== "literal").map((x) => [x.type, x.value]));
  return `${v.year}-${v.month}-${v.day}`;
}
__name(egyptDay2, "egyptDay2");
__name2(egyptDay2, "egyptDay");
var ROOM_DAILY_SECONDS = 3600;
function roomDailyLimit(env) {
  const v = Number(env.STUDY_ROOM_DAILY_SECONDS || "");
  return Number.isFinite(v) && v > 0 ? Math.round(v) : ROOM_DAILY_SECONDS;
}
__name(roomDailyLimit, "roomDailyLimit");
__name2(roomDailyLimit, "roomDailyLimit");
function egyptSecondsSinceMidnight() {
  const p = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(/* @__PURE__ */ new Date());
  const v = Object.fromEntries(p.filter((x) => x.type !== "literal").map((x) => [x.type, x.value]));
  return Number(v.hour || 0) * 3600 + Number(v.minute || 0) * 60 + Number(v.second || 0);
}
__name(egyptSecondsSinceMidnight, "egyptSecondsSinceMidnight");
__name2(egyptSecondsSinceMidnight, "egyptSecondsSinceMidnight");
async function roomUsageFor(env, userId) {
  const limit = roomDailyLimit(env);
  const row = await env.DB.prepare("SELECT seconds FROM study_room_usage WHERE user_id=? AND day=?").bind(userId, egyptDay2()).first().catch(() => null);
  const raw = Math.max(0, Number(row?.seconds || 0));
  const used = Math.min(raw, limit);
  return { used, limit, remaining: Math.max(0, limit - used), resetsAt: Date.now() + (86400 - egyptSecondsSinceMidnight()) * 1e3, capped: raw >= limit };
}
__name(roomUsageFor, "roomUsageFor");
__name2(roomUsageFor, "roomUsageFor");
function roomResetLabel(usage) {
  try {
    return new Intl.DateTimeFormat("ar-EG", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date(usage.resetsAt));
  } catch {
    return "\u0628\u0643\u0631\u0629";
  }
}
__name(roomResetLabel, "roomResetLabel");
__name2(roomResetLabel, "roomResetLabel");
async function roomLimitResponse(env, userId) {
  const usage = await roomUsageFor(env, userId);
  if (!usage.capped) return null;
  return json({ error: "\u062E\u0644\u0635 \u0648\u0642\u062A \u0627\u0644\u0631\u0648\u0645\u0627\u062A \u0627\u0644\u0646\u0627\u0647\u0631\u062F\u0629. \u0628\u064A\u0631\u062C\u0639 \u0643\u0627\u0645\u0644 \u0628\u0639\u062F " + roomResetLabel(usage), code: "ROOM_DAILY_LIMIT", usage }, 403);
}
__name(roomLimitResponse, "roomLimitResponse");
__name2(roomLimitResponse, "roomLimitResponse");
async function getPageViewStats(env) {
  const today = egyptDay2();
  let totalUsers = 0, totalVisits = 0, todayVisits = 0, last7DaysVisits = 0;
  try {
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
    totalUsers = Number(row?.n || 0);
  } catch (e) {
    console.error("Telegram users stats failed", e);
  }
  try {
    await ensurePageViews(env);
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views").first();
    totalVisits = Number(row?.n || 0);
  } catch (e) {
    console.error("Telegram total visits stats failed", e);
  }
  try {
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views WHERE day=?").bind(today).first();
    todayVisits = Number(row?.n || 0);
  } catch (e) {
    console.error("Telegram today visits stats failed", e);
  }
  try {
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views WHERE day>=date(?, '-6 day')").bind(today).first();
    last7DaysVisits = Number(row?.n || 0);
  } catch (e) {
    console.error("Telegram 7-day visits stats failed", e);
  }
  return { totalUsers, totalVisits, todayVisits, last7DaysVisits };
}
__name(getPageViewStats, "getPageViewStats");
__name2(getPageViewStats, "getPageViewStats");
async function telegramCall(env, method, payload) {
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await r.json();
  if (!r.ok || !data?.ok) throw new Error(data?.description || `Telegram API error: ${r.status}`);
  return data;
}
__name(telegramCall, "telegramCall");
__name2(telegramCall, "telegramCall");
async function telegramSendPhoto(env, chatId, file, caption, replyMarkup) {
  const form = new FormData();
  form.append("chat_id", chatId);
  form.append("photo", file, file.name || "receipt.jpg");
  form.append("caption", caption.slice(0, 1024));
  form.append("reply_markup", JSON.stringify(replyMarkup));
  const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendPhoto`, { method: "POST", body: form });
  const data = await r.json();
  if (!r.ok || !data?.ok) throw new Error(data?.description || `Telegram sendPhoto error: ${r.status}`);
  return data;
}
__name(telegramSendPhoto, "telegramSendPhoto");
__name2(telegramSendPhoto, "telegramSendPhoto");
async function getSubscription(env, userId) {
  const now = Date.now();
  const row = await env.DB.prepare("SELECT id,status,started_at,expires_at,payment_reference FROM subscriptions WHERE user_id=? ORDER BY expires_at DESC LIMIT 1").bind(userId).first();
  if (!row) return { status: "none", startedAt: null, expiresAt: null, daysLeft: 0, id: null, paymentReference: null };
  const expires = Number(row.expires_at || 0);
  const active = String(row.status) === "active" && expires > now;
  if (String(row.status) === "active" && expires <= now) {
    await env.DB.prepare("UPDATE subscriptions SET status='expired',updated_at=? WHERE id=?").bind(now, String(row.id)).run();
  }
  return { status: active ? "active" : expires > 0 ? "expired" : "none", startedAt: Number(row.started_at || 0) || null, expiresAt: expires || null, daysLeft: active ? Math.max(0, Math.ceil((expires - now) / 864e5)) : 0, id: String(row.id || "") || null, paymentReference: row.payment_reference ? String(row.payment_reference) : null };
}
__name(getSubscription, "getSubscription");
__name2(getSubscription, "getSubscription");
async function hasActiveSubscription(env, userId) {
  const s = await getSubscription(env, userId);
  return s.status === "active";
}
__name(hasActiveSubscription, "hasActiveSubscription");
__name2(hasActiveSubscription, "hasActiveSubscription");
async function hasAIAccess(env, userId, role) {
  if (String(role || "") === "owner") return true;
  return hasActiveSubscription(env, userId);
}
__name(hasAIAccess, "hasAIAccess");
__name2(hasAIAccess, "hasAIAccess");
async function verifiedNow(env, userId, role) {
  if (String(role || "") === "owner") return true;
  return hasActiveSubscription(env, userId);
}
__name(verifiedNow, "verifiedNow");
__name2(verifiedNow, "verifiedNow");
function verificationKeyboard(id) {
  return { inline_keyboard: [
    [{ text: "\u2705 \u0642\u0628\u0648\u0644", callback_data: "verification_approve:" + id }, { text: "\u274C \u0631\u0641\u0636", callback_data: "verification_reject:" + id }]
  ] };
}
__name(verificationKeyboard, "verificationKeyboard");
__name2(verificationKeyboard, "verificationKeyboard");
async function sendVerificationRequestDetails(env, chatId, requestId) {
  const row = await env.DB.prepare("SELECT vr.*,u.name,u.email,p.phone FROM verification_requests vr JOIN users u ON u.id=vr.user_id LEFT JOIN user_phones p ON p.user_id=vr.user_id WHERE vr.id=?").bind(requestId).first();
  if (!row) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0637\u0644\u0628 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F.", reply_markup: dashBack() });
    return;
  }
  const text = [
    "\u{1F4B3} \u0637\u0644\u0628 \u062A\u0648\u062B\u064A\u0642",
    "",
    "\u{1F464} " + String(row.name || "\u2014"),
    "\u2709\uFE0F " + String(row.email || "\u2014"),
    "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u062D\u0633\u0627\u0628: " + String(row.phone || "\u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637"),
    "\u{1F4B8} \u062D\u0648\u0651\u0644 \u0645\u0646: " + String(row.transfer_phone || "\u2014"),
    "\u{1F4CC} \u0627\u0644\u062D\u0627\u0644\u0629: " + String(row.status || "pending"),
    "\u{1F550} " + adminFormatDate(row.created_at),
    "",
    "\u0627\u0644\u0625\u064A\u0635\u0627\u0644 \u0645\u0631\u0641\u0642 \u0641\u064A \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0623\u0635\u0644\u064A\u0629."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: verificationKeyboard(requestId) });
}
__name(sendVerificationRequestDetails, "sendVerificationRequestDetails");
__name2(sendVerificationRequestDetails, "sendVerificationRequestDetails");
async function approveVerification(env, chatId, requestId) {
  const row = await env.DB.prepare("SELECT id,user_id,status FROM verification_requests WHERE id=?").bind(requestId).first();
  if (!row) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
    return;
  }
  if (String(row.status) !== "pending") {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0637\u0644\u0628 \u062F\u0647 \u0627\u062A\u0631\u0627\u062C\u0639 \u0641\u064A\u0647 \u0628\u0627\u0644\u0641\u0639\u0644: " + String(row.status) });
    return;
  }
  await setTelegramAdminMode(env, chatId, "verification_duration", { requestId });
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u062E\u062A\u0631 \u0645\u062F\u0629 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0644\u0644\u0637\u0644\u0628 " + requestId, reply_markup: { inline_keyboard: [
    [{ text: "30 \u064A\u0648\u0645", callback_data: "verification_months:1:" + requestId }, { text: "3 \u0634\u0647\u0648\u0631", callback_data: "verification_months:3:" + requestId }],
    [{ text: "6 \u0634\u0647\u0648\u0631", callback_data: "verification_months:6:" + requestId }, { text: "\u0633\u0646\u0629", callback_data: "verification_months:12:" + requestId }],
    [{ text: "\u270F\uFE0F \u0645\u062F\u0629 \u0645\u062E\u0635\u0635\u0629", callback_data: "verification_custom:" + requestId }],
    [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "verification_cancel:" + requestId }]
  ] } });
}
__name(approveVerification, "approveVerification");
__name2(approveVerification, "approveVerification");
async function activateVerification(env, chatId, requestId, months) {
  months = Math.max(1, Math.min(120, Math.floor(months)));
  const now = Date.now();
  const row = await env.DB.prepare("SELECT vr.id,vr.user_id,vr.status,u.name,u.email FROM verification_requests vr JOIN users u ON u.id=vr.user_id WHERE vr.id=?").bind(requestId).first();
  if (!row) throw new Error("\u0637\u0644\u0628 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F.");
  if (String(row.status) !== "pending") throw new Error("\u0627\u0644\u0637\u0644\u0628 \u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0647 \u0628\u0627\u0644\u0641\u0639\u0644.");
  const current = await env.DB.prepare("SELECT id,expires_at FROM subscriptions WHERE user_id=? AND status='active' AND expires_at>? ORDER BY expires_at DESC LIMIT 1").bind(String(row.user_id), now).first();
  const start = Math.max(now, Number(current?.expires_at || 0));
  const expires = start + months * 30 * 864e5;
  const subId = randomHex(16);
  await env.DB.batch([
    env.DB.prepare("INSERT INTO subscriptions(id,user_id,status,started_at,expires_at,created_at,updated_at) VALUES(?,?,?,?,?,?,?)").bind(subId, row.user_id, "active", start, expires, now, now),
    env.DB.prepare("UPDATE verification_requests SET status='approved',reviewed_at=?,reviewed_by=?,subscription_id=? WHERE id=? AND status='pending'").bind(now, chatId, subId, requestId),
    env.DB.prepare("UPDATE users SET verified=1,updated_at=? WHERE id=?").bind(now, row.user_id)
  ]);
  await adminLog(env, chatId, "APPROVE_VERIFICATION", String(row.user_id), months + " months");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: [
    "\u2705 \u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u062A\u0648\u062B\u064A\u0642",
    "",
    "\u{1F464} " + String(row.name || "\u2014"),
    "\u2709\uFE0F " + String(row.email || "\u2014"),
    "\u{1F4C5} \u0627\u0644\u0645\u062F\u0629: " + months + " \u0634\u0647\u0631",
    "\u{1F7E2} \u064A\u0628\u062F\u0623: " + adminFormatDate(start),
    "\u23F3 \u064A\u0646\u062A\u0647\u064A: " + adminFormatDate(expires)
  ].join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u{1F4B3} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642", callback_data: "dash_verifications" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(activateVerification, "activateVerification");
__name2(activateVerification, "activateVerification");
async function rejectVerification(env, chatId, requestId) {
  const row = await env.DB.prepare("SELECT id,user_id,status FROM verification_requests WHERE id=?").bind(requestId).first();
  if (!row) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
    return;
  }
  if (String(row.status) !== "pending") {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0637\u0644\u0628 \u0627\u062A\u0631\u0627\u062C\u0639 \u0641\u064A\u0647 \u0628\u0627\u0644\u0641\u0639\u0644." });
    return;
  }
  await env.DB.prepare("UPDATE verification_requests SET status='rejected',reviewed_at=?,reviewed_by=? WHERE id=? AND status='pending'").bind(Date.now(), chatId, requestId).run();
  await adminLog(env, chatId, "REJECT_VERIFICATION", String(row.user_id));
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u062A\u0645 \u0631\u0641\u0636 \u0637\u0644\u0628 \u0627\u0644\u062A\u0648\u062B\u064A\u0642.\n\nRequest: " + requestId, reply_markup: { inline_keyboard: [[{ text: "\u{1F4B3} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642", callback_data: "dash_verifications" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(rejectVerification, "rejectVerification");
__name2(rejectVerification, "rejectVerification");
async function sendTelegramPaymentSettings(env, chatId) {
  const phone = await getPaymentPhone(env);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4B0} \u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u062D\u0627\u0644\u064A\n\n" + (phone || "\u274C \u0644\u0645 \u064A\u062A\u0645 \u062A\u062D\u062F\u064A\u062F \u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0628\u0639\u062F.") + "\n\n\u0627\u0628\u0639\u062A \u0627\u0644\u0631\u0642\u0645 \u0627\u0644\u062C\u062F\u064A\u062F \u0641\u064A \u0631\u0633\u0627\u0644\u0629 \u0645\u0646\u0641\u0635\u0644\u0629 \u0644\u062A\u062D\u062F\u064A\u062B\u0647.", reply_markup: { inline_keyboard: [[{ text: "\u2B05\uFE0F \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", callback_data: "dash_tools" }]] } });
}
__name(sendTelegramPaymentSettings, "sendTelegramPaymentSettings");
__name2(sendTelegramPaymentSettings, "sendTelegramPaymentSettings");
async function sendTelegramVerifications(env, chatId) {
  const rows = await env.DB.prepare("SELECT vr.id,vr.status,vr.transfer_phone,vr.created_at,u.name,u.email FROM verification_requests vr JOIN users u ON u.id=vr.user_id WHERE vr.status='pending' ORDER BY vr.created_at ASC LIMIT 20").all();
  const items = rows.results || [];
  const lines = ["\u{1F4B3} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0639\u0644\u0642\u0629", "", ...items.length ? items.map((x, i) => i + 1 + ". " + String(x.name || "\u2014") + " \u2014 " + String(x.email || "\u2014") + "\n   \u{1F4B8} " + String(x.transfer_phone || "\u2014") + " \xB7 " + adminFormatDate(x.created_at)) : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0637\u0644\u0628\u0627\u062A \u0645\u0639\u0644\u0642\u0629."]];
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: lines.join("\n"), reply_markup: { inline_keyboard: [
    ...items.map((x) => [{ text: "\u{1F464} " + String(x.name || "\u0637\u0644\u0628").slice(0, 40), callback_data: "verification_view:" + String(x.id) }]),
    [{ text: "\u2B05\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramVerifications, "sendTelegramVerifications");
__name2(sendTelegramVerifications, "sendTelegramVerifications");
async function getPaymentPhone(env) {
  return await getAdminSetting(env, "payment_phone", "");
}
__name(getPaymentPhone, "getPaymentPhone");
__name2(getPaymentPhone, "getPaymentPhone");
async function waBotSend(env, phone, text) {
  const base = String(env.WA_BOT_BASE || "").trim().replace(/\/$/, "");
  const token = String(env.WA_BOT_TOKEN || "").trim();
  if (!base || !token) throw new Error("\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0634 \u0645\u0636\u0628\u0648\u0637\u0629.");
  const digits = String(phone).replace(/\D/g, "");
  if (digits.length < 8) throw new Error("\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D.");
  const target = new Request(base + "/api/send", { method: "POST", headers: { "x-api-key": token, "content-type": "application/json" }, body: JSON.stringify({ to: digits, text }) });
  const response = env.WA_BOT ? await env.WA_BOT.fetch(target) : await fetch(target);
  if (response.status === 503) throw new Error("\u0627\u0644\u0628\u0648\u062A \u0645\u0634 \u0634\u063A\u0627\u0644 \u062F\u0644\u0648\u0642\u062A\u064A.");
  if (response.status === 502 || response.status === 504) throw new Error("\u0627\u0644\u0628\u0648\u062A \u0645\u0634 \u0648\u0627\u0635\u0644.");
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.ok) throw new Error(data?.error || "\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0631\u062C\u0651\u0639\u062A \u062E\u0637\u0623 (" + response.status + ")");
  return String(data.id || "");
}
__name(waBotSend, "waBotSend");
__name2(waBotSend, "waBotSend");
async function sendEmailOtp(env, email, code, type) {
  const base = String(env.GOOGLE_APPS_SCRIPT_URL || "").trim();
  const secret = String(env.GOOGLE_APPS_SCRIPT_SECRET || "").trim();
  if (!base || !secret) throw new Error("Gmail \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644 \u062D\u0627\u0644\u064A\u064B\u0627");
  let url;
  try {
    url = new URL(base);
  } catch {
    throw new Error("\u0631\u0627\u0628\u0637 GOOGLE_APPS_SCRIPT_URL \u063A\u064A\u0631 \u0635\u062D\u064A\u062D.");
  }
  if (url.pathname.endsWith("/dev")) throw new Error("GOOGLE_APPS_SCRIPT_URL \u064A\u062C\u0628 \u0623\u0646 \u064A\u0646\u062A\u0647\u064A \u0628\u0640 /exec \u0648\u0644\u064A\u0633 /dev.");
  let lastError = null;
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const u = new URL(url.toString());
    u.searchParams.set("action", "otp");
    u.searchParams.set("type", type);
    u.searchParams.set("email", email);
    u.searchParams.set("code", code);
    u.searchParams.set("otpCode", code);
    u.searchParams.set("secret", secret);
    u.searchParams.set("requestId", randomHex(20));
    u.searchParams.set("_ts", String(Date.now()));
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15e3);
    try {
      const response = await fetch(u.toString(), {
        method: "GET",
        redirect: "follow",
        headers: {
          "accept": "application/json,text/plain,*/*",
          "cache-control": "no-cache"
        },
        signal: controller.signal,
        cf: { cacheTtl: 0, cacheEverything: false }
      });
      const raw = await response.text();
      const cleaned = raw.replace(/^\\uFEFF/, "").trim();
      let data = null;
      try {
        data = JSON.parse(cleaned);
      } catch {
      }
      const deliveryMessage = String(data?.message || data?.detail || data?.result || "");
      const deliveryConfirmed = data?.sent === true || data?.accepted === true || data?.status === "sent" || data?.status === "ok" || data?.status === "success" || data?.result === "sent" || /otp email sent successfully|email sent successfully|email sent|otp sent|message sent|تم إرسال.*كود|تم إرسال.*email|تم الإرسال بنجاح/i.test(deliveryMessage);
      const plainSuccess = /^(ok|success|sent|accepted|email sent|otp sent|تم الإرسال بنجاح)$/i.test(cleaned);
      if ((data?.ok === true || data?.success === true) && deliveryConfirmed) return;
      if (response.ok && plainSuccess) return;
      if (data?.ok === false || data?.success === false || data?.status === "error") {
        throw new Error(String(data?.error || data?.message || "Google Apps Script \u0641\u0634\u0644 \u0641\u064A \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F Gmail").slice(0, 400));
      }
      const sample = cleaned.replace(/\s+/g, " ").slice(0, 300);
      if (/ppConfig|accounts\.google\.com|ServiceLogin|Sign in/i.test(sample)) {
        throw new Error("Google Apps Script \u0648\u0635\u0644\u060C \u0644\u0643\u0646 \u062D\u0633\u0627\u0628 Google \u064A\u062D\u062A\u0627\u062C \u062A\u0641\u0648\u064A\u0636 Gmail \u062F\u0627\u062E\u0644 \u0645\u0634\u0631\u0648\u0639 Apps Script. \u0634\u063A\u0651\u0644 \u062F\u0627\u0644\u0629 \u062A\u0641\u0648\u064A\u0636 Gmail \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629 \u062B\u0645 \u0623\u0639\u062F \u0627\u0644\u0646\u0634\u0631.");
      }
      throw new Error("Google Apps Script \u0623\u0639\u0627\u062F HTTP " + response.status + " \u0644\u0643\u0646 \u0644\u0645 \u064A\u0624\u0643\u062F \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F Gmail." + (sample ? " \u0627\u0644\u0631\u062F: " + sample : ""));
    } catch (e) {
      lastError = e;
      if (attempt < maxAttempts) await new Promise((resolve) => setTimeout(resolve, 1200 * attempt));
    } finally {
      clearTimeout(timeout);
    }
  }
  if (type === "reset") {
    let fallbackError = null;
    for (let attempt = 1; attempt <= 2; attempt++) {
      const u = new URL(url.toString());
      u.searchParams.set("action", "otp");
      u.searchParams.set("type", "register");
      u.searchParams.set("email", email);
      u.searchParams.set("code", code);
      u.searchParams.set("otpCode", code);
      u.searchParams.set("secret", secret);
      u.searchParams.set("requestId", randomHex(20));
      u.searchParams.set("_ts", String(Date.now()));
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25e3);
      try {
        const response = await fetch(u.toString(), {
          method: "GET",
          redirect: "follow",
          headers: { "accept": "application/json,text/plain,*/*", "cache-control": "no-cache" },
          signal: controller.signal,
          cf: { cacheTtl: 0, cacheEverything: false }
        });
        const raw = await response.text();
        const cleaned = raw.replace(/^\\uFEFF/, "").trim();
        let data = null;
        try {
          data = JSON.parse(cleaned);
        } catch {
        }
        const deliveryMessage = String(data?.message || data?.detail || data?.result || "");
        const deliveryConfirmed = data?.sent === true || data?.accepted === true || data?.status === "sent" || data?.status === "ok" || data?.status === "success" || data?.result === "sent" || /otp email sent successfully|email sent successfully|email sent|otp sent|message sent|تم إرسال.*كود|تم إرسال.*email|تم الإرسال بنجاح/i.test(deliveryMessage);
        if ((data?.ok === true || data?.success === true) && deliveryConfirmed) return;
        if (data?.ok === false || data?.success === false || data?.status === "error") {
          throw new Error(String(data?.error || data?.message || "Google Apps Script \u0631\u0641\u0636 \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0639\u0627\u062F\u0629").slice(0, 400));
        }
        throw new Error("Google Apps Script \u0644\u0645 \u064A\u0624\u0643\u062F \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0639\u0627\u062F\u0629 (HTTP " + response.status + ").");
      } catch (e) {
        fallbackError = e;
        if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 1500));
      } finally {
        clearTimeout(timeout);
      }
    }
    throw fallbackError instanceof Error ? fallbackError : new Error("\u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0639\u0628\u0631 Gmail");
  }
  throw lastError instanceof Error ? lastError : new Error("\u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F Gmail");
}
__name(sendEmailOtp, "sendEmailOtp");
__name2(sendEmailOtp, "sendEmailOtp");
async function ensurePushSubscriptions(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS push_subscriptions (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,endpoint TEXT NOT NULL UNIQUE,p256dh TEXT NOT NULL,auth TEXT NOT NULL,user_agent TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_push_subscriptions_user ON push_subscriptions(user_id)").run();
}
__name(ensurePushSubscriptions, "ensurePushSubscriptions");
__name2(ensurePushSubscriptions, "ensurePushSubscriptions");
function validatePushSubscription(value) {
  const endpoint = String(value?.endpoint || "").trim();
  const p256dh = String(value?.keys?.p256dh || "").trim();
  const auth = String(value?.keys?.auth || "").trim();
  if (!/^https:\/\//i.test(endpoint) || endpoint.length > 3e3 || !p256dh || !auth || p256dh.length > 500 || auth.length > 500) return null;
  return { endpoint, p256dh, auth };
}
__name(validatePushSubscription, "validatePushSubscription");
__name2(validatePushSubscription, "validatePushSubscription");
async function broadcastWebPush(env, title, message2, url = "/") {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY || !env.VAPID_SUBJECT) throw new Error("\u0625\u0634\u0639\u0627\u0631\u0627\u062A Push \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644\u0629: \u0623\u0636\u0641 VAPID_PUBLIC_KEY \u0648VAPID_PRIVATE_KEY \u0648VAPID_SUBJECT.");
  await ensurePushSubscriptions(env);
  const rows = await env.DB.prepare("SELECT id,user_id,endpoint,p256dh,auth FROM push_subscriptions ORDER BY updated_at DESC").all();
  const items = rows.results || [];
  let sent = 0, failed = 0, removed = 0;
  const errors = [];
  const payload = JSON.stringify({ title: title.slice(0, 120), body: message2.slice(0, 3e3), icon: "/icons/thanaweya-palestine-192.jpg", badge: "/icons/thanaweya-palestine-192.jpg", url: url.startsWith("/") ? url : "/" });
  for (const row of items) {
    try {
      const result = await sendNotification(
        { endpoint: String(row.endpoint), keys: { p256dh: String(row.p256dh), auth: String(row.auth) } },
        payload,
        { vapidDetails: { subject: env.VAPID_SUBJECT, publicKey: env.VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY }, TTL: 86400, urgency: "high" }
      );
      const status = Number(result?.statusCode || 201);
      if (status >= 200 && status < 300) sent++;
      else {
        failed++;
        if (errors.length < 5) errors.push(String(row.endpoint).slice(0, 80) + ": HTTP " + status);
      }
    } catch (e) {
      const status = Number(e?.statusCode || 0);
      if (status === 404 || status === 410) {
        await env.DB.prepare("DELETE FROM push_subscriptions WHERE id=?").bind(String(row.id)).run();
        removed++;
      } else {
        failed++;
        if (errors.length < 5) errors.push((e instanceof Error ? e.message : String(e)).slice(0, 220));
      }
    }
  }
  return { total: items.length, sent, failed, removed, errors };
}
__name(broadcastWebPush, "broadcastWebPush");
__name2(broadcastWebPush, "broadcastWebPush");
async function sendPushToUser(env, userId, title, message2, url = "/") {
  if (!env.VAPID_PUBLIC_KEY || !env.VAPID_PRIVATE_KEY || !env.VAPID_SUBJECT) return { sent: 0, reason: "push_disabled" };
  await ensurePushSubscriptions(env);
  const rows = await env.DB.prepare("SELECT id,endpoint,p256dh,auth FROM push_subscriptions WHERE user_id=?").bind(userId).all();
  const items = rows.results || [];
  const payload = JSON.stringify({ title: title.slice(0, 120), body: message2.slice(0, 300), icon: "/icons/thanaweya-palestine-192.jpg", badge: "/icons/thanaweya-palestine-192.jpg", url: url.startsWith("/") ? url : "/" });
  let sent = 0;
  for (const row of items) {
    try {
      const result = await sendNotification({ endpoint: String(row.endpoint), keys: { p256dh: String(row.p256dh), auth: String(row.auth) } }, payload, { vapidDetails: { subject: env.VAPID_SUBJECT, publicKey: env.VAPID_PUBLIC_KEY, privateKey: env.VAPID_PRIVATE_KEY }, TTL: 86400, urgency: "high" });
      const status = Number(result?.statusCode || 201);
      if (status >= 200 && status < 300) sent++;
    } catch (e) {
      const status = Number(e?.statusCode || 0);
      if (status === 404 || status === 410) await env.DB.prepare("DELETE FROM push_subscriptions WHERE id=?").bind(String(row.id)).run();
    }
  }
  return { sent };
}
__name(sendPushToUser, "sendPushToUser");
__name2(sendPushToUser, "sendPushToUser");
async function notifyExpiringSoon(env, userId, subscription) {
  if (subscription.status !== "active" || !subscription.expiresAt) return;
  if (subscription.daysLeft > 7 || subscription.daysLeft < 1) return;
  try {
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS subscription_notices (user_id TEXT PRIMARY KEY,expires_at INTEGER NOT NULL,sent_at INTEGER NOT NULL)").run();
    const row = await env.DB.prepare("SELECT expires_at FROM subscription_notices WHERE user_id=?").bind(userId).first();
    if (row && Number(row.expires_at) === Number(subscription.expiresAt)) return;
    const days = subscription.daysLeft;
    await sendPushToUser(env, userId, "\u062A\u0648\u062B\u064A\u0642\u0643 \u0647\u064A\u0646\u062A\u0647\u064A \u0642\u0631\u064A\u0628\u064B\u0627", "\u0641\u0627\u0636\u0644 " + days + " \u064A\u0648\u0645 \u0639\u0644\u0649 \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u062A\u0648\u062B\u064A\u0642. \u0628\u0639\u062F \u0643\u062F\u0647 \u062B\u0627\u0646\u0648\u064A\u0629 AI \u0648\u0634\u0627\u0631\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0647\u064A\u062A\u0648\u0642\u0641\u0648\u0627. \u062C\u062F\u0651\u062F \u0645\u0646 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A.", "/");
    await env.DB.prepare("INSERT INTO subscription_notices(user_id,expires_at,sent_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET expires_at=excluded.expires_at,sent_at=excluded.sent_at").bind(userId, Number(subscription.expiresAt), Date.now()).run();
  } catch {
  }
}
__name(notifyExpiringSoon, "notifyExpiringSoon");
__name2(notifyExpiringSoon, "notifyExpiringSoon");
async function ensureWhatsAppLog(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS whatsapp_messages (id TEXT PRIMARY KEY,user_id TEXT,phone TEXT NOT NULL,message TEXT NOT NULL,status TEXT NOT NULL,provider_id TEXT,error TEXT,created_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE SET NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_whatsapp_messages_created ON whatsapp_messages(created_at)").run();
}
__name(ensureWhatsAppLog, "ensureWhatsAppLog");
__name2(ensureWhatsAppLog, "ensureWhatsAppLog");
async function sendWhatsAppToUser(env, userId, phone, message2) {
  await ensureWhatsAppLog(env);
  try {
    const providerId = await waBotSend(env, phone, message2);
    await env.DB.prepare("INSERT INTO whatsapp_messages(id,user_id,phone,message,status,provider_id,error,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(randomHex(16), userId, phone, message2, "sent", providerId, null, Date.now()).run();
    return { ok: true, providerId };
  } catch (e) {
    const error = e instanceof Error ? e.message : String(e);
    await env.DB.prepare("INSERT INTO whatsapp_messages(id,user_id,phone,message,status,provider_id,error,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(randomHex(16), userId, phone, message2, "failed", null, error.slice(0, 500), Date.now()).run();
    await sendAdminAlert(env, "\u274C \u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628", "\u{1F4F1} " + phone + "\n\u26A0\uFE0F " + error.slice(0, 300), "whatsapp_failure", 5 * 60 * 1e3);
    return { ok: false, error };
  }
}
__name(sendWhatsAppToUser, "sendWhatsAppToUser");
__name2(sendWhatsAppToUser, "sendWhatsAppToUser");
async function broadcastWhatsApp(env, message2) {
  await ensureWhatsAppLog(env);
  const rows = await env.DB.prepare("SELECT u.id,p.phone FROM user_phones p JOIN users u ON u.id=p.user_id WHERE p.phone IS NOT NULL AND p.phone<>''").all();
  let sent = 0, failed = 0;
  const errors = [];
  for (const row of rows.results || []) {
    const result = await sendWhatsAppToUser(env, String(row.id), String(row.phone), message2);
    if (result.ok) sent++;
    else {
      failed++;
      if (errors.length < 5) errors.push(String(row.phone) + ": " + result.error);
    }
  }
  return { total: (rows.results || []).length, sent, failed, errors };
}
__name(broadcastWhatsApp, "broadcastWhatsApp");
__name2(broadcastWhatsApp, "broadcastWhatsApp");
async function broadcastEmail(env, subject, message2, only) {
  const url = String(env.GOOGLE_APPS_SCRIPT_URL || "").trim();
  const secret = String(env.GOOGLE_APPS_SCRIPT_SECRET || "").trim();
  if (!url || !secret) throw new Error("Gmail \u063A\u064A\u0631 \u0645\u0641\u0639\u0651\u0644 \u062D\u0627\u0644\u064A\u064B\u0627");
  const rows = only ? { results: only.map((email) => ({ email })) } : await env.DB.prepare("SELECT email FROM users WHERE email IS NOT NULL AND email<>'' ORDER BY created_at ASC").all();
  const emails = (rows.results || []).map((r2) => cleanEmail(r2.email)).filter(Boolean);
  if (!emails.length) return { total: 0, sent: 0, failed: 0, error: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0625\u064A\u0645\u064A\u0644\u0627\u062A \u0645\u0633\u062C\u0644\u0629" };
  const requestId = randomHex(20);
  const payload = JSON.stringify({ secret, type: "broadcast", subject: subject.slice(0, 180), message: message2.slice(0, 1e4), emails, requestId });
  const r = await fetch(url, {
    method: "POST",
    redirect: "manual",
    headers: { "content-type": "application/json", "accept": "application/json,text/plain,*/*" },
    body: payload
  });
  if (![200, 201, 202, 204, 301, 302, 303, 307, 308].includes(r.status)) {
    const raw2 = await r.text();
    throw new Error("Google Apps Script HTTP " + r.status + (raw2 ? ": " + raw2.slice(0, 240) : ""));
  }
  const raw = await r.text();
  let data = {};
  try {
    data = JSON.parse(raw);
  } catch {
  }
  if (data?.ok === false || data?.success === false) {
    throw new Error(String(data.error || data.message || "\u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u062D\u0645\u0644\u0629 Gmail").slice(0, 500));
  }
  if (data?.status === "done" || data?.ok === true || data?.success === true || data?.accepted === true) {
    return {
      total: Number(data.total ?? emails.length),
      sent: Number(data.sent ?? (data.total ?? emails.length)),
      failed: Number(data.failed ?? 0),
      error: data.error ? String(data.error) : ""
    };
  }
  if (/^(ok|success|sent|accepted)$/i.test(raw.trim())) {
    return { total: emails.length, sent: emails.length, failed: 0, error: "" };
  }
  const location = r.headers.get("location");
  if (!location) {
    return { total: emails.length, sent: 0, failed: 0, error: "Google Apps Script \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628 \u0644\u0643\u0646 \u0644\u0645 \u064A\u064F\u0631\u062C\u0639 \u0631\u0627\u0628\u0637 \u0627\u0644\u062A\u0646\u0641\u064A\u0630." };
  }
  let resultText = "";
  try {
    const rr = await fetch(location, { method: "GET", redirect: "follow", headers: { "accept": "application/json,text/plain,*/*" } });
    resultText = await rr.text();
    let rd = null;
    try {
      rd = JSON.parse(resultText);
    } catch {
    }
    if (rd && typeof rd === "object") {
      if (rd.ok === false || rd.success === false) return { total: emails.length, sent: 0, failed: emails.length, error: String(rd.error || rd.message || "\u0641\u0634\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644").slice(0, 300) };
      if (rd.ok === true || rd.success === true || rd.status === "done" || rd.sent !== void 0) {
        const failedN = Number(rd.failed ?? 0);
        return { total: Number(rd.total ?? emails.length), sent: Number(rd.sent ?? emails.length - failedN), failed: failedN, error: rd.error ? String(rd.error) : "" };
      }
    }
  } catch {
  }
  console.log("apps-script redirect result", resultText.slice(0, 200));
  const statusUrl = new URL(location);
  statusUrl.searchParams.set("action", "status");
  statusUrl.searchParams.set("requestId", requestId);
  let last = { status: "pending" };
  for (let i = 0; i < 16; i++) {
    await new Promise((resolve) => setTimeout(resolve, 750));
    try {
      const sr = await fetch(statusUrl.toString(), {
        method: "GET",
        redirect: "follow",
        headers: { "accept": "application/json,text/plain,*/*" }
      });
      const text = await sr.text();
      try {
        last = JSON.parse(text);
      } catch {
        last = { status: "pending" };
      }
      if (last?.status === "done") {
        return {
          total: Number(last.total ?? emails.length),
          sent: Number(last.sent ?? 0),
          failed: Number(last.failed ?? 0),
          error: last.error ? String(last.error) : ""
        };
      }
    } catch {
    }
  }
  return {
    total: emails.length,
    sent: 0,
    failed: 0,
    error: "Google Apps Script \u0642\u0628\u0644 \u0627\u0644\u0637\u0644\u0628 \u0644\u0643\u0646 \u0644\u0645 \u064A\u064F\u0631\u062C\u0639 \u062D\u0627\u0644\u0629 \u0627\u0644\u062A\u0646\u0641\u064A\u0630." + (resultText ? " [" + resultText.replace(/\s+/g, " ").slice(0, 120) + "]" : "")
  };
}
__name(broadcastEmail, "broadcastEmail");
__name2(broadcastEmail, "broadcastEmail");
var SITE_ORIGIN = "https://thanaweya.sheenomatp.workers.dev";
var emailTablesReady = false;
async function ensureEmailTables(env) {
  if (emailTablesReady) return;
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS email_campaigns (id TEXT PRIMARY KEY,subject TEXT NOT NULL,body TEXT NOT NULL,audience TEXT NOT NULL,content_hash TEXT NOT NULL,status TEXT NOT NULL,total INTEGER NOT NULL DEFAULT 0,note TEXT,created_by TEXT,created_at INTEGER NOT NULL,started_at INTEGER,finished_at INTEGER)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS email_campaign_recipients (campaign_id TEXT NOT NULL,email TEXT NOT NULL,name TEXT,status TEXT NOT NULL DEFAULT 'pending',error TEXT,claimed_at INTEGER,sent_at INTEGER,PRIMARY KEY(campaign_id,email))"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_email_rcpt_status ON email_campaign_recipients(campaign_id,status)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS email_unsubscribes (email TEXT PRIMARY KEY,created_at INTEGER NOT NULL,source TEXT)")
  ]);
  emailTablesReady = true;
}
__name(ensureEmailTables, "ensureEmailTables");
__name2(ensureEmailTables, "ensureEmailTables");
async function unsubToken(env, email) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode("unsub:" + String(env.TELEGRAM_BOT_TOKEN || "")), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig2 = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(email.toLowerCase())));
  return Array.from(sig2).slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(unsubToken, "unsubToken");
__name2(unsubToken, "unsubToken");
async function unsubFooter(env, email) {
  return "\n\n\u2014\u2014\u2014\n\u0644\u0648 \u0645\u0634 \u0639\u0627\u064A\u0632 \u062A\u0633\u062A\u0644\u0645 \u0631\u0633\u0627\u0626\u0644 \u0645\u0646 \u062B\u0627\u0646\u0648\u064A\u0629 \u062A\u0627\u0646\u064A\u060C \u0627\u0636\u063A\u0637 \u0647\u0646\u0627:\n" + SITE_ORIGIN + "/api/email/unsubscribe?e=" + encodeURIComponent(email) + "&t=" + await unsubToken(env, email);
}
__name(unsubFooter, "unsubFooter");
__name2(unsubFooter, "unsubFooter");
function parseEmailList(raw) {
  const text = Array.isArray(raw) ? raw.join("\n") : String(raw || "");
  return text.split(/[\s,;،]+/).map((x) => x.trim().toLowerCase()).filter(Boolean);
}
__name(parseEmailList, "parseEmailList");
__name2(parseEmailList, "parseEmailList");
async function resolveEmailAudience(env, audience, custom) {
  await ensureEmailTables(env);
  let rows = [];
  if (audience === "custom") rows = custom.map((e) => ({ email: e, name: "" }));
  else if (audience === "active") {
    const r = await env.DB.prepare("SELECT u.email,u.name FROM users u WHERE u.role<>'owner' AND EXISTS(SELECT 1 FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND s.expires_at>?) ORDER BY u.created_at").bind(Date.now()).all();
    rows = (r.results || []).map((x) => ({ email: String(x.email || ""), name: String(x.name || "") }));
  } else {
    const r = await env.DB.prepare("SELECT email,name FROM users WHERE role<>'owner' ORDER BY created_at").all();
    rows = (r.results || []).map((x) => ({ email: String(x.email || ""), name: String(x.name || "") }));
  }
  const unsub = new Set(((await env.DB.prepare("SELECT email FROM email_unsubscribes").all()).results || []).map((x) => String(x.email).toLowerCase()));
  const seen = /* @__PURE__ */ new Set(), out = [];
  let duplicates = 0, invalid2 = 0, unsubscribed = 0, testAccounts = 0;
  for (const row of rows) {
    const email = String(row.email || "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 200) {
      invalid2++;
      continue;
    }
    if (/@(example\.(com|org|net)|test\.invalid|thanaweya\.dev)$/.test(email)) {
      testAccounts++;
      continue;
    }
    if (seen.has(email)) {
      duplicates++;
      continue;
    }
    seen.add(email);
    if (unsub.has(email)) {
      unsubscribed++;
      continue;
    }
    out.push({ email, name: row.name });
  }
  return { recipients: out, duplicates, invalid: invalid2, unsubscribed, testAccounts };
}
__name(resolveEmailAudience, "resolveEmailAudience");
__name2(resolveEmailAudience, "resolveEmailAudience");
async function emailPreview(env, audience, custom, subject, message2) {
  const a = await resolveEmailAudience(env, audience, custom);
  const hash = await sha256(subject.trim() + "\n" + message2.trim());
  const got = new Set(((await env.DB.prepare("SELECT r.email FROM email_campaign_recipients r JOIN email_campaigns c ON c.id=r.campaign_id WHERE c.content_hash=? AND r.status='sent'").bind(hash).all()).results || []).map((x) => String(x.email)));
  const fresh = a.recipients.filter((r) => !got.has(r.email));
  const limit = Number(await getAdminSetting(env, "email_daily_limit", "90")) || 90;
  return { ...a, hash, alreadySent: a.recipients.length - fresh.length, toSend: fresh, count: fresh.length, dailyLimit: limit, days: Math.max(1, Math.ceil(fresh.length / limit)), sample: fresh.slice(0, 5).map((r) => r.email) };
}
__name(emailPreview, "emailPreview");
__name2(emailPreview, "emailPreview");
async function createEmailCampaign(env, audience, custom, subject, message2, createdBy) {
  subject = subject.trim().slice(0, 180);
  message2 = message2.trim().slice(0, 8e3);
  if (!subject || !message2) throw new Error("\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0646\u0635 \u0645\u0637\u0644\u0648\u0628\u064A\u0646.");
  const running = await env.DB.prepare("SELECT id FROM email_campaigns WHERE status='sending' LIMIT 1").first();
  if (running) throw new Error("\u0641\u064A\u0647 \u062D\u0645\u0644\u0629 \u0634\u063A\u0627\u0644\u0629 \u062F\u0644\u0648\u0642\u062A\u064A. \u0627\u0633\u062A\u0646\u0649 \u062A\u062E\u0644\u0635 \u0623\u0648 \u0623\u0648\u0642\u0641\u0647\u0627 \u0627\u0644\u0623\u0648\u0644.");
  const p = await emailPreview(env, audience, custom, subject, message2);
  if (!p.count) throw new Error("\u0645\u0641\u064A\u0634 \u0645\u0633\u062A\u0644\u0645\u064A\u0646 \u062C\u062F\u062F (\u0627\u0644\u0643\u0644 \u0627\u062A\u0628\u0639\u062A\u0644\u0647 \u0646\u0641\u0633 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647 \u0623\u0648 \u0645\u0644\u063A\u064A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643).");
  const id = "ec_" + randomHex(8), now = Date.now();
  const stmts = [env.DB.prepare("INSERT INTO email_campaigns(id,subject,body,audience,content_hash,status,total,created_by,created_at,started_at) VALUES(?,?,?,?,?,'sending',?,?,?,?)").bind(id, subject, message2, audience, p.hash, p.count, createdBy, now, now)];
  for (const r of p.toSend) stmts.push(env.DB.prepare("INSERT OR IGNORE INTO email_campaign_recipients(campaign_id,email,name) VALUES(?,?,?)").bind(id, r.email, r.name));
  for (let i = 0; i < stmts.length; i += 80) await env.DB.batch(stmts.slice(i, i + 80));
  return { id, total: p.count, alreadySent: p.alreadySent, days: p.days };
}
__name(createEmailCampaign, "createEmailCampaign");
__name2(createEmailCampaign, "createEmailCampaign");
async function emailCampaignStats(env, id) {
  const c = await env.DB.prepare("SELECT * FROM email_campaigns WHERE id=?").bind(id).first();
  if (!c) return null;
  const rows = await env.DB.prepare("SELECT status,COUNT(*) n FROM email_campaign_recipients WHERE campaign_id=? GROUP BY status").bind(id).all();
  const counts = { pending: 0, sending: 0, sent: 0, failed: 0, skipped: 0 };
  for (const r of rows.results || []) counts[String(r.status)] = Number(r.n);
  return { ...c, counts };
}
__name(emailCampaignStats, "emailCampaignStats");
__name2(emailCampaignStats, "emailCampaignStats");
function emailStatsText(c) {
  const k = c.counts, st = { sending: "\u23F3 \u0634\u063A\u0627\u0644\u0629", done: "\u2705 \u062E\u0644\u0635\u062A", stopped: "\u23F9\uFE0F \u0645\u0648\u0642\u0648\u0641\u0629" };
  return ["\u{1F4E7} " + c.subject, "\u0627\u0644\u062D\u0627\u0644\u0629: " + (st[c.status] || c.status), "\u{1F465} \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: " + c.total, "\u2705 \u0627\u062A\u0628\u0639\u062A: " + k.sent, "\u274C \u0641\u0634\u0644: " + k.failed, "\u23ED\uFE0F \u0627\u062A\u062E\u0637\u0651\u0649 (\u0625\u0644\u063A\u0627\u0621 \u0627\u0634\u062A\u0631\u0627\u0643): " + k.skipped, "\u{1F553} \u0645\u062A\u0628\u0642\u064A: " + (k.pending + k.sending), c.note ? "\u2139\uFE0F " + c.note : ""].filter(Boolean).join("\n");
}
__name(emailStatsText, "emailStatsText");
__name2(emailStatsText, "emailStatsText");
async function processEmailCampaigns(env, max = 6) {
  await ensureEmailTables(env);
  const camp = await env.DB.prepare("SELECT * FROM email_campaigns WHERE status='sending' ORDER BY created_at LIMIT 1").first();
  if (!camp) return { ok: true, idle: true };
  const id = String(camp.id);
  await env.DB.prepare("UPDATE email_campaign_recipients SET status='failed',error='\u063A\u064A\u0631 \u0645\u0624\u0643\u062F: \u0627\u0646\u0642\u0637\u0639 \u0627\u0644\u0627\u062A\u0635\u0627\u0644 \u0623\u062B\u0646\u0627\u0621 \u0627\u0644\u0625\u0631\u0633\u0627\u0644' WHERE campaign_id=? AND status='sending' AND claimed_at<?").bind(id, Date.now() - 6e5).run();
  const limit = Number(await getAdminSetting(env, "email_daily_limit", "90")) || 90;
  let paused = false;
  for (let i = 0; i < max; i++) {
    const cur = await env.DB.prepare("SELECT status FROM email_campaigns WHERE id=?").bind(id).first();
    if (!cur || cur.status !== "sending") return { ok: true, stopped: true };
    const today = await env.DB.prepare("SELECT COUNT(*) n FROM email_campaign_recipients WHERE status='sent' AND sent_at>?").bind(Date.now() - 864e5).first();
    if (Number(today?.n || 0) >= limit) {
      paused = true;
      await env.DB.prepare("UPDATE email_campaigns SET note=? WHERE id=?").bind("\u0648\u0642\u0641\u062A \u0645\u0624\u0642\u062A\u064B\u0627 \u0639\u0646\u062F \u0627\u0644\u062D\u062F \u0627\u0644\u064A\u0648\u0645\u064A (" + limit + " \u0625\u064A\u0645\u064A\u0644) \u0648\u0647\u062A\u0643\u0645\u0644 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0644\u0645\u0627 \u0627\u0644\u062D\u062F \u064A\u062A\u062C\u062F\u062F.", id).run();
      break;
    }
    const next = await env.DB.prepare("SELECT email FROM email_campaign_recipients WHERE campaign_id=? AND status='pending' ORDER BY rowid LIMIT 1").bind(id).first();
    if (!next) break;
    const email = String(next.email);
    const claim = await env.DB.prepare("UPDATE email_campaign_recipients SET status='sending',claimed_at=? WHERE campaign_id=? AND email=? AND status='pending'").bind(Date.now(), id, email).run();
    if (!(claim.meta?.changes > 0)) continue;
    const un = await env.DB.prepare("SELECT 1 x FROM email_unsubscribes WHERE email=?").bind(email).first();
    if (un) {
      await env.DB.prepare("UPDATE email_campaign_recipients SET status='skipped',error='\u0645\u0644\u063A\u064A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643' WHERE campaign_id=? AND email=?").bind(id, email).run();
      continue;
    }
    let ok = false, err = "";
    try {
      const res = await broadcastEmail(env, String(camp.subject), String(camp.body) + await unsubFooter(env, email), [email]);
      if (res.sent >= 1 && !res.error) ok = true;
      else err = String(res.error || "\u0627\u0644\u0640script \u0631\u062C\u0639 \u0631\u062F \u0645\u0646 \u063A\u064A\u0631 \u062A\u0623\u0643\u064A\u062F \u0625\u0631\u0633\u0627\u0644").slice(0, 300);
    } catch (e) {
      err = (e instanceof Error ? e.message : String(e)).slice(0, 300);
    }
    await env.DB.prepare("UPDATE email_campaign_recipients SET status=?,error=?,sent_at=? WHERE campaign_id=? AND email=?").bind(ok ? "sent" : "failed", ok ? null : err, ok ? Date.now() : null, id, email).run();
    await new Promise((r) => setTimeout(r, 1500));
  }
  if (!paused) {
    const left = await env.DB.prepare("SELECT COUNT(*) n FROM email_campaign_recipients WHERE campaign_id=? AND status IN ('pending','sending')").bind(id).first();
    if (!Number(left?.n || 0)) {
      const r = await env.DB.prepare("UPDATE email_campaigns SET status='done',finished_at=?,note=NULL WHERE id=? AND status='sending'").bind(Date.now(), id).run();
      if (r.meta?.changes > 0) {
        const s = await emailStatsText(await emailCampaignStats(env, id));
        try {
          await telegramCall(env, "sendMessage", { chat_id: String(env.TELEGRAM_CHAT_ID), text: "\u{1F4E7} \u062D\u0645\u0644\u0629 \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062E\u0644\u0635\u062A\n\n" + s });
        } catch {
        }
      }
    }
  }
  return { ok: true };
}
__name(processEmailCampaigns, "processEmailCampaigns");
__name2(processEmailCampaigns, "processEmailCampaigns");
async function ensureTelegramDashboard(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS telegram_admin_state (chat_id TEXT PRIMARY KEY, mode TEXT NOT NULL, payload_json TEXT, updated_at INTEGER NOT NULL)").run();
  try {
    await env.DB.prepare("ALTER TABLE telegram_admin_state ADD COLUMN payload_json TEXT").run();
  } catch {
  }
}
__name(ensureTelegramDashboard, "ensureTelegramDashboard");
__name2(ensureTelegramDashboard, "ensureTelegramDashboard");
function adminFormatDate(v) {
  return new Date(Number(v || 0)).toLocaleString("ar-EG", { dateStyle: "short", timeStyle: "short" });
}
__name(adminFormatDate, "adminFormatDate");
__name2(adminFormatDate, "adminFormatDate");
function adminUserKeyboard(id) {
  return { inline_keyboard: [
    [{ text: "\u{1F464} \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644", callback_data: "user_view:" + id }],
    [{ text: "\u{1F6AA} \u062A\u0633\u062C\u064A\u0644 \u062E\u0631\u0648\u062C \u0627\u0644\u0643\u0644", callback_data: "user_logout:" + id }, { text: "\u{1F5D1}\uFE0F \u062D\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628", callback_data: "user_delete:" + id }],
    [{ text: "\u2B05\uFE0F \u0631\u062C\u0648\u0639", callback_data: "dash_users" }]
  ] };
}
__name(adminUserKeyboard, "adminUserKeyboard");
__name2(adminUserKeyboard, "adminUserKeyboard");
async function sendTelegramUserDetails(env, chatId, userId) {
  const u = await env.DB.prepare("SELECT u.id,u.name,u.email,u.email_verified_at,u.created_at,u.updated_at,p.phone FROM users u LEFT JOIN user_phones p ON p.user_id=u.id WHERE u.id=?").bind(userId).first();
  if (!u) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F.", reply_markup: dashBack() });
    return;
  }
  const sessions = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE user_id=? AND expires_at>?").bind(userId, Date.now()).first();
  const allSessions = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE user_id=?").bind(userId).first();
  const data = await env.DB.prepare("SELECT data_json,updated_at,LENGTH(data_json) AS size FROM user_data WHERE user_id=?").bind(userId).first();
  let appData = {};
  if (data?.data_json) {
    try {
      appData = JSON.parse(data.data_json) || {};
    } catch {
    }
  }
  const subjects = Array.isArray(appData?.subjects) ? appData.subjects : [];
  const lessons = Array.isArray(appData?.lessons) ? appData.lessons : [];
  const units = Array.isArray(appData?.units) ? appData.units : [];
  const studySessions = Array.isArray(appData?.sessions) ? appData.sessions : [];
  const completedLessons = lessons.filter((x) => x?.completed || x?.done).length;
  const focusSeconds = studySessions.reduce((sum, x) => sum + Number(x?.seconds || x?.durationSec || 0), 0);
  const settings = appData?.settings || {};
  const text = [
    "\u{1F464} \u0645\u0644\u0641 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",
    "",
    "\u{1F194} ID: " + String(u.id),
    "\u{1F464} \u0627\u0644\u0627\u0633\u0645: " + String(u.name || "\u2014"),
    "\u2709\uFE0F \u0627\u0644\u0625\u064A\u0645\u064A\u0644: " + String(u.email || "\u2014"),
    "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628: " + String(u.phone || "\u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637"),
    "\u{1F510} \u0627\u0644\u062A\u062D\u0642\u0642: " + (u.email_verified_at ? "\u2705 \u0645\u0624\u0643\u062F" : "\u23F3 \u063A\u064A\u0631 \u0645\u0624\u0643\u062F"),
    "\u{1F5D3}\uFE0F \u0627\u0644\u062A\u0633\u062C\u064A\u0644: " + adminFormatDate(u.created_at),
    "\u{1F4DD} \u0622\u062E\u0631 \u062A\u0639\u062F\u064A\u0644 \u0644\u0644\u062D\u0633\u0627\u0628: " + adminFormatDate(u.updated_at),
    "\u{1F7E2} \u0627\u0644\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0641\u0639\u0627\u0644\u0629: " + Number(sessions?.n || 0),
    "\u{1F4CA} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629: " + Number(allSessions?.n || 0),
    "",
    "\u{1F4DA} \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062F\u0631\u0627\u0633\u0629",
    "\u{1F4D6} \u0627\u0644\u0645\u0648\u0627\u062F: " + subjects.length,
    "\u{1F4E6} \u0627\u0644\u0648\u062D\u062F\u0627\u062A: " + units.length,
    "\u{1F4DD} \u0627\u0644\u062F\u0631\u0648\u0633: " + lessons.length,
    "\u2705 \u0627\u0644\u062F\u0631\u0648\u0633 \u0627\u0644\u0645\u0643\u062A\u0645\u0644\u0629: " + completedLessons,
    "\u23F1\uFE0F \u0648\u0642\u062A \u0627\u0644\u062C\u0644\u0633\u0627\u062A: " + Math.round(focusSeconds / 60).toLocaleString("ar-EG") + " \u062F\u0642\u064A\u0642\u0629",
    "\u{1F3AF} \u0648\u0636\u0639 \u0627\u0644\u062A\u0631\u0643\u064A\u0632: " + (appData?.focusSubjectId ? String(appData.focusSubjectId) : "\u0628\u062F\u0648\u0646 \u0645\u0627\u062F\u0629 \u0645\u062D\u062F\u062F\u0629"),
    "",
    "\u2699\uFE0F \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
    "\u{1F310} \u0627\u0644\u0644\u063A\u0629: " + String(settings?.language || "\u063A\u064A\u0631 \u0645\u062D\u062F\u062F\u0629"),
    "\u{1F550} \u0645\u062F\u0629 \u0627\u0644\u062C\u0644\u0633\u0629: " + String(settings?.focus || settings?.study || "\u063A\u064A\u0631 \u0645\u062D\u062F\u062F\u0629"),
    "\u2601\uFE0F \u062D\u062C\u0645 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628: " + (data ? Number(data.size || 0).toLocaleString("ar-EG") + " \u0628\u0627\u064A\u062A" : "\u0644\u0627 \u062A\u0648\u062C\u062F"),
    "\u{1F550} \u0622\u062E\u0631 \u062D\u0641\u0638 \u0644\u0644\u0628\u064A\u0627\u0646\u0627\u062A: " + (data?.updated_at ? adminFormatDate(data.updated_at) : "\u2014"),
    "",
    "\u{1F512} \u0645\u0644\u0627\u062D\u0638\u0629: \u0643\u0644\u0645\u0627\u062A \u0627\u0644\u0633\u0631 \u0648password hashes \u0644\u0627 \u064A\u062A\u0645 \u0639\u0631\u0636\u0647\u0627."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: adminUserKeyboard(String(u.id)) });
}
__name(sendTelegramUserDetails, "sendTelegramUserDetails");
__name2(sendTelegramUserDetails, "sendTelegramUserDetails");
async function sendTelegramUserActionConfirm(env, chatId, userId, action) {
  const u = await env.DB.prepare("SELECT name,email FROM users WHERE id=?").bind(userId).first();
  if (!u) {
    await sendTelegramDashboard(env, chatId);
    return;
  }
  await telegramCall(env, "sendMessage", {
    chat_id: chatId,
    text: (action === "delete" ? "\u26A0\uFE0F \u062D\u0630\u0641 \u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\n\n" : "") + "\u{1F464} " + String(u.name || "\u2014") + "\n\u2709\uFE0F " + String(u.email || "\u2014") + "\n\n\u0647\u0630\u0627 \u0627\u0644\u0625\u062C\u0631\u0627\u0621 \u0644\u0627 \u064A\u0645\u0643\u0646 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0639\u0646\u0647. \u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F\u061F",
    reply_markup: { inline_keyboard: [
      [{ text: "\u{1F5D1}\uFE0F \u0646\u0639\u0645\u060C \u0627\u062D\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628", callback_data: "user_delete_confirm:" + userId }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "user_view:" + userId }]
    ] }
  });
}
__name(sendTelegramUserActionConfirm, "sendTelegramUserActionConfirm");
__name2(sendTelegramUserActionConfirm, "sendTelegramUserActionConfirm");
async function logoutUserSessions(env, chatId, userId) {
  const r = await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(userId).run();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F6AA} \u062A\u0645 \u0625\u0646\u0647\u0627\u0621 \u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0643\u0627\u0645\u0644.\n\n\u{1F9F9} \u0627\u0644\u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0645\u062D\u0630\u0648\u0641\u0629: " + Number(r.meta?.changes || 0), reply_markup: { inline_keyboard: [[{ text: "\u{1F464} \u0641\u062A\u062D \u0627\u0644\u0645\u0644\u0641", callback_data: "user_view:" + userId }], [{ text: "\u{1F39B}\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]] } });
}
__name(logoutUserSessions, "logoutUserSessions");
__name2(logoutUserSessions, "logoutUserSessions");
async function deleteUser(env, chatId, userId) {
  const u = await env.DB.prepare("SELECT name,email FROM users WHERE id=?").bind(userId).first();
  if (!u) {
    await sendTelegramDashboard(env, chatId);
    return;
  }
  await env.DB.batch([
    env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(userId),
    env.DB.prepare("DELETE FROM auth_codes WHERE email=?").bind(String(u.email || "")),
    env.DB.prepare("DELETE FROM user_phones WHERE user_id=?").bind(userId),
    env.DB.prepare("DELETE FROM user_data WHERE user_id=?").bind(userId),
    env.DB.prepare("DELETE FROM users WHERE id=?").bind(userId)
  ]);
  await adminLog(env, chatId, "DELETE_USER", userId, String(u.email || ""));
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F5D1}\uFE0F \u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628 \u0646\u0647\u0627\u0626\u064A\u064B\u0627.\n\n\u{1F464} " + String(u.name || "\u2014") + "\n\u2709\uFE0F " + String(u.email || "\u2014"), reply_markup: { inline_keyboard: [[{ text: "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646", callback_data: "dash_users" }], [{ text: "\u{1F39B}\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]] } });
}
__name(deleteUser, "deleteUser");
__name2(deleteUser, "deleteUser");
async function sendTelegramTrafficDetailed(env, chatId) {
  await ensurePageViews(env);
  const today = egyptDay2();
  const rows = await env.DB.prepare("SELECT day,COUNT(*) AS n FROM site_page_views WHERE day>=date(?, '-29 day') GROUP BY day ORDER BY day DESC").bind(today).all();
  const items = rows.results || [];
  const total = items.reduce((a, x) => a + Number(x.n || 0), 0);
  const todayRow = items.find((x) => String(x.day) === today);
  const peak = items.reduce((a, x) => Number(x.n || 0) > Number(a?.n || 0) ? x : a, null);
  const text = [
    "\u{1F4C8} \u062A\u062D\u0644\u064A\u0644\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u2014 30 \u064A\u0648\u0645\u064B\u0627",
    "",
    "\u{1F440} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0641\u062A\u0631\u0629: " + total.toLocaleString("ar-EG"),
    "\u{1F4C5} \u0627\u0644\u064A\u0648\u0645: " + Number(todayRow?.n || 0).toLocaleString("ar-EG"),
    "\u{1F525} \u0623\u0639\u0644\u0649 \u064A\u0648\u0645: " + (peak ? String(peak.day) + " \u2014 " + Number(peak.n || 0).toLocaleString("ar-EG") + " \u0632\u064A\u0627\u0631\u0629" : "\u2014"),
    "",
    "\u0622\u062E\u0631 \u0627\u0644\u0623\u064A\u0627\u0645:",
    ...items.slice(0, 14).map((x) => "\u2022 " + String(x.day) + " \u2014 " + Number(x.n || 0).toLocaleString("ar-EG"))
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramTrafficDetailed, "sendTelegramTrafficDetailed");
__name2(sendTelegramTrafficDetailed, "sendTelegramTrafficDetailed");
async function cleanupAdminData(env, chatId) {
  const now = Date.now();
  const a = await env.DB.prepare("DELETE FROM sessions WHERE expires_at<=?").bind(now).run();
  const b = await env.DB.prepare("DELETE FROM auth_codes WHERE expires_at<=?").bind(now).run();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F9F9} \u062A\u0645 \u0627\u0644\u062A\u0646\u0638\u064A\u0641 \u0628\u0646\u062C\u0627\u062D\n\n\u{1F6AA} \u062C\u0644\u0633\u0627\u062A \u0645\u062D\u0630\u0648\u0641\u0629: " + Number(a.meta?.changes || 0) + "\n\u{1F510} \u0623\u0643\u0648\u0627\u062F OTP \u0645\u062D\u0630\u0648\u0641\u0629: " + Number(b.meta?.changes || 0), reply_markup: { inline_keyboard: [[{ text: "\u{1F9F0} \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", callback_data: "dash_tools" }], [{ text: "\u{1F39B}\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]] } });
}
__name(cleanupAdminData, "cleanupAdminData");
__name2(cleanupAdminData, "cleanupAdminData");
async function ensureBridgeTools(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS student_reports (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,category TEXT NOT NULL,message TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'new',admin_reply TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_student_reports_status_created ON student_reports(status,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_messages (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,sender TEXT NOT NULL,message TEXT NOT NULL,read_at INTEGER,created_at INTEGER NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_admin_messages_user_created ON admin_messages(user_id,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS bridge_notification_reads (user_id TEXT PRIMARY KEY,last_seen_at INTEGER NOT NULL DEFAULT 0,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_polls (id TEXT PRIMARY KEY,question TEXT NOT NULL,options_json TEXT NOT NULL,active INTEGER NOT NULL DEFAULT 1,expires_at INTEGER,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_poll_votes (poll_id TEXT NOT NULL,user_id TEXT NOT NULL,option_index INTEGER NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(poll_id,user_id),FOREIGN KEY(poll_id) REFERENCES site_polls(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
}
__name(ensureBridgeTools, "ensureBridgeTools");
__name2(ensureBridgeTools, "ensureBridgeTools");
async function notifyOwnerTelegram(env, text, keyboard = null) {
  try {
    await telegramCall(env, "sendMessage", { chat_id: env.TELEGRAM_CHAT_ID, text, ...keyboard ? { reply_markup: keyboard } : {} });
  } catch (e) {
    console.error("Owner Telegram notification failed", e);
  }
}
__name(notifyOwnerTelegram, "notifyOwnerTelegram");
__name2(notifyOwnerTelegram, "notifyOwnerTelegram");
async function sendTelegramBridgeReports(env, chatId) {
  await ensureBridgeTools(env);
  const rows = await env.DB.prepare("SELECT r.id,r.category,r.message,r.status,r.created_at,u.name,u.email FROM student_reports r JOIN users u ON u.id=r.user_id WHERE r.status IN ('new','in_progress') ORDER BY r.created_at DESC LIMIT 10").all();
  const items = rows.results || [];
  if (!items.length) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F3AB} \u0645\u0641\u064A\u0634 \u0628\u0644\u0627\u063A\u0627\u062A \u062F\u0639\u0645 \u0645\u0641\u062A\u0648\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627.", reply_markup: dashBack() });
  }
  for (const x of items) {
    const txt = "\u{1F3AB} \u0628\u0644\u0627\u063A \u062F\u0639\u0645 #" + String(x.id).slice(0, 8) + "\n\u{1F464} " + String(x.name || "\u0637\u0627\u0644\u0628") + " \u2014 " + String(x.email || "") + "\n\u{1F4C2} " + String(x.category) + "\n\u{1F4CC} \u0627\u0644\u062D\u0627\u0644\u0629: " + String(x.status === "new" ? "\u062C\u062F\u064A\u062F" : "\u0642\u064A\u062F \u0627\u0644\u062D\u0644") + "\n\n" + String(x.message || "").slice(0, 1500);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: txt, reply_markup: { inline_keyboard: [
      [{ text: "\u270D\uFE0F \u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0644\u0628", callback_data: "bridge_report_reply:" + x.id }],
      [{ text: "\u{1F6E0}\uFE0F \u0642\u064A\u062F \u0627\u0644\u062D\u0644", callback_data: "bridge_report_status:in_progress:" + x.id }, { text: "\u2705 \u062A\u0645 \u0627\u0644\u062D\u0644", callback_data: "bridge_report_status:resolved:" + x.id }]
    ] } });
  }
  try {
    const safety = await env.DB.prepare("SELECT r.id,r.reason,r.reporter_note,r.status,r.evidence_json,r.created_at,reporter.name AS reporter_name,target.name AS target_name FROM community_reports r JOIN users reporter ON reporter.id=r.reporter_id JOIN community_posts p ON p.id=r.post_id JOIN users target ON target.id=p.user_id WHERE r.status IN ('open','in_review') ORDER BY r.created_at DESC LIMIT 10").all();
    for (const x of safety.results || []) {
      let ev = {};
      try {
        ev = JSON.parse(String(x.evidence_json || "{}"));
      } catch {
      }
      const post = ev?.post || {};
      const commentEvidence = (Array.isArray(ev?.comments) ? ev.comments : []).slice(-5).map((v) => "\u2022 " + String(v.author || "\u0637\u0627\u0644\u0628") + ": " + String(v.content || "").slice(0, 180));
      const text = ["\u{1F6A8} \u0628\u0644\u0627\u063A \u0645\u062C\u062A\u0645\u0639 #" + String(x.id).slice(0, 8), "\u{1F464} \u0627\u0644\u0645\u0628\u0644\u0651\u063A: " + String(x.reporter_name || "\u0637\u0627\u0644\u0628"), "\u{1F464} \u0635\u0627\u062D\u0628 \u0627\u0644\u0645\u062D\u062A\u0648\u0649: " + String(x.target_name || "\u0637\u0627\u0644\u0628"), "\u{1F4C2} \u0627\u0644\u0633\u0628\u0628: " + String(x.reason), "\u{1F4CC} \u0627\u0644\u062D\u0627\u0644\u0629: " + String(x.status), "\u{1F4DD} \u062A\u0648\u0636\u064A\u062D: " + String(x.reporter_note || "\u2014"), "", "\u{1F4CE} \u0627\u0644\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u062D\u0641\u0648\u0638: " + String(post.title || "\u0628\u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646"), String(post.content || "").slice(0, 650), "\u{1F4AC} \u0645\u0642\u062A\u0637\u0641\u0627\u062A \u0627\u0644\u0631\u062F\u0648\u062F:", ...commentEvidence.length ? commentEvidence : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0631\u062F\u0648\u062F \u0648\u0642\u062A \u0627\u0644\u0628\u0644\u0627\u063A."]].join("\n");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [[{ text: "\u{1F50E} \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", callback_data: "crs:in_review:" + x.id }, { text: "\u2705 \u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644", callback_data: "crs:resolved:" + x.id }], [{ text: "\u{1F6AB} \u0631\u0641\u0636 \u0627\u0644\u0628\u0644\u0627\u063A", callback_data: "crs:rejected:" + x.id }]] } });
    }
  } catch (e) {
    console.error("Community safety reports listing failed", e);
  }
}
__name(sendTelegramBridgeReports, "sendTelegramBridgeReports");
__name2(sendTelegramBridgeReports, "sendTelegramBridgeReports");
async function sendTelegramBridgeMessages(env, chatId) {
  await ensureBridgeTools(env);
  const rows = await env.DB.prepare("SELECT m.user_id,m.message,m.created_at,u.name,u.email FROM admin_messages m JOIN users u ON u.id=m.user_id WHERE m.sender='user' AND m.read_at IS NULL ORDER BY m.created_at DESC LIMIT 10").all();
  const items = rows.results || [];
  if (!items.length) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4AC} \u0645\u0641\u064A\u0634 \u0631\u0633\u0627\u0626\u0644 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0627\u0644\u0637\u0644\u0627\u0628.", reply_markup: dashBack() });
    return;
  }
  for (const x of items) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4AC} \u0631\u0633\u0627\u0644\u0629 \u0645\u0646 " + String(x.name || "\u0637\u0627\u0644\u0628") + " (" + String(x.email || "") + ")\n\n" + String(x.message || "").slice(0, 1800), reply_markup: { inline_keyboard: [[{ text: "\u21A9\uFE0F \u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0644\u0628", callback_data: "bridge_message_reply:" + x.user_id }]] } });
    await env.DB.prepare("UPDATE admin_messages SET read_at=? WHERE user_id=? AND sender='user' AND read_at IS NULL").bind(Date.now(), x.user_id).run();
  }
}
__name(sendTelegramBridgeMessages, "sendTelegramBridgeMessages");
__name2(sendTelegramBridgeMessages, "sendTelegramBridgeMessages");
async function sendTelegramBridgeAnalysis(env, chatId) {
  await ensureBridgeTools(env);
  await ensureAdminTools(env);
  const since = Date.now() - 24 * 60 * 60 * 1e3;
  const reports = await env.DB.prepare("SELECT status,COUNT(*) n FROM student_reports WHERE created_at>=? GROUP BY status").bind(since).all();
  const activity = await env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity WHERE created_at>=? ORDER BY created_at DESC LIMIT 8").bind(since).all();
  let failed = null;
  try {
    failed = await env.DB.prepare("SELECT COUNT(*) n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(since).first();
  } catch {
  }
  const reportText = (reports.results || []).map((x) => "\u2022 " + String(x.status) + ": " + Number(x.n || 0)).join("\n") || "\u2022 \u0644\u0627 \u062A\u0648\u062C\u062F \u0628\u0644\u0627\u063A\u0627\u062A \u062C\u062F\u064A\u062F\u0629";
  const activityText = (activity.results || []).map((x) => "\u2022 " + new Date(Number(x.created_at || 0)).toLocaleTimeString("ar-EG") + " \u2014 " + String(x.action || "") + " " + String(x.target || "") + " " + String(x.message || "").slice(0, 120)).join("\n") || "\u2022 \u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0625\u062F\u0627\u0631\u064A\u0629 \u0645\u0633\u062C\u0644\u0629 \u062E\u0644\u0627\u0644 24 \u0633\u0627\u0639\u0629";
  const txt = ["\u{1F9E0} \u062A\u062D\u0644\u064A\u0644 \u062A\u0634\u063A\u064A\u0644\u064A \u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u2014 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629", "", "\u{1F3AB} \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A:", reportText, "", "\u{1F9FE} \u0622\u062E\u0631 \u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629:", activityText, "", "\u{1F4F1} \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0641\u0627\u0634\u0644\u0629: " + (failed ? Number(failed.n || 0) : "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D"), "", "\u26A0\uFE0F \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0645\u0628\u0646\u064A \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u0641\u0642\u0637\u061B \u0644\u0627 \u064A\u062F\u0651\u0639\u064A \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u062A\u0635\u0627\u0644 \u0643\u0644 \u062E\u062F\u0645\u0627\u062A \u0627\u0644\u0628\u0631\u064A\u062F \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A. \u0644\u0627 \u064A\u062A\u0645 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0645\u0648\u0642\u0639 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627."].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: txt, reply_markup: { inline_keyboard: [[{ text: "\u{1F3AB} \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629", callback_data: "bridge_reports" }], [{ text: "\u{1FA7A} \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0639\u0645\u064A\u0642", callback_data: "dash_diagnostics" }]] } });
}
__name(sendTelegramBridgeAnalysis, "sendTelegramBridgeAnalysis");
__name2(sendTelegramBridgeAnalysis, "sendTelegramBridgeAnalysis");
var adminToolsReady = /* @__PURE__ */ new WeakSet();
async function ensureAdminTools(env) {
  if (adminToolsReady.has(env.DB)) return;
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_settings (key TEXT PRIMARY KEY,value TEXT NOT NULL,updated_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_activity (id INTEGER PRIMARY KEY AUTOINCREMENT,chat_id TEXT NOT NULL,action TEXT NOT NULL,target TEXT,message TEXT,created_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_admin_activity_created ON admin_activity(created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS admin_undo (id TEXT PRIMARY KEY,chat_id TEXT NOT NULL,action TEXT NOT NULL,target TEXT NOT NULL,payload_json TEXT,created_at INTEGER NOT NULL,undone_at INTEGER)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_admin_undo_chat_created ON admin_undo(chat_id,created_at)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS telegram_daily_missions (day TEXT NOT NULL,chat_id TEXT NOT NULL,mission_key TEXT NOT NULL,completed_at INTEGER,PRIMARY KEY(day,chat_id,mission_key))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS user_activity (user_id TEXT PRIMARY KEY,last_seen INTEGER NOT NULL,last_path TEXT NOT NULL,last_method TEXT NOT NULL,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_user_activity_seen ON user_activity(last_seen)").run();
  adminToolsReady.add(env.DB);
}
__name(ensureAdminTools, "ensureAdminTools");
__name2(ensureAdminTools, "ensureAdminTools");
async function adminLog(env, chatId, action, target = "", message2 = "") {
  await ensureAdminTools(env);
  await env.DB.prepare("INSERT INTO admin_activity(chat_id,action,target,message,created_at) VALUES(?,?,?,?,?)").bind(chatId, action, target, message2.slice(0, 1e3), Date.now()).run();
}
__name(adminLog, "adminLog");
__name2(adminLog, "adminLog");
async function recordAdminUndo(env, chatId, action, target, payload = {}) {
  await ensureAdminTools(env);
  await env.DB.prepare("INSERT INTO admin_undo(id,chat_id,action,target,payload_json,created_at) VALUES(?,?,?,?,?,?)").bind(randomHex(16), chatId, action, target, JSON.stringify(payload || {}), Date.now()).run();
}
__name(recordAdminUndo, "recordAdminUndo");
__name2(recordAdminUndo, "recordAdminUndo");
async function undoLastAdminOperation(env, chatId) {
  await ensureAdminTools(env);
  const row = await env.DB.prepare("SELECT id,action,target,payload_json FROM admin_undo WHERE chat_id=? AND undone_at IS NULL ORDER BY created_at DESC LIMIT 1").bind(chatId).first();
  if (!row) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u21A9\uFE0F \u0645\u0641\u064A\u0634 \u0639\u0645\u0644\u064A\u0629 \u0642\u0627\u0628\u0644\u0629 \u0644\u0644\u062A\u0631\u0627\u062C\u0639 \u0645\u0633\u062C\u0644\u0629 \u0644\u0633\u0647. \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u064B\u0627 \u0644\u0639\u0645\u0644\u064A\u0627\u062A \u0625\u062F\u0627\u0631\u0629 \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_manager" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
    return;
  }
  let resultText = "";
  if (row.action === "DELETE_COMMUNITY_POST") {
    const r = await env.DB.prepare("UPDATE community_posts SET deleted_at=? WHERE id=? AND deleted_at IS NULL").bind(Date.now(), String(row.target)).run();
    if (!Number(r.meta?.changes || 0)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0644\u0645 \u064A\u0639\u062F \u0638\u0627\u0647\u0631\u064B\u0627 \u0623\u0648 \u0644\u0645 \u064A\u0639\u062F \u0645\u0648\u062C\u0648\u062F\u064B\u0627\u061B \u0644\u0645 \u064A\u062A\u0645 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u062A\u0631\u0627\u062C\u0639." });
      return;
    }
    resultText = "\u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0646\u0634\u0631 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0648\u0625\u062E\u0641\u0627\u0624\u0647 \u0645\u0646 \u0627\u0644\u0645\u062C\u062A\u0645\u0639.";
  } else if (row.action === "RESTORE_COMMUNITY_POST") {
    const r = await env.DB.prepare("UPDATE community_posts SET deleted_at=NULL WHERE id=? AND deleted_at IS NOT NULL").bind(String(row.target)).run();
    if (!Number(r.meta?.changes || 0)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0645\u0634 \u0645\u062D\u0630\u0648\u0641 \u062D\u0627\u0644\u064A\u064B\u0627 \u0623\u0648 \u0644\u0645 \u064A\u0639\u062F \u0645\u0648\u062C\u0648\u062F\u064B\u0627\u061B \u0644\u0645 \u064A\u062A\u0645 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u062A\u0631\u0627\u062C\u0639." });
      return;
    }
    resultText = "\u062A\u0645\u062A \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0625\u0644\u0649 \u0627\u0644\u0645\u062C\u062A\u0645\u0639.";
  } else if (row.action === "DISABLE_GLOBAL_NOTIFICATION") {
    const r = await env.DB.prepare("UPDATE global_notifications SET enabled=1 WHERE id=? AND enabled=0").bind(String(row.target)).run();
    if (!Number(r.meta?.changes || 0)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u0641\u0639\u0651\u0644 \u0628\u0627\u0644\u0641\u0639\u0644\u061B \u0644\u0645 \u064A\u062A\u0645 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u062A\u0631\u0627\u062C\u0639." });
      return;
    }
    resultText = "\u062A\u0645\u062A \u0625\u0639\u0627\u062F\u0629 \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0625\u0634\u0639\u0627\u0631.";
  } else {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0646\u0648\u0639 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u062F\u064A \u0645\u0634 \u0645\u062F\u0639\u0648\u0645 \u0641\u064A \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0627\u0644\u0622\u0645\u0646." });
    return;
  }
  await env.DB.prepare("UPDATE admin_undo SET undone_at=? WHERE id=? AND undone_at IS NULL").bind(Date.now(), String(row.id)).run();
  await adminLog(env, chatId, "UNDO_" + String(row.action), String(row.target), resultText);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u0627\u0644\u062A\u0631\u0627\u062C\u0639 \u0628\u0646\u062C\u0627\u062D\n\n" + resultText, reply_markup: { inline_keyboard: [[{ text: "\u21A9\uFE0F \u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0639\u0645\u0644\u064A\u0629 \u0623\u062E\u0631\u0649", callback_data: "dash_undo_last" }], [{ text: "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_manager" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(undoLastAdminOperation, "undoLastAdminOperation");
__name2(undoLastAdminOperation, "undoLastAdminOperation");
async function sendTelegramCommunityManager(env, chatId) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  try {
    await env.DB.prepare("ALTER TABLE community_posts ADD COLUMN deleted_at INTEGER").run();
  } catch {
  }
  const rows = await env.DB.prepare("SELECT p.id,p.title,p.created_at,p.deleted_at,p.kind,u.name,u.role FROM community_posts p LEFT JOIN users u ON u.id=p.user_id ORDER BY p.created_at DESC LIMIT 10").all();
  const items = rows.results || [];
  const lines = items.map((p, i) => i + 1 + ". " + (p.deleted_at ? "\u{1F648} \u0645\u062E\u0641\u064A" : "\u{1F7E2} \u0638\u0627\u0647\u0631") + " \xB7 " + String(p.title || "\u0628\u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646").slice(0, 90) + "\n   " + String(p.name || "\u0645\u0633\u062A\u062E\u062F\u0645 \u0645\u062D\u0630\u0648\u0641") + " \xB7 " + adminFormatDate(p.created_at));
  const keyboard = [];
  for (const p of items) {
    keyboard.push([{ text: (p.deleted_at ? "\u267B\uFE0F \u0627\u0633\u062A\u0639\u0627\u062F\u0629: " : "\u{1FAE5} \u0625\u062E\u0641\u0627\u0621: ") + String(p.title || "\u0645\u0646\u0634\u0648\u0631").slice(0, 35), callback_data: (p.deleted_at ? "community_post_restore:" : "community_post_delete:") + String(p.id) }]);
  }
  keyboard.push([{ text: "\u270D\uFE0F \u0625\u0646\u0634\u0627\u0621 \u0645\u0646\u0634\u0648\u0631 \u0631\u0633\u0645\u064A", callback_data: "community_post_add" }], [{ text: "\u21A9\uFE0F \u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0622\u062E\u0631 \u0639\u0645\u0644\u064A\u0629", callback_data: "dash_undo_last" }], [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0642\u0627\u0626\u0645\u0629", callback_data: "dash_community_manager" }], [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F9F9} \u0645\u062F\u064A\u0631 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629", "\u0625\u062F\u0627\u0631\u0629 \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0646 \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F.", "", "\u{1F7E2} \u0638\u0627\u0647\u0631 = \u0645\u0646\u0634\u0648\u0631 \u0645\u0646\u0634\u0648\u0631 \u0628\u0627\u0644\u0645\u0648\u0642\u0639 \xB7 \u{1F648} \u0645\u062E\u0641\u064A = \u0645\u062E\u0641\u064A \u0648\u064A\u0645\u0643\u0646 \u0627\u0633\u062A\u0639\u0627\u062F\u062A\u0647.", "", ...lines.length ? lines : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."]].join("\n"), reply_markup: { inline_keyboard: keyboard } });
}
__name(sendTelegramCommunityManager, "sendTelegramCommunityManager");
__name2(sendTelegramCommunityManager, "sendTelegramCommunityManager");
async function answerTelegramAdminAssistant(env, chatId, query) {
  const q = query.trim().toLowerCase();
  const postMatch = query.match(/^(?:من فضلك\s*)?(?:انشر|نشر|اعمل|اكتب)\s+(?:منشور(?:ا| رسمي)?|بوست)(?:\s+بعنوان)?\s*[:：]?\s*(.+?)\s*(?:\||؛|\n)\s*(?:المحتوى\s*[:：]?\s*)?([\s\S]+)$/i);
  if (postMatch) {
    const title = String(postMatch[1] || "").replace(/^العنوان\s*[:：]?\s*/i, "").trim().slice(0, 120);
    const body2 = String(postMatch[2] || "").replace(/^المحتوى\s*[:：]?\s*/i, "").trim().slice(0, 4e3);
    if (title.length < 2 || body2.length < 3) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0637\u0644\u0628 \u0628\u0627\u0644\u0634\u0643\u0644 \u062F\u0647:\n\n\u0627\u0646\u0634\u0631 \u0645\u0646\u0634\u0648\u0631: \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 | \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0646\u0634\u0648\u0631\n\n\u0645\u0634 \u0647\u064A\u062A\u0646\u0634\u0631 \u0623\u064A \u0634\u064A\u0621 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0636\u063A\u0637 \u062A\u0623\u0643\u064A\u062F." });
      return;
    }
    await setTelegramAdminMode(env, chatId, "assistant_post_confirm", { title, content: body2 });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DD} \u0645\u0639\u0627\u064A\u0646\u0629 \u0645\u0646\u0634\u0648\u0631 \u0625\u062F\u0627\u0631\u0629 \u062B\u0627\u0646\u0648\u064A\u0629\n\n\u{1F4CC} \u0627\u0644\u0639\u0646\u0648\u0627\u0646: " + title + "\n\n" + body2 + "\n\n\u26A0\uFE0F \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0647\u064A\u0638\u0647\u0631 \u0631\u0633\u0645\u064A\u064B\u0627 \u062F\u0627\u062E\u0644 \u0645\u062C\u062A\u0645\u0639 \u0627\u0644\u0645\u0648\u0642\u0639. \u0623\u0643\u0651\u062F \u0627\u0644\u0646\u0634\u0631\u061F", reply_markup: { inline_keyboard: [
      [{ text: "\u2705 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0646\u0634\u0631", callback_data: "assistant_post_confirm" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
    ] } });
    return;
  }
  if (/^(إلغاء|الغاء|خروج|وقف|cancel|exit)$/.test(q)) {
    await clearTelegramAdminMode(env, chatId);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u062A\u0645 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A.", reply_markup: telegramDashboardKeyboard() });
    return;
  }
  if (/(تراجع|ارجع|إلغاء آخر|الغاء اخر|undo)/i.test(q)) {
    await undoLastAdminOperation(env, chatId);
    return;
  }
  if (/(مجتمع|منشور|بوست|تعليقات|إدارة المحتوى|ادارة المحتوى)/i.test(q)) {
    await sendTelegramCommunityManager(env, chatId);
    return;
  }
  if (/(إحصائ|احصائ|ملخص|أرقام|ارقام|حالة المنصة|الوضع العام)/i.test(q)) {
    const out = ["\u{1F4CA} \u0645\u0644\u062E\u0635 \u062B\u0627\u0646\u0648\u064A\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u064A", ""];
    try {
      const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
      out.push("\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646: " + Number(r?.n || 0).toLocaleString("ar-EG"));
    } catch {
      out.push("\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
    }
    try {
      const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM community_posts WHERE deleted_at IS NULL").first();
      out.push("\u{1F4F0} \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0638\u0627\u0647\u0631\u0629: " + Number(r?.n || 0).toLocaleString("ar-EG"));
    } catch {
      out.push("\u{1F4F0} \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0627\u062A: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
    }
    try {
      const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM verification_requests WHERE status='pending'").first();
      out.push("\u23F3 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0639\u0644\u0642\u0629: " + Number(r?.n || 0).toLocaleString("ar-EG"));
    } catch {
      out.push("\u23F3 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
    }
    try {
      await ensurePageViews(env);
      const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views WHERE day>=?").bind(new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10)).first();
      out.push("\u{1F440} \u0632\u064A\u0627\u0631\u0627\u062A \u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645: " + Number(r?.n || 0).toLocaleString("ar-EG"));
    } catch {
      out.push("\u{1F440} \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A: \u063A\u064A\u0631 \u0645\u062A\u0627\u062D");
    }
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: out.join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u{1F9F9} \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_manager" }], [{ text: "\u21A9\uFE0F \u0627\u0644\u062A\u0631\u0627\u062C\u0639", callback_data: "dash_undo_last" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
    return;
  }
  if (/(آخر إجراء|اخر اجراء|سجل الإدارة|سجل الادارة|activity|log)/i.test(q)) {
    const r = await env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 5").all();
    const rows = r.results || [];
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F9FE} \u0622\u062E\u0631 \u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", "", ...rows.length ? rows.map((x) => "\u2022 " + String(x.action) + " \u2014 " + String(x.message || x.target || "").slice(0, 130) + "\n  " + adminFormatDate(x.created_at)) : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u062C\u0631\u0627\u0621\u0627\u062A \u0645\u0633\u062C\u0644\u0629."]].join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u21A9\uFE0F \u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0622\u062E\u0631 \u0639\u0645\u0644\u064A\u0629", callback_data: "dash_undo_last" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
    return;
  }
  try {
    const [users, posts, pending, activity] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS n FROM users").first().catch(() => ({ n: null })),
      env.DB.prepare("SELECT COUNT(*) AS n FROM community_posts WHERE deleted_at IS NULL").first().catch(() => ({ n: null })),
      env.DB.prepare("SELECT COUNT(*) AS n FROM verification_requests WHERE status='pending'").first().catch(() => ({ n: null })),
      env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 5").all().catch(() => ({ results: [] }))
    ]);
    const recent = (activity.results || []).map((x) => ({ action: String(x.action || ""), target: String(x.target || ""), details: String(x.message || "").slice(0, 180), at: adminFormatDate(x.created_at) }));
    const context = { platform: "\u062B\u0627\u0646\u0648\u064A\u0629", users: users?.n ?? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D", visibleCommunityPosts: posts?.n ?? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D", pendingVerifications: pending?.n ?? "\u063A\u064A\u0631 \u0645\u062A\u0627\u062D", recentAdminActivity: recent };
    const system = "\u0623\u0646\u062A \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A \u0627\u0644\u0630\u0643\u064A \u0644\u0645\u0646\u0635\u0629 \u062B\u0627\u0646\u0648\u064A\u0629\u060C \u0645\u0646\u0635\u0629 \u0645\u0630\u0627\u0643\u0631\u0629 \u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0641\u064A \u0645\u0635\u0631. \u062A\u062A\u062D\u062F\u062B \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629 \u0627\u0644\u0648\u0627\u0636\u062D\u0629 \u0648\u0628\u0627\u062E\u062A\u0635\u0627\u0631 \u0645\u0641\u064A\u062F. \u0623\u062C\u0628 \u0628\u0630\u0643\u0627\u0621 \u0639\u0646 \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0627\u0644\u0643 \u0648\u0627\u0642\u062A\u0631\u062D \u062E\u0637\u0648\u0627\u062A \u0639\u0645\u0644\u064A\u0629 \u0627\u0639\u062A\u0645\u0627\u062F\u064B\u0627 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0642 \u0641\u0642\u0637. \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u064A\u0627\u0642 \u0642\u062F \u062A\u0643\u0648\u0646 \u0646\u0627\u0642\u0635\u0629\u061B \u0635\u0631\u0651\u062D \u0628\u0630\u0644\u0643 \u0648\u0644\u0627 \u062A\u062E\u062A\u0631\u0639 \u0623\u0631\u0642\u0627\u0645\u064B\u0627 \u0623\u0648 \u0645\u0639\u0644\u0648\u0645\u0627\u062A. \u0623\u0646\u062A \u0645\u0633\u0627\u0639\u062F \u062F\u0627\u062E\u0644 \u0628\u0648\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0648\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0646\u0641\u064A\u0630 \u0623\u064A \u0625\u062C\u0631\u0627\u0621 \u0644\u0645 \u064A\u062A\u0645 \u062A\u0646\u0641\u064A\u0630\u0647 \u0639\u0628\u0631 \u0623\u062F\u0648\u0627\u062A \u0635\u0631\u064A\u062D\u0629. \u0644\u0627 \u062A\u062F\u0651\u0639\u0650 \u0623\u0646\u0643 \u062D\u0630\u0641\u062A \u0623\u0648 \u0646\u0634\u0631\u062A \u0623\u0648 \u063A\u064A\u0651\u0631\u062A \u0625\u0639\u062F\u0627\u062F\u064B\u0627. \u0625\u0630\u0627 \u0637\u0644\u0628 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u062A\u0646\u0641\u064A\u0630 \u0639\u0645\u0644\u064A\u0629 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629\u060C \u0648\u0636\u062D \u0630\u0644\u0643 \u0648\u0627\u0642\u062A\u0631\u062D \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0645\u0646\u0627\u0633\u0628. \u0644\u0627 \u062A\u0643\u0634\u0641 \u0627\u0644\u0623\u0633\u0631\u0627\u0631 \u0623\u0648 \u0645\u0641\u0627\u062A\u064A\u062D API \u0623\u0648 \u0628\u064A\u0627\u0646\u0627\u062A \u062D\u0633\u0627\u0633\u0629 \u0644\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646. \u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u0646\u0635\u0629 \u0627\u0644\u062D\u0627\u0644\u064A (JSON): " + JSON.stringify(context);
    const adminApiKey = String(env.GEMINI_ADMIN_API_KEY || "").trim();
    if (!adminApiKey) throw new Error("NO_ADMIN_AI");
    const answer = await callGemini(env, [{ role: "user", parts: [{ text: query }] }], system, { maxOutputTokens: 900, temperature: 0.55 }, adminApiKey);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F9E0} " + answer.slice(0, 3900), reply_markup: { inline_keyboard: [[{ text: "\u{1F4CA} \u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u0635\u0629", callback_data: "admin_assistant_summary" }], [{ text: "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_manager" }], [{ text: "\u21A9\uFE0F \u0627\u0644\u062A\u0631\u0627\u062C\u0639", callback_data: "dash_undo_last" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
  } catch (e) {
    const reason = String(e instanceof Error ? e.message : e);
    const message2 = reason === "NO_ADMIN_AI" ? "\u26A0\uFE0F \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A \u0645\u062D\u062A\u0627\u062C \u0645\u0641\u062A\u0627\u062D Gemini \u0645\u0646\u0641\u0635\u0644 \u0628\u0627\u0633\u0645 GEMINI_ADMIN_API_KEY \u0641\u064A \u0623\u0633\u0631\u0627\u0631 Cloudflare. \u0645\u0641\u062A\u0627\u062D \u062B\u0627\u0646\u0648\u064A\u0629 AI \u0628\u0627\u0644\u0645\u0648\u0642\u0639 \u064A\u0638\u0644 \u0645\u0633\u062A\u0642\u0644\u064B\u0627\u060C \u0648\u0628\u0627\u0642\u064A \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0627 \u0632\u0627\u0644\u062A \u0645\u062A\u0627\u062D\u0629." : reason === "NO_AI" ? "\u26A0\uFE0F \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A \u0645\u062D\u062A\u0627\u062C \u0625\u0639\u062F\u0627\u062F GEMINI_API_KEY \u0641\u064A \u0623\u0633\u0631\u0627\u0631 Cloudflare. \u0645\u0641\u064A\u0634 \u0631\u062F \u0628\u062F\u064A\u0644 \u0645\u0632\u064A\u0641\u061B \u0628\u0627\u0642\u064A \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0627 \u0632\u0627\u0644\u062A \u0645\u062A\u0627\u062D\u0629." : "\u26A0\uFE0F \u062A\u0639\u0630\u0631 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u062D\u0627\u0644\u064A\u064B\u0627. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A \u0628\u0639\u062F \u0642\u0644\u064A\u0644.\n\n\u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644: " + reason.replace(/^AI_UNAVAILABLE:/, "").slice(0, 220);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: message2, reply_markup: { inline_keyboard: [[{ text: "\u{1F504} \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A", callback_data: "dash_admin_assistant" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
  }
}
__name(answerTelegramAdminAssistant, "answerTelegramAdminAssistant");
__name2(answerTelegramAdminAssistant, "answerTelegramAdminAssistant");
async function touchUserActivity(env, userId, path, method) {
  try {
    await ensureAdminTools(env);
    await env.DB.prepare("INSERT INTO user_activity(user_id,last_seen,last_path,last_method) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET last_seen=excluded.last_seen,last_path=excluded.last_path,last_method=excluded.last_method").bind(userId, Date.now(), path.slice(0, 160), method.slice(0, 12)).run();
  } catch (e) {
    console.error("User activity tracking failed", e);
  }
}
__name(touchUserActivity, "touchUserActivity");
__name2(touchUserActivity, "touchUserActivity");
async function sendAdminAlert(env, title, message2, key = "", cooldownMs = 0) {
  try {
    if (key && cooldownMs > 0) {
      const last = Number(await getAdminSetting(env, "alert_last_" + key, "0") || 0);
      if (Date.now() - last < cooldownMs) return;
      await setAdminSetting(env, "alert_last_" + key, String(Date.now()));
    }
    await telegramCall(env, "sendMessage", {
      chat_id: env.TELEGRAM_CHAT_ID,
      text: ["\u{1F6A8} \u062A\u0646\u0628\u064A\u0647 \u0625\u062F\u0627\u0631\u0629 Thanaweya", "", title, message2, "", "\u{1F550} " + (/* @__PURE__ */ new Date()).toLocaleString("ar-EG")].join("\n"),
      reply_markup: { inline_keyboard: [
        [{ text: "\u{1F6A8} \u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A", callback_data: "dash_alerts" }],
        [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
      ] }
    });
  } catch (e) {
    console.error("Admin alert delivery failed", e);
  }
}
__name(sendAdminAlert, "sendAdminAlert");
__name2(sendAdminAlert, "sendAdminAlert");
async function getAdminSetting(env, key, defaultValue = "") {
  await ensureAdminTools(env);
  const r = await env.DB.prepare("SELECT value FROM admin_settings WHERE key=?").bind(key).first();
  return r?.value === void 0 ? defaultValue : String(r.value);
}
__name(getAdminSetting, "getAdminSetting");
__name2(getAdminSetting, "getAdminSetting");
async function setAdminSetting(env, key, value) {
  await ensureAdminTools(env);
  await env.DB.prepare("INSERT INTO admin_settings(key,value,updated_at) VALUES(?,?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(key, value, Date.now()).run();
}
__name(setAdminSetting, "setAdminSetting");
__name2(setAdminSetting, "setAdminSetting");
async function getSiteAnnouncement(env) {
  const raw = await getAdminSetting(env, "site_announcement", "");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
__name(getSiteAnnouncement, "getSiteAnnouncement");
__name2(getSiteAnnouncement, "getSiteAnnouncement");
async function saveSiteAnnouncement(env, a) {
  await setAdminSetting(env, "site_announcement", JSON.stringify(a));
}
__name(saveSiteAnnouncement, "saveSiteAnnouncement");
__name2(saveSiteAnnouncement, "saveSiteAnnouncement");
async function sendTelegramAnnouncements(env, chatId) {
  const a = await getSiteAnnouncement(env);
  const typeLabel = a?.type === "first" ? "\u{1F44B} \u0623\u0648\u0644 \u062F\u062E\u0648\u0644" : a?.type === "temporary" ? "\u23F1\uFE0F \u0645\u0624\u0642\u062A" : "\u{1F4CC} \u062B\u0627\u0628\u062A";
  const placeLabel = a?.placement === "center" ? "\u{1F3AF} \u0648\u0633\u0637 \u0627\u0644\u0635\u0641\u062D\u0629" : a?.placement === "modal" ? "\u{1F6A8} Popup \u0643\u0628\u064A\u0631" : "\u2B06\uFE0F \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629";
  const status = a?.enabled ? "\u{1F7E2} \u0634\u063A\u0627\u0644" : "\u{1F534} \u0645\u062A\u0648\u0642\u0641";
  const text = a ? [
    "\u{1F4E2} \u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0645\u0648\u0642\u0639",
    "",
    "\u{1F4CC} \u0627\u0644\u0639\u0646\u0648\u0627\u0646: " + String(a.title || "\u2014"),
    "\u{1F4DD} \u0627\u0644\u0631\u0633\u0627\u0644\u0629: " + String(a.message || "\u2014"),
    "\u{1F4CD} \u0627\u0644\u0645\u0643\u0627\u0646: " + placeLabel,
    "\u{1F4E6} \u0627\u0644\u0646\u0648\u0639: " + typeLabel,
    a.durationSec ? "\u23F1\uFE0F \u0645\u062F\u0629 \u0627\u0644\u0640Popup: " + Number(a.durationSec) + " \u062B\u0648\u0627\u0646\u064A" : "",
    a.buttonText ? "\u{1F518} \u0627\u0644\u0632\u0631: " + String(a.buttonText) : "\u{1F518} \u0628\u062F\u0648\u0646 \u0632\u0631",
    status,
    a.expiresAt ? "\u23F3 \u064A\u0646\u062A\u0647\u064A: " + adminFormatDate(a.expiresAt) : ""
  ].filter(Boolean).join("\n") : "\u{1F4E2} \u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0645\u0648\u0642\u0639\n\n\u0644\u0627 \u064A\u0648\u062C\u062F \u0625\u0639\u0644\u0627\u0646 \u062D\u0627\u0644\u064A\u064B\u0627.";
  const buttons = [
    [{ text: "\u2795 \u0625\u0636\u0627\u0641\u0629/\u062A\u0639\u062F\u064A\u0644 \u0625\u0639\u0644\u0627\u0646", callback_data: "announcement_add" }],
    ...a ? [
      [{ text: a.enabled ? "\u{1F534} \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0625\u0639\u0644\u0627\u0646" : "\u{1F7E2} \u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0625\u0639\u0644\u0627\u0646", callback_data: "announcement_toggle" }, { text: "\u{1F5D1}\uFE0F \u062D\u0630\u0641 \u0627\u0644\u0625\u0639\u0644\u0627\u0646", callback_data: "announcement_delete" }]
    ] : [],
    [{ text: "\u2B05\uFE0F \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", callback_data: "dash_tools" }]
  ];
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: buttons } });
}
__name(sendTelegramAnnouncements, "sendTelegramAnnouncements");
__name2(sendTelegramAnnouncements, "sendTelegramAnnouncements");
async function deleteSiteAnnouncement(env, chatId) {
  await setAdminSetting(env, "site_announcement", "");
  await adminLog(env, chatId, "DELETE_SITE_ANNOUNCEMENT");
  await sendTelegramAnnouncements(env, chatId);
}
__name(deleteSiteAnnouncement, "deleteSiteAnnouncement");
__name2(deleteSiteAnnouncement, "deleteSiteAnnouncement");
async function toggleSiteAnnouncement(env, chatId) {
  const a = await getSiteAnnouncement(env);
  if (!a) {
    await sendTelegramAnnouncements(env, chatId);
    return;
  }
  a.enabled = !a.enabled;
  await saveSiteAnnouncement(env, a);
  await adminLog(env, chatId, a.enabled ? "ENABLE_SITE_ANNOUNCEMENT" : "DISABLE_SITE_ANNOUNCEMENT");
  await sendTelegramAnnouncements(env, chatId);
}
__name(toggleSiteAnnouncement, "toggleSiteAnnouncement");
__name2(toggleSiteAnnouncement, "toggleSiteAnnouncement");
async function createSiteAnnouncement(env, chatId, payload) {
  const type = String(payload?.type || "fixed");
  const placement = payload?.placement === "center" || payload?.placement === "modal" ? payload.placement : "top";
  const hours = type === "temporary" ? Math.max(1, Math.min(720, Number(payload?.hours) || 24)) : null;
  const durationSec = placement === "modal" ? Math.max(1, Math.min(60, Number(payload?.durationSec) || 5)) : 0;
  const a = {
    id: randomHex(12),
    title: String(payload?.title || "").trim().slice(0, 120),
    message: String(payload?.message || "").trim().slice(0, 2e3),
    type: type === "first" || type === "temporary" ? "fixed" === type ? "fixed" : type : "fixed",
    placement,
    durationSec,
    buttonText: String(payload?.buttonText || "").trim().slice(0, 50),
    buttonUrl: String(payload?.buttonUrl || "").trim().slice(0, 500),
    enabled: true,
    createdAt: Date.now(),
    expiresAt: type === "temporary" ? Date.now() + Number(hours || 0) * 36e5 : null
  };
  if (!a.title || !a.message) throw new Error("\u0639\u0646\u0648\u0627\u0646 \u0648\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0645\u0637\u0644\u0648\u0628\u0627\u0646");
  if (a.buttonText && !/^https?:\/\//i.test(a.buttonUrl)) throw new Error("\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u064A\u062C\u0628 \u0623\u0646 \u064A\u0628\u062F\u0623 \u0628\u0640 https:// \u0623\u0648 http://");
  await saveSiteAnnouncement(env, a);
  await adminLog(env, chatId, "SAVE_SITE_ANNOUNCEMENT", a.type, a.title + " | " + a.placement);
  await clearTelegramAdminMode(env, chatId);
  await sendTelegramAnnouncements(env, chatId);
}
__name(createSiteAnnouncement, "createSiteAnnouncement");
__name2(createSiteAnnouncement, "createSiteAnnouncement");
async function sendTelegramAdminTools(env, chatId) {
  const maintenanceRead = env.DB.prepare("SELECT value FROM admin_settings WHERE key=?").bind("maintenance").first().then((row) => String(row?.value || "0")).catch(() => "0");
  const maintenance = await Promise.race([maintenanceRead, new Promise((resolve) => setTimeout(() => resolve("0"), 2500))]);
  const activity = await env.DB.prepare("SELECT action,target,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 8").all();
  const lines = (activity.results || []).map((x) => "\u2022 " + String(x.action) + " " + (x.target ? "\u2014 " + String(x.target).slice(0, 30) : "") + " \xB7 " + adminFormatDate(x.created_at));
  const text = [
    "\u{1F6E0}\uFE0F \u0645\u0631\u0643\u0632 \u062A\u062D\u0643\u0645 \u0627\u0644\u0623\u062F\u0645\u0646",
    "",
    "\u{1F6A6} \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629: " + (maintenance === "1" ? "\u{1F534} \u0645\u0641\u0639\u0651\u0644" : "\u{1F7E2} \u0645\u062A\u0648\u0642\u0641"),
    "\u{1F9FE} \u0622\u062E\u0631 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A:",
    ...lines.length ? lines : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0639\u0645\u0644\u064A\u0627\u062A \u0645\u0633\u062C\u0644\u0629."]
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: maintenance === "1" ? "\u{1F7E2} \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0635\u064A\u0627\u0646\u0629" : "\u{1F534} \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0635\u064A\u0627\u0646\u0629", callback_data: "admin_maintenance" }],
    [{ text: "\u{1F4E2} \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639", callback_data: "admin_announcements" }],
    [{ text: "\u{1F9FE} \u0633\u062C\u0644 \u0627\u0644\u0639\u0645\u0644\u064A\u0627\u062A", callback_data: "admin_activity" }, { text: "\u{1F4CB} \u062A\u0642\u0631\u064A\u0631 \u0634\u0627\u0645\u0644", callback_data: "admin_report" }],
    [{ text: "\u{1F4B0} \u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644", callback_data: "dash_payment" }],
    [{ text: "\u{1F4E2} \u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062A\u0633\u0627\u0628", callback_data: "dash_broadcast" }, { text: "\u{1F4E7} \u0631\u0633\u0627\u0644\u0629 Gmail", callback_data: "dash_email_broadcast" }],
    [{ text: "\u2B05\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramAdminTools, "sendTelegramAdminTools");
__name2(sendTelegramAdminTools, "sendTelegramAdminTools");
async function sendTelegramAdminActivity(env, chatId) {
  const rows = await env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 25").all();
  const lines = (rows.results || []).map((x, i) => i + 1 + ". " + String(x.action) + " " + (x.target ? "\u2014 " + String(x.target) : "") + "\n   \u{1F550} " + adminFormatDate(x.created_at) + (x.message ? "\n   \u{1F4DD} " + String(x.message).slice(0, 120) : ""));
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F9FE} \u0633\u062C\u0644 \u0639\u0645\u0644\u064A\u0627\u062A \u0627\u0644\u0623\u062F\u0645\u0646", "", ...lines.length ? lines : ["\u0644\u0627 \u064A\u0648\u062C\u062F \u0633\u062C\u0644."]].join("\n"), reply_markup: dashBack() });
}
__name(sendTelegramAdminActivity, "sendTelegramAdminActivity");
__name2(sendTelegramAdminActivity, "sendTelegramAdminActivity");
async function sendTelegramAdminReport(env, chatId) {
  const s = await getPageViewStats(env);
  const verified = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified_at IS NOT NULL").first();
  const activeSubs = await env.DB.prepare("SELECT COUNT(*) AS n FROM subscriptions WHERE status='active' AND expires_at>?").bind(Date.now()).first();
  const pendingVerifications = await env.DB.prepare("SELECT COUNT(*) AS n FROM verification_requests WHERE status='pending'").first();
  const phones = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_phones WHERE phone IS NOT NULL AND phone<>''").first();
  const active = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE expires_at>?").bind(Date.now()).first();
  const new24 = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE created_at>=?").bind(Date.now() - 864e5).first();
  const wa = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE created_at>=?").bind(Date.now() - 864e5).first();
  const failed = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first();
  const maintenance = await getAdminSetting(env, "maintenance", "0");
  const text = [
    "\u{1F4CB} \u0627\u0644\u062A\u0642\u0631\u064A\u0631 \u0627\u0644\u0634\u0627\u0645\u0644",
    "",
    "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646: " + s.totalUsers,
    "\u{1F195} \u062A\u0633\u062C\u064A\u0644\u0627\u062A 24 \u0633\u0627\u0639\u0629: " + Number(new24?.n || 0),
    "\u2705 \u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0624\u0643\u062F\u0629: " + Number(verified?.n || 0),
    "\u{1F4F1} \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u062A\u0633\u0627\u0628: " + Number(phones?.n || 0),
    "\u{1F7E2} \u062C\u0644\u0633\u0627\u062A \u0641\u0639\u0627\u0644\u0629: " + Number(active?.n || 0),
    "\u{1F4B3} \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A AI \u0641\u0639\u0627\u0644\u0629: " + Number(activeSubs?.n || 0),
    "\u23F3 \u0637\u0644\u0628\u0627\u062A \u062A\u0648\u062B\u064A\u0642 \u0645\u0639\u0644\u0642\u0629: " + Number(pendingVerifications?.n || 0),
    "\u{1F440} \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645: " + s.todayVisits,
    "\u{1F5D3}\uFE0F \u0632\u064A\u0627\u0631\u0627\u062A 7 \u0623\u064A\u0627\u0645: " + s.last7DaysVisits,
    "\u{1F4E8} \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 24 \u0633\u0627\u0639\u0629: " + Number(wa?.n || 0),
    "\u274C \u0641\u0634\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 24 \u0633\u0627\u0639\u0629: " + Number(failed?.n || 0),
    "\u{1F6A6} \u0627\u0644\u0635\u064A\u0627\u0646\u0629: " + (maintenance === "1" ? "\u{1F534} \u0645\u0641\u0639\u0644\u0629" : "\u{1F7E2} \u0645\u062A\u0648\u0642\u0641\u0629"),
    "",
    "\u{1F550} " + (/* @__PURE__ */ new Date()).toLocaleString("ar-EG")
  ].join("\n");
  await adminLog(env, chatId, "VIEW_REPORT");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramAdminReport, "sendTelegramAdminReport");
__name2(sendTelegramAdminReport, "sendTelegramAdminReport");
async function toggleMaintenance(env, chatId) {
  const current = await getAdminSetting(env, "maintenance", "0");
  const next = current === "1" ? "0" : "1";
  await setAdminSetting(env, "maintenance", next);
  await adminLog(env, chatId, next === "1" ? "ENABLE_MAINTENANCE" : "DISABLE_MAINTENANCE");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: next === "1" ? "\u{1F534} \u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629." : "\u{1F7E2} \u062A\u0645 \u0625\u064A\u0642\u0627\u0641 \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u{1F6E0}\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_tools" }]] } });
}
__name(toggleMaintenance, "toggleMaintenance");
__name2(toggleMaintenance, "toggleMaintenance");
async function sendTelegramCommandCenter(env, chatId) {
  const s = await getPageViewStats(env);
  const active = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE expires_at>?").bind(Date.now()).first();
  const new24 = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE created_at>=?").bind(Date.now() - 864e5).first();
  const verified = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified_at IS NOT NULL").first();
  const wa = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_phones WHERE phone IS NOT NULL AND phone<>''").first();
  const failures = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first().catch(() => ({ n: 0 }));
  const text = [
    "\u26A1 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629 \u2014 Thanaweya",
    "",
    "\u{1F7E2} \u0627\u0644\u0622\u0646: " + Number(active?.n || 0) + " \u062C\u0644\u0633\u0629 \u0641\u0639\u0627\u0644\u0629",
    "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646: " + s.totalUsers,
    "\u{1F195} \u062A\u0633\u062C\u064A\u0644\u0627\u062A 24\u0633: " + Number(new24?.n || 0),
    "\u{1F440} \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645: " + s.todayVisits,
    "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0631\u062A\u0628\u0637: " + Number(wa?.n || 0),
    "\u274C \u0641\u0634\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 24\u0633: " + Number(failures?.n || 0),
    "\u2705 \u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0624\u0643\u062F\u0629: " + Number(verified?.n || 0),
    "",
    "\u0627\u062E\u062A\u0631 \u0645\u0631\u0643\u0632 \u0627\u0644\u062A\u062D\u0643\u0645:"
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F7E2} \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646", callback_data: "dash_live" }, { text: "\u{1F4C8} \u0627\u0644\u0646\u0645\u0648", callback_data: "dash_growth" }],
    [{ text: "\u{1F6E1}\uFE0F \u0627\u0644\u0623\u0645\u0627\u0646", callback_data: "dash_security" }, { text: "\u{1F4DA} \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", callback_data: "dash_data" }],
    [{ text: "\u{1F9FE} Audit Log", callback_data: "admin_activity" }, { text: "\u{1F6A8} \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A", callback_data: "dash_alerts" }],
    [{ text: "\u{1F4E2} \u0627\u0644\u062D\u0645\u0644\u0627\u062A", callback_data: "dash_campaigns" }, { text: "\u{1F4E3} \u0627\u0644\u0625\u0639\u0644\u0627\u0646\u0627\u062A", callback_data: "admin_announcements" }],
    [{ text: "\u{1FA7A} \u0627\u0644\u0646\u0638\u0627\u0645", callback_data: "dash_system" }, { text: "\u{1F9F0} \u0627\u0644\u0635\u064A\u0627\u0646\u0629", callback_data: "dash_tools" }],
    [{ text: "\u{1F9EA} \u062A\u0634\u062E\u064A\u0635 \u0639\u0645\u064A\u0642", callback_data: "dash_diagnostics" }],
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramCommandCenter, "sendTelegramCommandCenter");
__name2(sendTelegramCommandCenter, "sendTelegramCommandCenter");
async function sendTelegramLive(env, chatId) {
  const cutoff = Date.now() - 5 * 60 * 1e3;
  const active = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_activity WHERE last_seen>=?").bind(cutoff).first();
  const recent = await env.DB.prepare("SELECT u.id,u.name,u.email,a.last_seen,a.last_path FROM user_activity a JOIN users u ON u.id=a.user_id WHERE a.last_seen>=? ORDER BY a.last_seen DESC LIMIT 10").bind(cutoff).all();
  const signups = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE created_at>=?").bind(Date.now() - 864e5).first();
  const lines = (recent.results || []).map(
    (u, i) => i + 1 + ". \u{1F464} " + String(u.name || "\u2014") + "\n   \u2709\uFE0F " + String(u.email || "\u2014") + "\n   \u{1F550} " + adminFormatDate(u.last_seen) + "\n   \u{1F4CD} " + String(u.last_path || "/")
  );
  const text = [
    "\u{1F7E2} \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646 \u2014 Live",
    "",
    "\u{1F7E2} \u0645\u062A\u0648\u0627\u062C\u062F\u0648\u0646 \u062E\u0644\u0627\u0644 \u0622\u062E\u0631 5 \u062F\u0642\u0627\u0626\u0642: " + Number(active?.n || 0),
    "\u{1F195} \u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629: " + Number(signups?.n || 0),
    "",
    ...lines.length ? lines : ["\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0633\u062A\u062E\u062F\u0645 \u0646\u0634\u0637 \u062D\u0627\u0644\u064A\u064B\u0627."],
    "",
    "\u2139\uFE0F \u0627\u0644\u0646\u0634\u0627\u0637 \u064A\u062A\u062D\u062F\u062B \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627 \u0623\u062B\u0646\u0627\u0621 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u0648\u0642\u0639.",
    "\u{1F504} \u0627\u0636\u063A\u0637 \u062A\u062D\u062F\u064A\u062B \u0644\u0631\u0624\u064A\u0629 \u0627\u0644\u062D\u0627\u0644\u0629 \u0627\u0644\u062D\u0627\u0644\u064A\u0629."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B Live", callback_data: "dash_live" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramLive, "sendTelegramLive");
__name2(sendTelegramLive, "sendTelegramLive");
async function sendTelegramGrowth(env, chatId) {
  const now = Date.now();
  const periods = [1, 7, 30].map((days) => ({ days, start: now - days * 864e5 }));
  const vals = [];
  for (const p of periods) {
    const u = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE created_at>=?").bind(p.start).first();
    vals.push("\u2022 \u0622\u062E\u0631 " + p.days + " \u064A\u0648\u0645: " + Number(u?.n || 0) + " \u062A\u0633\u062C\u064A\u0644");
  }
  const text = [
    "\u{1F4C8} Growth Center",
    "",
    ...vals,
    "\u{1F440} \u0632\u064A\u0627\u0631\u0627\u062A 7 \u0623\u064A\u0627\u0645: " + (await getPageViewStats(env)).last7DaysVisits,
    "",
    "\u{1F4A1} \u0627\u0633\u062A\u062E\u062F\u0645 \u062A\u062D\u0644\u064A\u0644\u0627\u062A 30 \u064A\u0648\u0645 \u0644\u0644\u062A\u0641\u0627\u0635\u064A\u0644."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F4CA} \u062A\u062D\u0644\u064A\u0644\u0627\u062A 30 \u064A\u0648\u0645", callback_data: "dash_traffic30" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramGrowth, "sendTelegramGrowth");
__name2(sendTelegramGrowth, "sendTelegramGrowth");
async function sendTelegramSecurity(env, chatId) {
  const active = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE expires_at>?").bind(Date.now()).first();
  const expired = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE expires_at<=?").bind(Date.now()).first();
  const codes = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_codes WHERE expires_at>?").bind(Date.now()).first();
  const text = [
    "\u{1F6E1}\uFE0F Security Center",
    "",
    "\u{1F7E2} \u062C\u0644\u0633\u0627\u062A \u0641\u0639\u0627\u0644\u0629: " + Number(active?.n || 0),
    "\u{1F9F9} \u062C\u0644\u0633\u0627\u062A \u0645\u0646\u062A\u0647\u064A\u0629: " + Number(expired?.n || 0),
    "\u{1F510} \u0623\u0643\u0648\u0627\u062F OTP \u0641\u0639\u0627\u0644\u0629: " + Number(codes?.n || 0),
    "\u{1F512} \u062D\u0645\u0627\u064A\u0629 \u0644\u0648\u062D\u0629 \u0627\u0644\u0623\u062F\u0645\u0646: \u0645\u0631\u062A\u0628\u0637\u0629 \u0628\u0640 Telegram Chat ID",
    "",
    "\u{1F9F9} \u064A\u0645\u0643\u0646\u0643 \u062A\u0646\u0638\u064A\u0641 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0646\u062A\u0647\u064A\u0629 \u0645\u0646 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F9F9} \u062A\u0646\u0638\u064A\u0641", callback_data: "dash_cleanup" }, { text: "\u{1F510} \u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644", callback_data: "dash_auth" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramSecurity, "sendTelegramSecurity");
__name2(sendTelegramSecurity, "sendTelegramSecurity");
async function sendTelegramDataCenter(env, chatId) {
  const users = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
  const data = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_data").first();
  const phones = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_phones").first();
  const views = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views").first();
  const text = [
    "\u{1F4DA} Data Center",
    "",
    "\u{1F465} Users: " + Number(users?.n || 0),
    "\u2601\uFE0F \u0645\u0644\u0641\u0627\u062A \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A: " + Number(data?.n || 0),
    "\u{1F4F1} \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u062A\u0633\u0627\u0628: " + Number(phones?.n || 0),
    "\u{1F440} \u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A: " + Number(views?.n || 0),
    "",
    "\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u062A\u0639\u0645\u0644 \u0645\u0646 D1."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646", callback_data: "dash_users" }, { text: "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628", callback_data: "dash_wa" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramDataCenter, "sendTelegramDataCenter");
__name2(sendTelegramDataCenter, "sendTelegramDataCenter");
async function sendTelegramAlerts(env, chatId) {
  const failed = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first().catch(() => ({ n: 0 }));
  const expired = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_codes WHERE expires_at<=?").bind(Date.now()).first();
  const maintenance = await getAdminSetting(env, "maintenance", "0");
  const alerts = [];
  if (Number(failed?.n || 0) > 0) alerts.push("\u274C \u0641\u0634\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 \u0622\u062E\u0631 24\u0633: " + Number(failed.n));
  if (Number(expired?.n || 0) > 20) alerts.push("\u26A0\uFE0F \u0623\u0643\u0648\u0627\u062F OTP \u0645\u0646\u062A\u0647\u064A\u0629: " + Number(expired.n));
  if (maintenance === "1") alerts.push("\u{1F534} \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0645\u0641\u0639\u0651\u0644");
  const text = ["\u{1F6A8} Smart Alerts", "", ...alerts.length ? alerts : ["\u2705 \u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0646\u0628\u064A\u0647\u0627\u062A \u062D\u0631\u062C\u0629 \u062D\u0627\u0644\u064A\u064B\u0627."], "", "\u{1F504} \u0627\u0644\u0641\u062D\u0635 \u0645\u0628\u0646\u064A \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0627\u0644\u064A\u0629."].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F504} \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0641\u062D\u0635", callback_data: "dash_alerts" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramAlerts, "sendTelegramAlerts");
__name2(sendTelegramAlerts, "sendTelegramAlerts");
async function sendTelegramDiagnostics(env, chatId) {
  const checks = [];
  const test = /* @__PURE__ */ __name2(async (label, fn) => {
    const start = Date.now();
    try {
      await fn();
      checks.push("\u2705 " + label + " \u2014 " + (Date.now() - start) + "ms");
    } catch {
      checks.push("\u274C " + label + " \u2014 \u0641\u0634\u0644 \u0627\u0644\u0641\u062D\u0635\u060C \u0631\u0627\u062C\u0639 \u0633\u062C\u0644 \u0623\u062E\u0637\u0627\u0621 \u0627\u0644\u062E\u0627\u062F\u0645");
    }
  }, "test");
  await test("\u0627\u062A\u0635\u0627\u0644 \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A D1", async () => {
    const r = await env.DB.prepare("SELECT 1 AS ok").first();
    if (Number(r?.ok) !== 1) throw new Error("D1");
  });
  await test("\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646 \u0648\u0627\u0644\u062C\u0644\u0633\u0627\u062A", async () => {
    await env.DB.prepare("SELECT (SELECT COUNT(*) FROM users) AS users,(SELECT COUNT(*) FROM sessions) AS sessions").first();
  });
  await test("\u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A", async () => {
    await env.DB.prepare("SELECT (SELECT COUNT(*) FROM verification_requests WHERE status='pending') AS pending,(SELECT COUNT(*) FROM subscriptions WHERE status='active' AND expires_at>?) AS active").bind(Date.now()).first();
  });
  await test("\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u062A\u062D\u0642\u0642 OTP", async () => {
    await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_codes WHERE expires_at>?").bind(Date.now()).first();
  });
  await test("\u0628\u064A\u0627\u0646\u0627\u062A \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646", async () => {
    await env.DB.prepare("SELECT COUNT(*) AS n FROM user_activity").first();
  });
  await test("\u0633\u062C\u0644 \u0639\u0645\u0644\u064A\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", async () => {
    await env.DB.prepare("SELECT COUNT(*) AS n FROM admin_activity").first();
  });
  await test("\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A", async () => {
    await ensurePageViews(env);
    await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views").first();
  });
  await test("\u0633\u062C\u0644 \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062A\u0633\u0627\u0628", async () => {
    await ensureWhatsAppLog(env);
    await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages").first();
  });
  const failures = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first().catch(() => ({ n: 0 }));
  const config = [
    "\u{1F916} \u0645\u0641\u062A\u0627\u062D AI: " + (String(env.GEMINI_API_KEY || "").trim() ? "\u2705 \u0645\u0636\u0628\u0648\u0637" : "\u26A0\uFE0F \u063A\u064A\u0631 \u0645\u0636\u0628\u0648\u0637"),
    "\u{1F4E7} \u062A\u0643\u0627\u0645\u0644 \u0627\u0644\u0628\u0631\u064A\u062F: " + (String(env.GOOGLE_APPS_SCRIPT_URL || "").trim() ? "\u2705 \u0645\u0636\u0628\u0648\u0637" : "\u26A0\uFE0F \u0631\u0627\u0628\u0637 Apps Script \u063A\u064A\u0631 \u0645\u0636\u0628\u0648\u0637"),
    "\u{1F4F1} \u062A\u0643\u0627\u0645\u0644 WhatsApp: " + (String(env.WA_BOT_TOKEN || "").trim() ? "\u2705 \u0628\u0648\u062A \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0636\u0628\u0648\u0637" : "\u26A0\uFE0F \u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0645\u0636\u0628\u0648\u0637\u0629"),
    "\u{1F4E8} Telegram: " + (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID ? "\u2705 \u0645\u0636\u0628\u0648\u0637" : "\u274C \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0646\u0627\u0642\u0635\u0629")
  ];
  const text = [
    "\u{1F9EA} \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0639\u0645\u064A\u0642 \u2014 \u062B\u0627\u0646\u0648\u064A\u0629",
    "",
    ...checks,
    "",
    "\u{1F50C} \u0641\u062D\u0635 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
    ...config,
    "",
    "\u{1F4C9} \u0641\u0634\u0644 \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629: " + Number(failures?.n || 0),
    "\u{1F550} \u0648\u0642\u062A \u0627\u0644\u0641\u062D\u0635: " + (/* @__PURE__ */ new Date()).toLocaleString("ar-EG"),
    "",
    "\u2139\uFE0F \u0627\u0644\u0641\u062D\u0635 \u0644\u0627 \u064A\u0631\u0633\u0644 \u0631\u0633\u0627\u0626\u0644 \u0644\u0644\u0639\u0645\u0644\u0627\u0621 \u0648\u0644\u0627 \u064A\u063A\u064A\u0651\u0631 \u062D\u0633\u0627\u0628\u0627\u062A\u0647\u0645."
  ].join("\n");
  await adminLog(env, chatId, "RUN_DIAGNOSTICS");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F504} \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0641\u062D\u0635", callback_data: "dash_diagnostics" }],
    [{ text: "\u{1F6A8} \u0627\u0644\u062A\u0646\u0628\u064A\u0647\u0627\u062A", callback_data: "dash_alerts" }, { text: "\u{1FA7A} \u062D\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645", callback_data: "dash_system" }],
    [{ text: "\u26A1 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }, { text: "\u{1F39B}\uFE0F \u0627\u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramDiagnostics, "sendTelegramDiagnostics");
__name2(sendTelegramDiagnostics, "sendTelegramDiagnostics");
async function handleTelegramNaturalCommand(env, chatId, raw) {
  const t = raw.toLowerCase().replace(/[أإآ]/g, "\u0627").replace(/[ًٌٍَُِّْـ]/g, "").replace(/[؟?!.,،]/g, " ").replace(/\s+/g, " ").trim();
  if (/^(افحص النظام|شخص الموقع|اعمل تشخيص|اختبر الخدمات|التشخيص العميق)$/.test(t)) {
    await sendTelegramDiagnostics(env, chatId);
    return true;
  }
  if (/^(هات التقرير|تقرير شامل|احصائيات الموقع|كام مستخدم|كم مستخدم)$/.test(t)) {
    await sendTelegramAdminReport(env, chatId);
    return true;
  }
  if (/^(هات التنبيهات|افحص التنبيهات|في مشاكل|ايه المشاكل)$/.test(t)) {
    await sendTelegramAlerts(env, chatId);
    return true;
  }
  if (/^(طلبات التوثيق|افتح التوثيق|طلبات الاشتراك)$/.test(t)) {
    await sendTelegramVerifications(env, chatId);
    return true;
  }
  if (/^(مركز القيادة|افتح مركز القيادة|القيادة)$/.test(t)) {
    await sendTelegramCommandCenter(env, chatId);
    return true;
  }
  if (/^(شغل الصيانة|فعل الصيانة|دخل الموقع صيانة)$/.test(t)) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u062A\u0623\u0643\u064A\u062F \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0635\u064A\u0627\u0646\u0629\n\u0647\u064A\u062A\u0645 \u0645\u0646\u0639 \u0623\u063A\u0644\u0628 \u0627\u0644\u0632\u0648\u0627\u0631 \u0645\u0646 \u0627\u0633\u062A\u062E\u062F\u0627\u0645 \u0627\u0644\u0645\u0648\u0642\u0639 \u0644\u062D\u062F \u0645\u0627 \u062A\u0648\u0642\u0641\u0647\u0627. \u0645\u062A\u0623\u0643\u062F\u061F", reply_markup: { inline_keyboard: [
      [{ text: "\u{1F534} \u0623\u064A\u0648\u0647\u060C \u0641\u0639\u0651\u0644 \u0627\u0644\u0635\u064A\u0627\u0646\u0629", callback_data: "admin_nl_maintenance_on" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_home" }]
    ] } });
    return true;
  }
  if (/^(وقف الصيانة|الغ الصيانة|الغ وضع الصيانة|اقفل وضع الصيانة|اخرج من الصيانة)$/.test(t)) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F7E2} \u062A\u0623\u0643\u064A\u062F \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0648\u0625\u0631\u062C\u0627\u0639 \u0627\u0644\u0645\u0648\u0642\u0639 \u0644\u0644\u0639\u0645\u0644\u061F", reply_markup: { inline_keyboard: [
      [{ text: "\u{1F7E2} \u0623\u064A\u0648\u0647\u060C \u0623\u0648\u0642\u0641 \u0627\u0644\u0635\u064A\u0627\u0646\u0629", callback_data: "admin_nl_maintenance_off" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_home" }]
    ] } });
    return true;
  }
  const search = raw.match(/^(?:دور على|ابحث عن|هات حساب|افتح حساب)\s+(.+)$/i);
  if (search?.[1]?.trim()) {
    await sendTelegramUserSearch(env, chatId, search[1].trim());
    return true;
  }
  return false;
}
__name(handleTelegramNaturalCommand, "handleTelegramNaturalCommand");
__name2(handleTelegramNaturalCommand, "handleTelegramNaturalCommand");
async function sendTelegramCampaigns(env, chatId) {
  const wa = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE created_at>=?").bind(Date.now() - 864e5).first().catch(() => ({ n: 0 }));
  const email = await env.DB.prepare("SELECT COUNT(*) AS n FROM admin_activity WHERE action='EMAIL_BROADCAST' AND created_at>=?").bind(Date.now() - 864e5).first();
  const text = [
    "\u{1F4E2} Campaign Center",
    "",
    "\u{1F4F1} \u062D\u0645\u0644\u0627\u062A \u0648\u0627\u062A\u0633\u0627\u0628 \u0622\u062E\u0631 24\u0633: " + Number(wa?.n || 0),
    "\u{1F4E7} \u062D\u0645\u0644\u0627\u062A Gmail \u0622\u062E\u0631 24\u0633: " + Number(email?.n || 0),
    "",
    "\u0627\u062E\u062A\u0627\u0631 \u0642\u0646\u0627\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644:"
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F4F1} \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628", callback_data: "dash_broadcast" }],
    [{ text: "\u{1F4E7} \u0625\u0631\u0633\u0627\u0644 Gmail", callback_data: "dash_email_broadcast" }],
    [{ text: "\u{1F4E2} \u0625\u0639\u0644\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u0648\u0642\u0639", callback_data: "admin_announcements" }],
    [{ text: "\u2B05\uFE0F \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }]
  ] } });
}
__name(sendTelegramCampaigns, "sendTelegramCampaigns");
__name2(sendTelegramCampaigns, "sendTelegramCampaigns");
async function ensureGlobalLectures(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS global_lectures (id TEXT PRIMARY KEY,title TEXT NOT NULL,subject_name TEXT NOT NULL,url TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',kind TEXT NOT NULL DEFAULT 'link',enabled INTEGER NOT NULL DEFAULT 1,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_global_lectures_subject ON global_lectures(subject_name,enabled)").run();
}
__name(ensureGlobalLectures, "ensureGlobalLectures");
__name2(ensureGlobalLectures, "ensureGlobalLectures");
async function getGlobalLectures(env) {
  await ensureGlobalLectures(env);
  const rows = await env.DB.prepare("SELECT id,title,subject_name,url,description,kind,created_at,updated_at FROM global_lectures WHERE enabled=1 ORDER BY subject_name ASC,created_at DESC").all();
  return rows.results || [];
}
__name(getGlobalLectures, "getGlobalLectures");
__name2(getGlobalLectures, "getGlobalLectures");
async function sendTelegramGlobalLectures(env, chatId) {
  const rows = await env.DB.prepare("SELECT id,title,subject_name,url,description,created_at FROM global_lectures WHERE enabled=1 ORDER BY subject_name ASC,created_at DESC").all();
  const items = rows.results || [];
  const lines = items.map((x, i) => i + 1 + ". \u{1F4DA} " + String(x.title) + "\n   \u0627\u0644\u0645\u0627\u062F\u0629: " + String(x.subject_name) + "\n   \u{1F517} " + String(x.url));
  const buttons = items.slice(0, 20).map((x) => [{ text: "\u{1F5D1}\uFE0F \u062D\u0630\u0641: " + String(x.title).slice(0, 25), callback_data: "global_lecture_delete:" + String(x.id) }]);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F4DA} \u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A \u0627\u0644\u0639\u0627\u0645\u0629", "", "\u0647\u0630\u0647 \u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u062B\u0627\u0628\u062A\u0629 \u0648\u062A\u0638\u0647\u0631 \u0644\u0643\u0644 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646.", "", ...lines.length ? lines : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0635\u0627\u062F\u0631 \u0639\u0627\u0645\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."]].join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u2795 \u0625\u0636\u0627\u0641\u0629 \u0645\u0635\u062F\u0631", callback_data: "global_lecture_add" }], ...buttons, [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(sendTelegramGlobalLectures, "sendTelegramGlobalLectures");
__name2(sendTelegramGlobalLectures, "sendTelegramGlobalLectures");
async function createGlobalLecture(env, chatId, payload) {
  await ensureGlobalLectures(env);
  const title = String(payload?.title || "").trim().slice(0, 160);
  const subject = String(payload?.subject_name || "").trim().slice(0, 100);
  const url = String(payload?.url || "").trim().slice(0, 1e3);
  if (!title || !subject || !/^https?:\/\//i.test(url)) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629 \u0623\u0648 \u0627\u0644\u0631\u0627\u0628\u0637 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D." });
    return;
  }
  const now = Date.now();
  await env.DB.prepare("INSERT INTO global_lectures(id,title,subject_name,url,description,kind,enabled,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(randomHex(16), title, subject, url, "", "link", 1, now, now).run();
  await clearTelegramAdminMode(env, chatId);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0639\u0627\u0645.\n\n\u{1F4DA} " + title + "\n\u{1F4D6} \u0627\u0644\u0645\u0627\u062F\u0629: " + subject + "\n\u{1F517} " + url + "\n\n\u0633\u064A\u0638\u0647\u0631 \u0627\u0644\u0622\u0646 \u0644\u0643\u0644 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646 \u062F\u0627\u062E\u0644 \u0642\u0633\u0645 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A.", reply_markup: { inline_keyboard: [[{ text: "\u{1F4DA} \u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A", callback_data: "dash_global_lectures" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(createGlobalLecture, "createGlobalLecture");
__name2(createGlobalLecture, "createGlobalLecture");
async function ensureGlobalNotifications(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS global_notifications (id TEXT PRIMARY KEY,title TEXT NOT NULL,message TEXT NOT NULL,type TEXT NOT NULL DEFAULT 'info',enabled INTEGER NOT NULL DEFAULT 1,expires_at INTEGER,created_at INTEGER NOT NULL)").run();
}
__name(ensureGlobalNotifications, "ensureGlobalNotifications");
__name2(ensureGlobalNotifications, "ensureGlobalNotifications");
async function sendTelegramGlobalNotifications(env, chatId) {
  await ensureGlobalNotifications(env);
  await ensurePushSubscriptions(env);
  const devices = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions").first();
  const rows = await env.DB.prepare("SELECT id,title,message,type,created_at FROM global_notifications ORDER BY created_at DESC LIMIT 10").all();
  const items = rows.results || [];
  const lines = items.map((x, i) => {
    const icon = x.type === "urgent" ? "\u{1F6A8}" : x.type === "success" ? "\u2705" : x.type === "warning" ? "\u26A0\uFE0F" : "\u{1F4E2}";
    return i + 1 + ". " + icon + " " + String(x.title) + "\n   " + String(x.message).slice(0, 220);
  });
  const text = [
    "\u{1F4F2} \u0645\u0631\u0643\u0632 \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u062C\u0647\u0632\u0629",
    "",
    "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0647\u0646\u0627 Push \u062D\u0642\u064A\u0642\u064A\u0629 \u0648\u062A\u0648\u0635\u0644 \u0644\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0648\u0627\u0644\u062A\u0627\u0628\u0644\u062A \u0648\u0627\u0644\u0643\u0645\u0628\u064A\u0648\u062A\u0631 \u0628\u0639\u062F \u062A\u0641\u0639\u064A\u0644\u0647\u0627 \u0645\u0646 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645.",
    "",
    "\u{1F4F1} \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u0641\u0639\u0651\u0644\u0629: " + Number(devices?.n || 0).toLocaleString("ar-EG"),
    "",
    lines.length ? "\u{1F550} \u0622\u062E\u0631 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A:" : "\u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0645\u0631\u0633\u0644\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646.",
    ...lines
  ].join("\n");
  const keyboard = [
    [{ text: "\u2795 \u0625\u0631\u0633\u0627\u0644 Push \u062C\u062F\u064A\u062F", callback_data: "global_notification_add" }],
    [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B", callback_data: "dash_global_notifications" }],
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ];
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: keyboard } });
}
__name(sendTelegramGlobalNotifications, "sendTelegramGlobalNotifications");
__name2(sendTelegramGlobalNotifications, "sendTelegramGlobalNotifications");
async function createGlobalNotification(env, chatId, payload) {
  const title = String(payload?.title || "").trim().slice(0, 140);
  const message2 = String(payload?.message || "").trim().slice(0, 2e3);
  const type = "info";
  if (!title || !message2) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u0648\u0646\u0635\u0647 \u0645\u0637\u0644\u0648\u0628\u0627\u0646." });
    return;
  }
  await clearTelegramAdminMode(env, chatId);
  try {
    const result = await broadcastWebPush(env, title, message2, String(payload?.url || "/"));
    const now = Date.now();
    await ensureGlobalNotifications(env);
    await env.DB.prepare("INSERT INTO global_notifications(id,title,message,type,enabled,expires_at,created_at) VALUES(?,?,?,?,?,?,?)").bind(randomHex(16), title, message2, type, 1, null, now).run();
    await adminLog(env, chatId, "PUSH_BROADCAST", "all", title + " \u2014 " + message2);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: [
      "\u{1F4F2} \u062A\u0645 \u062A\u0646\u0641\u064A\u0630 \u0625\u0634\u0639\u0627\u0631 Push",
      "",
      "\u{1F4E2} " + title,
      "\u{1F465} \u0627\u0644\u0623\u062C\u0647\u0632\u0629 \u0627\u0644\u0645\u0633\u062A\u0647\u062F\u0641\u0629: " + result.total,
      "\u2705 \u0648\u0635\u0644 \u0644\u0645\u0632\u0648\u062F \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A: " + result.sent,
      "\u274C \u0641\u0634\u0644: " + result.failed,
      "\u{1F9F9} \u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0645\u0646\u062A\u0647\u064A\u0629 \u062D\u064F\u0630\u0641\u062A: " + result.removed,
      result.errors.length ? "\n\u26A0\uFE0F \u0623\u0645\u062B\u0644\u0629 \u0623\u062E\u0637\u0627\u0621:\n" + result.errors.join("\n") : ""
    ].join("\n"), reply_markup: { inline_keyboard: [
      [{ text: "\u{1F4F2} \u0645\u0631\u0643\u0632 \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0627\u0644\u0623\u062C\u0647\u0632\u0629", callback_data: "dash_global_notifications" }],
      [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
    ] } });
  } catch (e) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 Push:\n\n" + (e instanceof Error ? e.message : String(e)).slice(0, 700), reply_markup: { inline_keyboard: [
      [{ text: "\u{1F4F2} \u0645\u0631\u0643\u0632 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A", callback_data: "dash_global_notifications" }],
      [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
    ] } });
  }
}
__name(createGlobalNotification, "createGlobalNotification");
__name2(createGlobalNotification, "createGlobalNotification");
async function sendTelegramCommunityPosts(env, chatId) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  const rows = await env.DB.prepare("SELECT p.id,p.title,p.created_at FROM community_posts p JOIN users u ON u.id=p.user_id WHERE p.deleted_at IS NULL AND u.role='owner' ORDER BY p.created_at DESC LIMIT 8").all();
  const items = rows.results || [];
  const text = ["\u{1F4F0} \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0625\u062F\u0627\u0631\u0629 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629", "", "\u0627\u0646\u0634\u0631 \u0645\u0646\u0634\u0648\u0631\u064B\u0627 \u0631\u0633\u0645\u064A\u064B\u0627 \u064A\u0638\u0647\u0631 \u062F\u0627\u062E\u0644 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0628\u0627\u0633\u0645 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0648\u0628\u062A\u0645\u064A\u064A\u0632 \u0628\u0635\u0631\u064A \u062E\u0627\u0635.", "", "\u{1F4CC} \u0622\u062E\u0631 \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629:", ...items.length ? items.map((p, i) => i + 1 + ". " + String(p.title).slice(0, 100) + " \xB7 " + adminFormatDate(p.created_at)) : ["\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0631\u0633\u0645\u064A\u0629."]].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u270D\uFE0F \u0625\u0646\u0634\u0627\u0621 \u0645\u0646\u0634\u0648\u0631 \u0631\u0633\u0645\u064A", callback_data: "community_post_add" }],
    [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B", callback_data: "dash_community_posts" }],
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramCommunityPosts, "sendTelegramCommunityPosts");
__name2(sendTelegramCommunityPosts, "sendTelegramCommunityPosts");
async function publishTelegramCommunityPost(env, chatId, payload) {
  const title = String(payload?.title || "").trim().slice(0, 120);
  const content = String(payload?.content || "").trim().slice(0, 4e3);
  if (title.length < 2 || content.length < 3) {
    await clearTelegramAdminMode(env, chatId);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644. \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F.", reply_markup: { inline_keyboard: [[{ text: "\u{1F4F0} \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_posts" }]] } });
    return;
  }
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  const owner = await env.DB.prepare("SELECT id FROM users WHERE role='owner' ORDER BY created_at ASC LIMIT 1").first();
  if (!owner?.id) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0645\u0634 \u0644\u0627\u0642\u064A \u062D\u0633\u0627\u0628 \u0645\u0627\u0644\u0643 \u0627\u0644\u0645\u0646\u0635\u0629 \u0641\u064A \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0641\u0645\u0627 \u0646\u0634\u0631\u062A\u0634 \u0623\u064A \u062D\u0627\u062C\u0629." });
    return;
  }
  const id = crypto.randomUUID(), now = Date.now();
  await env.DB.prepare("INSERT INTO community_posts(id,user_id,subject,kind,title,content,created_at) VALUES(?,?,?,?,?,?,?)").bind(id, String(owner.id), "\u0639\u0627\u0645", "discussion", title, content, now).run();
  await recordAdminUndo(env, chatId, "DELETE_COMMUNITY_POST", id, { title });
  await clearTelegramAdminMode(env, chatId);
  await adminLog(env, chatId, "COMMUNITY_ADMIN_POST", id, title);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u062A\u0646\u0634\u0631 \u0645\u0646\u0634\u0648\u0631 \u0625\u062F\u0627\u0631\u0629 \u062B\u0627\u0646\u0648\u064A\u0629 \u0628\u0646\u062C\u0627\u062D \u062F\u0627\u062E\u0644 \u0645\u062C\u062A\u0645\u0639 \u0627\u0644\u0645\u0648\u0642\u0639.\n\n\u{1F4F0} " + title + "\n\n\u0647\u064A\u0638\u0647\u0631 \u0628\u0627\u0633\u0645 \xAB\u0625\u062F\u0627\u0631\u0629 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629\xBB \u0648\u0628\u0634\u0643\u0644 \u0631\u0633\u0645\u064A \u0645\u0645\u064A\u0632.", reply_markup: { inline_keyboard: [
    [{ text: "\u{1F4F0} \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_posts" }],
    [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(publishTelegramCommunityPost, "publishTelegramCommunityPost");
__name2(publishTelegramCommunityPost, "publishTelegramCommunityPost");
async function ensureCompetitionTables(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_competitions (id TEXT PRIMARY KEY,title TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',kind TEXT NOT NULL DEFAULT 'curriculum',subject TEXT NOT NULL DEFAULT '',status TEXT NOT NULL DEFAULT 'draft',duration_seconds INTEGER NOT NULL DEFAULT 0,points INTEGER NOT NULL DEFAULT 100,questions_json TEXT NOT NULL DEFAULT '[]',created_at INTEGER NOT NULL,starts_at INTEGER,ends_at INTEGER)").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_competition_attempts (id TEXT PRIMARY KEY,competition_id TEXT NOT NULL,user_id TEXT NOT NULL,score INTEGER NOT NULL,total INTEGER NOT NULL,points INTEGER NOT NULL DEFAULT 0,answers_json TEXT NOT NULL DEFAULT '{}',created_at INTEGER NOT NULL,UNIQUE(competition_id,user_id))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS site_competition_sessions (id TEXT PRIMARY KEY,competition_id TEXT NOT NULL,user_id TEXT NOT NULL,questions_json TEXT NOT NULL,expires_at INTEGER NOT NULL,created_at INTEGER NOT NULL,UNIQUE(competition_id,user_id))").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_competitions_status ON site_competitions(status,created_at)").run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_competition_attempts_competition ON site_competition_attempts(competition_id,created_at)").run();
  try {
    await env.DB.prepare("ALTER TABLE site_competitions ADD COLUMN winner_user_id TEXT").run();
  } catch {
  }
  try {
    await env.DB.prepare("ALTER TABLE site_competitions ADD COLUMN winner_drawn_at INTEGER").run();
  } catch {
  }
}
__name(ensureCompetitionTables, "ensureCompetitionTables");
__name2(ensureCompetitionTables, "ensureCompetitionTables");
async function sendTelegramCompetitions(env, chatId) {
  await ensureCompetitionTables(env);
  const rows = await env.DB.prepare("SELECT c.id,c.title,c.status,c.kind,(SELECT COUNT(*) FROM site_competition_attempts a WHERE a.competition_id=c.id) AS participants,(SELECT COUNT(*) FROM json_each(c.questions_json)) AS questions FROM site_competitions c ORDER BY c.created_at DESC LIMIT 12").all();
  const list = rows.results || [];
  const text = ["\u{1F3C6} \u0625\u062F\u0627\u0631\u0629 \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u062B\u0627\u0646\u0648\u064A\u0629", "", "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0627\u062A: " + list.length, ...list.map((c) => "\u2022 " + String(c.title) + " \u2014 " + String(c.status) + " | \u0623\u0633\u0626\u0644\u0629: " + Number(c.questions || 0) + " | \u0645\u0634\u0627\u0631\u0643\u0648\u0646: " + Number(c.participants || 0)), "", "\u0625\u0646\u0634\u0627\u0621 \u0645\u0633\u0627\u0628\u0642\u0629: \u0627\u0636\u063A\u0637 \u0627\u0644\u0632\u0631 \u062B\u0645 \u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0647\u0627. \u0628\u0639\u062F \u0630\u0644\u0643 \u0623\u0631\u0633\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0628\u0635\u064A\u063A\u0629 \u0627\u0644\u0633\u0624\u0627\u0644 | \u0627\u062E\u062A\u064A\u0627\u0631 1 | \u0627\u062E\u062A\u064A\u0627\u0631 2 | \u0627\u062E\u062A\u064A\u0627\u0631 3 | \u0627\u062E\u062A\u064A\u0627\u0631 4 | \u0631\u0642\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 (1-4)."].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    [{ text: "\u2795 \u0625\u0646\u0634\u0627\u0621 \u0645\u0633\u0627\u0628\u0642\u0629", callback_data: "competition_create" }],
    ...list.map((c) => [{ text: (c.status === "published" ? "\u{1F7E2} " : "\u{1F4DD} ") + String(c.title).slice(0, 35), callback_data: "competition_view:" + String(c.id) }]),
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramCompetitions, "sendTelegramCompetitions");
__name2(sendTelegramCompetitions, "sendTelegramCompetitions");
async function sendTelegramCompetitionDetails(env, chatId, id) {
  await ensureCompetitionTables(env);
  const c = await env.DB.prepare("SELECT * FROM site_competitions WHERE id=?").bind(id).first();
  if (!c) {
    await sendTelegramCompetitions(env, chatId);
    return;
  }
  let qs = [];
  try {
    qs = JSON.parse(c.questions_json || "[]");
  } catch {
  }
  const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_competition_attempts WHERE competition_id=?").bind(id).first();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F3C6} " + String(c.title) + "\n\n\u0627\u0644\u062D\u0627\u0644\u0629: " + String(c.status) + "\n\u0627\u0644\u0646\u0648\u0639: " + String(c.kind) + "\n\u0627\u0644\u0623\u0633\u0626\u0644\u0629: " + qs.length + "\n\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0627\u062A \u0627\u0644\u0645\u0643\u062A\u0645\u0644\u0629: " + Number(n?.n || 0) + "\n\u0627\u0644\u0646\u0642\u0627\u0637: " + Number(c.points || 100), reply_markup: { inline_keyboard: [
    [{ text: "\u2795 \u0625\u0636\u0627\u0641\u0629 \u0633\u0624\u0627\u0644", callback_data: "competition_add_question:" + id }],
    [{ text: c.status === "published" ? "\u23F8 \u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0646\u0634\u0631" : "\u{1F680} \u0646\u0634\u0631 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629", callback_data: "competition_publish:" + id }],
    [{ text: "\u{1F3B2} \u0633\u062D\u0628 \u0641\u0627\u0626\u0632 \u0639\u0634\u0648\u0627\u0626\u064A", callback_data: "competition_draw:" + id }],
    [{ text: "\u2B05\uFE0F \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", callback_data: "dash_competitions" }]
  ] } });
}
__name(sendTelegramCompetitionDetails, "sendTelegramCompetitionDetails");
__name2(sendTelegramCompetitionDetails, "sendTelegramCompetitionDetails");
async function createTelegramCompetition(env, chatId, title, kind = "curriculum") {
  await ensureCompetitionTables(env);
  const id = randomHex(12), now = Date.now();
  await env.DB.prepare("INSERT INTO site_competitions(id,title,description,kind,subject,status,duration_seconds,points,questions_json,created_at) VALUES(?,?,?,?,'\u0639\u0627\u0645','draft',600,100,'[]',?)").bind(id, title.slice(0, 100), "\u0645\u0633\u0627\u0628\u0642\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u062B\u0627\u0646\u0648\u064A\u0629", kind, now).run();
  await setTelegramAdminMode(env, chatId, "competition_question", { competitionId: id });
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u062A\u0639\u0645\u0644\u062A \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629: " + title + "\n\n\u0623\u0631\u0633\u0644 \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0627\u0644\u0634\u0643\u0644 \u062F\u0647 \u0641\u064A \u0631\u0633\u0627\u0644\u0629 \u0648\u0627\u062D\u062F\u0629:\n\u0627\u0644\u0633\u0624\u0627\u0644 | \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0623\u0648\u0644 | \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062B\u0627\u0646\u064A | \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u062B\u0627\u0644\u062B | \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0631\u0627\u0628\u0639 | \u0631\u0642\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629\n\n\u0645\u062B\u0627\u0644 \u0644\u0644\u062A\u0646\u0633\u064A\u0642 \u0641\u0642\u0637: \u0645\u0627 \u0646\u0627\u062A\u062C 2+2\u061F | 3 | 4 | 5 | 6 | 2\n\n\u062A\u0642\u062F\u0631 \u062A\u0628\u0639\u062A \u0623\u0643\u062A\u0631 \u0645\u0646 \u0633\u0624\u0627\u0644\u060C \u0648\u0644\u0645\u0627 \u062A\u062E\u0644\u0635 \u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0645\u0646 \u0632\u0631 \xAB\u0645\u0633\u0627\u0628\u0642\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629\xBB \u0648\u0627\u0646\u0634\u0631\u0647\u0627.", reply_markup: { inline_keyboard: [[{ text: "\u{1F3C6} \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629", callback_data: "dash_competitions" }], [{ text: "\u{1F4CC} \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629", callback_data: "competition_view:" + id }]] } });
}
__name(createTelegramCompetition, "createTelegramCompetition");
__name2(createTelegramCompetition, "createTelegramCompetition");
async function addTelegramCompetitionQuestion(env, chatId, id, line) {
  const parts = line.split("|").map((x) => x.trim());
  if (parts.length !== 6 || !parts[0] || parts.slice(1, 5).some((x) => !x) || !/^[1-4]$/.test(parts[5])) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0645\u0634 \u0645\u0636\u0628\u0648\u0637. \u0627\u0628\u0639\u062A 6 \u0623\u062C\u0632\u0627\u0621 \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0639\u0644\u0627\u0645\u0629 |\u060C \u0648\u0622\u062E\u0631 \u062C\u0632\u0621 \u0631\u0642\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 \u0645\u0646 1 \u0625\u0644\u0649 4." });
    return;
  }
  const row = await env.DB.prepare("SELECT questions_json FROM site_competitions WHERE id=?").bind(id).first();
  if (!row) {
    await clearTelegramAdminMode(env, chatId);
    await sendTelegramCompetitions(env, chatId);
    return;
  }
  let qs = [];
  try {
    qs = JSON.parse(row.questions_json || "[]");
  } catch {
  }
  if (qs.length >= 100) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0648\u0635\u0644\u062A \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0644\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649: 100 \u0633\u0624\u0627\u0644." });
    return;
  }
  qs.push({ id: randomHex(8), question: parts[0].slice(0, 500), options: parts.slice(1, 5).map((x) => x.slice(0, 300)), correctIndex: Number(parts[5]) - 1 });
  await env.DB.prepare("UPDATE site_competitions SET questions_json=? WHERE id=?").bind(JSON.stringify(qs), id).run();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0633\u0624\u0627\u0644 \u0631\u0642\u0645 " + qs.length + ". \u0627\u0628\u0639\u062A \u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u062A\u0627\u0644\u064A \u0628\u0646\u0641\u0633 \u0627\u0644\u062A\u0646\u0633\u064A\u0642 \u0623\u0648 \u0627\u0636\u063A\u0637 \xAB\u0627\u0646\u062A\u0647\u064A\u062A\xBB \u0644\u0641\u062A\u062D \u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u{1F3C1} \u0627\u0646\u062A\u0647\u064A\u062A \u0645\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629", callback_data: "competition_view:" + id }], [{ text: "\u2795 \u0633\u0624\u0627\u0644 \u0622\u062E\u0631", callback_data: "competition_add_question:" + id }]] } });
}
__name(addTelegramCompetitionQuestion, "addTelegramCompetitionQuestion");
__name2(addTelegramCompetitionQuestion, "addTelegramCompetitionQuestion");
async function drawTelegramCompetitionWinner(env, chatId, id) {
  await ensureCompetitionTables(env);
  const c = await env.DB.prepare("SELECT id,title,winner_user_id,winner_drawn_at FROM site_competitions WHERE id=?").bind(id).first();
  if (!c) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629." });
    return;
  }
  let winner = null;
  if (c.winner_user_id) {
    winner = await env.DB.prepare("SELECT u.id,u.name,u.email,a.score,a.total,a.points FROM users u JOIN site_competition_attempts a ON a.user_id=u.id WHERE a.competition_id=? AND u.id=?").bind(id, String(c.winner_user_id)).first();
    if (!winner) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0641\u064A\u0647 \u0641\u0627\u0626\u0632 \u0645\u062D\u0641\u0648\u0638 \u0644\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0644\u0643\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0634\u0627\u0631\u0643\u062A\u0647 \u0645\u0634 \u0645\u062A\u0627\u062D\u0629. \u0631\u0627\u062C\u0639 \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0642\u0628\u0644 \u0623\u064A \u0633\u062D\u0628 \u062C\u062F\u064A\u062F." });
      return;
    }
    const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_competition_attempts WHERE competition_id=?").bind(id).first();
    await sendCompetitionWinnerResult(env, chatId, id, c, winner, Number(count?.n || 0), true);
    return;
  }
  const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,a.score,a.total,a.points,a.created_at FROM site_competition_attempts a JOIN users u ON u.id=a.user_id WHERE a.competition_id=? ORDER BY a.created_at").bind(id).all();
  const all = rows.results || [];
  if (!all.length) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0644\u0633\u0647 \u0645\u0641\u064A\u0634 \u0645\u0634\u0627\u0631\u0643\u0627\u062A \u0645\u0643\u062A\u0645\u0644\u0629 \u0644\u0644\u0633\u062D\u0628 \u062F\u0647.", reply_markup: { inline_keyboard: [[{ text: "\u2B05\uFE0F \u0631\u062C\u0648\u0639 \u0644\u0644\u0645\u0633\u0627\u0628\u0642\u0629", callback_data: "competition_view:" + id }]] } });
    return;
  }
  winner = all[Math.floor(Math.random() * all.length)];
  const now = Date.now();
  await env.DB.prepare("UPDATE site_competitions SET winner_user_id=?,winner_drawn_at=? WHERE id=? AND winner_user_id IS NULL").bind(String(winner.id), now, id).run();
  const saved = await env.DB.prepare("SELECT winner_user_id FROM site_competitions WHERE id=?").bind(id).first();
  if (String(saved?.winner_user_id || "") !== String(winner.id)) {
    winner = await env.DB.prepare("SELECT u.id,u.name,u.email,a.score,a.total,a.points FROM users u JOIN site_competition_attempts a ON a.user_id=u.id WHERE a.competition_id=? AND u.id=?").bind(id, String(saved?.winner_user_id || "")).first();
    if (!winner) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u062A\u0639\u0630\u0631 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0641\u0627\u0626\u0632 \u0627\u0644\u0645\u062D\u0641\u0648\u0638. \u0631\u0627\u062C\u0639 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629." });
      return;
    }
  }
  await ensureBridgeTools(env);
  const existingAward = await env.DB.prepare("SELECT id,status FROM verification_requests WHERE user_id=? AND receipt_file_id=? LIMIT 1").bind(String(winner.id), "competition_award:" + id).first();
  let requestId = String(existingAward?.id || "");
  if (!requestId) {
    requestId = randomHex(12);
    await env.DB.prepare("INSERT INTO verification_requests(id,user_id,status,transfer_phone,receipt_file_id,created_at) VALUES(?,?,'pending',?,?,?)").bind(requestId, String(winner.id), "\u062C\u0627\u0626\u0632\u0629 \u0645\u0633\u0627\u0628\u0642\u0629 \u062B\u0627\u0646\u0648\u064A\u0629", "competition_award:" + id, now).run();
  }
  await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), String(winner.id), "\u{1F389} \u0645\u0628\u0631\u0648\u0643! \u0623\u0646\u062A \u0627\u0644\u0641\u0627\u0626\u0632 \u0641\u064A \u0645\u0633\u0627\u0628\u0642\u0629 \xAB" + String(c.title || "\u062B\u0627\u0646\u0648\u064A\u0629") + "\xBB \u0639\u0644\u0649 \u0645\u0646\u0635\u0629 \u062B\u0627\u0646\u0648\u064A\u0629. \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0624\u0642\u062A\u0629 \u0645\u062D\u062A\u0627\u062C\u0629 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0642\u0628\u0644 \u062A\u0641\u0639\u064A\u0644\u0647\u0627. \u0647\u064A\u0648\u0635\u0644\u0643 \u0625\u0634\u0639\u0627\u0631 \u0644\u0645\u0627 \u064A\u062A\u0645 \u0627\u0639\u062A\u0645\u0627\u062F \u0627\u0644\u0637\u0644\u0628. \u062A\u0642\u062F\u0631 \u062A\u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0646 \u0642\u0633\u0645 \u0627\u0644\u062F\u0639\u0645.", now).run();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F7E1} \u0637\u0644\u0628 \u0645\u0631\u0627\u062C\u0639\u0629 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642\n\n\u{1F464} \u0627\u0644\u0641\u0627\u0626\u0632: " + String(winner.name || "\u0637\u0627\u0644\u0628") + "\n\u2709\uFE0F " + String(winner.email || "\u2014") + "\n\u{1F3C6} \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629: " + String(c.title || "\u0645\u0633\u0627\u0628\u0642\u0629") + "\n\u{1F194} \u0637\u0644\u0628 \u0627\u0644\u062A\u0648\u062B\u064A\u0642: " + requestId + "\n\n\u0631\u0627\u062C\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0627\u0626\u0632 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0645\u062F\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0624\u0642\u062A \u0623\u0648 \u0627\u0631\u0641\u0636 \u0627\u0644\u0637\u0644\u0628.", reply_markup: { inline_keyboard: [
    [{ text: "\u2705 \u0627\u0639\u062A\u0645\u0627\u062F \u062A\u0648\u062B\u064A\u0642 30 \u064A\u0648\u0645", callback_data: "competition_award_approve:1:" + requestId }],
    [{ text: "\u2705 \u0627\u0639\u062A\u0645\u0627\u062F \u062A\u0648\u062B\u064A\u0642 90 \u064A\u0648\u0645", callback_data: "competition_award_approve:3:" + requestId }],
    [{ text: "\u274C \u0631\u0641\u0636 \u0637\u0644\u0628 \u0627\u0644\u062C\u0627\u0626\u0632\u0629", callback_data: "competition_award_reject:" + requestId }],
    [{ text: "\u{1F4AC} \u0645\u0631\u0627\u0633\u0644\u0629 \u0627\u0644\u0641\u0627\u0626\u0632", callback_data: "bridge_message_reply:" + String(winner.id) }]
  ] } });
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
  const owner = await env.DB.prepare("SELECT id FROM users WHERE role='owner' ORDER BY created_at ASC LIMIT 1").first();
  if (owner?.id) {
    await env.DB.prepare("INSERT INTO community_posts(id,user_id,subject,kind,title,content,created_at) VALUES(?,?,?,'discussion',?,?,?)").bind(crypto.randomUUID(), String(owner.id), "\u0639\u0627\u0645", "\u{1F3C6} \u0641\u0627\u0626\u0632 \u0645\u0633\u0627\u0628\u0642\u0629 \u062B\u0627\u0646\u0648\u064A\u0629: " + String(winner.name || "\u0637\u0627\u0644\u0628"), "\u0646\u0628\u0627\u0631\u0643 \u0644\u0644\u0637\u0627\u0644\u0628 " + String(winner.name || "\u0627\u0644\u0641\u0627\u0626\u0632") + " \u0641\u0648\u0632\u0647 \u0641\u064A \u0645\u0633\u0627\u0628\u0642\u0629 \xAB" + String(c.title || "\u062B\u0627\u0646\u0648\u064A\u0629") + "\xBB! \u{1F389} \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0624\u0642\u062A\u0629 \u0642\u064A\u062F \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629. \u0634\u0643\u0631\u064B\u0627 \u0644\u0643\u0644 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u064A\u0646\u060C \u0648\u0627\u0646\u062A\u0638\u0631\u0648\u0627 \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u0648\u062C\u0648\u0627\u0626\u0632 \u062C\u062F\u064A\u062F\u0629.", now).run();
  }
  await adminLog(env, chatId, "COMPETITION_RANDOM_DRAW", id, String(winner.email || ""));
  await sendCompetitionWinnerResult(env, chatId, id, c, winner, all.length, false);
}
__name(drawTelegramCompetitionWinner, "drawTelegramCompetitionWinner");
__name2(drawTelegramCompetitionWinner, "drawTelegramCompetitionWinner");
async function sendCompetitionWinnerResult(env, chatId, id, c, winner, participants, alreadyDrawn) {
  await telegramCall(env, "sendMessage", {
    chat_id: chatId,
    text: (alreadyDrawn ? "\u{1F3C6} \u0627\u0644\u0641\u0627\u0626\u0632 \u0627\u0644\u0645\u062D\u0641\u0648\u0638 \u2014 \u0644\u0646 \u064A\u062A\u0645 \u0625\u062C\u0631\u0627\u0621 \u0633\u062D\u0628 \u062C\u062F\u064A\u062F \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627" : "\u{1F389} \u062A\u0645 \u0627\u0644\u0633\u062D\u0628 \u0648\u0625\u0646\u0634\u0627\u0621 \u0637\u0644\u0628 \u0645\u0631\u0627\u062C\u0639\u0629 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642") + "\n\n\u{1F3C6} \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629: " + String(c.title || "\u0645\u0633\u0627\u0628\u0642\u0629") + "\n\u{1F451} \u0627\u0644\u0641\u0627\u0626\u0632: " + String(winner.name || "\u0637\u0627\u0644\u0628") + "\n\u{1F4E7} \u0627\u0644\u0628\u0631\u064A\u062F (\u0644\u0644\u0625\u062F\u0627\u0631\u0629 \u0641\u0642\u0637): " + String(winner.email || "\u2014") + "\n\u{1F4CA} \u0646\u062A\u064A\u062C\u062A\u0647: " + Number(winner.score || 0) + "/" + Number(winner.total || 0) + "\n\u{1F465} \u0639\u062F\u062F \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u064A\u0646: " + participants + (alreadyDrawn ? "" : "\n\n\u{1F7E1} \u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629\u060C \u0648\u0644\u0645 \u064A\u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0627\u0644\u0639\u0644\u0627\u0645\u0629 \u0628\u0639\u062F.\n\u{1F4AC} \u062A\u0645 \u0625\u0628\u0644\u0627\u063A \u0627\u0644\u0641\u0627\u0626\u0632 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.\n\u{1F4E2} \u062A\u0645 \u0646\u0634\u0631 \u0625\u0639\u0644\u0627\u0646 \u0639\u0646 \u0627\u0644\u0641\u0648\u0632 \u0641\u064A \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629."),
    reply_markup: { inline_keyboard: [
      [{ text: "\u{1F4AC} \u0645\u0631\u0627\u0633\u0644\u0629 \u0627\u0644\u0641\u0627\u0626\u0632 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639", callback_data: "bridge_message_reply:" + String(winner.id) }],
      [{ text: "\u2B05\uFE0F \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629", callback_data: "competition_view:" + id }]
    ] }
  });
}
__name(sendCompetitionWinnerResult, "sendCompetitionWinnerResult");
__name2(sendCompetitionWinnerResult, "sendCompetitionWinnerResult");
function telegramDashboardKeyboard() {
  return {
    keyboard: [
      [{ text: "\u{1F4CA} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A" }, { text: "\u26A1 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629" }],
      [{ text: "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646" }, { text: "\u{1F4B3} \u0627\u0644\u062A\u0648\u062B\u064A\u0642" }],
      [{ text: "\u{1F3AB} \u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628" }, { text: "\u{1F4AC} \u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0645\u0648\u0642\u0639" }],
      [{ text: "\u{1F7E2} \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646" }, { text: "\u{1F550} \u0622\u062E\u0631 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646" }],
      [{ text: "\u{1F4C8} \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A" }, { text: "\u{1F4CA} \u062A\u062D\u0644\u064A\u0644\u0627\u062A 30 \u064A\u0648\u0645" }],
      [{ text: "\u{1F9E0} \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0623\u0639\u0637\u0627\u0644" }, { text: "\u{1FA7A} \u062D\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645" }],
      [{ text: "\u{1F50E} \u0628\u062D\u062B \u0639\u0646 \u0645\u0633\u062A\u062E\u062F\u0645" }, { text: "\u{1F510} \u0627\u0644\u062F\u062E\u0648\u0644 \u0648 OTP" }],
      [{ text: "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628" }, { text: "\u{1F6E0}\uFE0F \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629" }],
      [{ text: "\u{1F4DA} \u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A" }, { text: "\u{1F3C6} \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u062B\u0627\u0646\u0648\u064A\u0629" }],
      [{ text: "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629" }, { text: "\u{1F4F0} \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639" }],
      [{ text: "\u{1F9E0} \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A" }, { text: "\u{1F3AF} \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u064A\u0648\u0645" }],
      [{ text: "\u{1F4A1} \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u062A\u0637\u0648\u064A\u0631" }, { text: "\u{1F9EA} \u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0646\u0638\u0627\u0645" }],
      [{ text: "\u{1F4E2} \u0645\u0631\u0643\u0632 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A" }, { text: "\u{1F4CA} \u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u062C\u062F\u064A\u062F" }],
      [{ text: "\u{1F4E2} \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628" }, { text: "\u{1F4E7} \u0625\u0631\u0633\u0627\u0644 Gmail" }],
      [{ text: "\u21A9\uFE0F \u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0622\u062E\u0631 \u0639\u0645\u0644\u064A\u0629" }, { text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0644\u0648\u062D\u0629" }]
    ],
    is_persistent: true,
    resize_keyboard: true,
    one_time_keyboard: false,
    input_field_placeholder: "\u0627\u062E\u062A\u0627\u0631 \u0642\u0633\u0645 \u0627\u0644\u0625\u062F\u0627\u0631\u0629\u2026"
  };
}
__name(telegramDashboardKeyboard, "telegramDashboardKeyboard");
__name2(telegramDashboardKeyboard, "telegramDashboardKeyboard");
var dashBack = /* @__PURE__ */ __name2(() => ({ inline_keyboard: [
  [{ text: "\u26A1 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629", callback_data: "dash_center" }],
  [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
] }), "dashBack");
async function sendTelegramImprovementIdeas(env, chatId) {
  const ideas = [];
  const metrics = [];
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM verification_requests WHERE status='pending'").first();
    const n = Number(r?.n || 0);
    metrics.push("\u23F3 \u0637\u0644\u0628\u0627\u062A \u062A\u0648\u062B\u064A\u0642 \u0645\u0639\u0644\u0642\u0629: " + n);
    if (n > 0) ideas.push("\u{1FAAA} <b>\u0633\u0631\u0651\u0639 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642</b>\n\u0639\u0646\u062F\u0643 " + n + " \u0637\u0644\u0628 \u062A\u0648\u062B\u064A\u0642 \u0645\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629. \u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0623\u0642\u062F\u0645 \u0644\u062A\u0642\u0644\u064A\u0644 \u0627\u0646\u062A\u0638\u0627\u0631 \u0627\u0644\u0637\u0644\u0627\u0628.");
  } catch {
  }
  try {
    await ensureBridgeTools(env);
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM student_reports WHERE status NOT IN ('resolved','closed')").first();
    const n = Number(r?.n || 0);
    metrics.push("\u{1F3AB} \u0628\u0644\u0627\u063A\u0627\u062A \u063A\u064A\u0631 \u0645\u063A\u0644\u0642\u0629: " + n);
    if (n > 0) ideas.push("\u{1F6DF} <b>\u062A\u0627\u0628\u0639 \u0645\u0634\u0627\u0643\u0644 \u0627\u0644\u0637\u0644\u0627\u0628</b>\n\u0641\u064A\u0647 " + n + " \u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0645\u063A\u0644\u0642. \u0631\u0627\u062C\u0639 \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0648\u062D\u062F\u0651\u062B \u062D\u0627\u0644\u0629 \u0643\u0644 \u0628\u0644\u0627\u063A \u0628\u0639\u062F \u0627\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0647.");
  } catch {
  }
  try {
    await ensureWhatsAppLog(env);
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first();
    const n = Number(r?.n || 0);
    metrics.push("\u{1F4F1} \u0631\u0633\u0627\u0626\u0644 \u0648\u0627\u062A\u0633\u0627\u0628 \u0641\u0627\u0634\u0644\u0629 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629: " + n);
    if (n > 0) ideas.push("\u{1F4F1} <b>\u0631\u0627\u062C\u0639 \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628</b>\n\u0627\u062A\u0633\u062C\u0644 \u0641\u0634\u0644 " + n + " \u0631\u0633\u0627\u0644\u0629 \u062E\u0644\u0627\u0644 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629. \u0627\u0641\u062A\u062D \u0642\u0633\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0623\u0633\u0628\u0627\u0628 \u0627\u0644\u0641\u0634\u0644 \u0642\u0628\u0644 \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644.");
  } catch {
  }
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified_at IS NULL").first();
    const n = Number(r?.n || 0);
    metrics.push("\u2709\uFE0F \u062D\u0633\u0627\u0628\u0627\u062A \u0628\u0631\u064A\u062F \u063A\u064A\u0631 \u0645\u0624\u0643\u062F\u0629: " + n);
    if (n >= 5) ideas.push("\u2709\uFE0F <b>\u0631\u0627\u062C\u0639 \u0631\u062D\u0644\u0629 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062D\u0633\u0627\u0628</b>\n\u064A\u0648\u062C\u062F " + n + " \u062D\u0633\u0627\u0628\u064B\u0627 \u063A\u064A\u0631 \u0645\u0624\u0643\u062F. \u0631\u0627\u062C\u0639 \u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0644\u062A\u062D\u0642\u0642 \u0644\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0646 \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0648\u0627\u0636\u062D\u0629.");
  } catch {
  }
  try {
    await ensurePageViews(env);
    const today = egyptDay2();
    const [todayRow, weekRow] = await Promise.all([
      env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views WHERE day=?").bind(today).first(),
      env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views WHERE day>=date(?, '-6 day')").bind(today).first()
    ]);
    const todayN = Number(todayRow?.n || 0), weekN = Number(weekRow?.n || 0);
    metrics.push("\u{1F440} \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645: " + todayN + " | \u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645: " + weekN);
    if (weekN === 0) ideas.push("\u{1F4C8} <b>\u062D\u0633\u0651\u0646 \u0642\u064A\u0627\u0633 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A</b>\n\u0644\u0627 \u062A\u0648\u062C\u062F \u0632\u064A\u0627\u0631\u0627\u062A \u0645\u0633\u062C\u0644\u0629 \u0641\u064A \u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645. \u062A\u0623\u0643\u062F \u0623\u0646 \u062A\u0633\u062C\u064A\u0644 \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u064A\u0639\u0645\u0644 \u0642\u0628\u0644 \u0627\u0633\u062A\u0646\u062A\u0627\u062C \u0623\u064A \u0634\u064A\u0621 \u0639\u0646 \u0646\u0634\u0627\u0637 \u0627\u0644\u0637\u0644\u0627\u0628.");
    else if (todayN === 0) ideas.push("\u{1F50E} <b>\u062A\u062D\u0642\u0642 \u0645\u0646 \u062D\u0631\u0643\u0629 \u0627\u0644\u064A\u0648\u0645</b>\n\u0644\u0645 \u062A\u064F\u0633\u062C\u0644 \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646. \u0642\u0627\u0631\u0646 \u0630\u0644\u0643 \u0628\u062D\u0631\u0643\u0629 \u0627\u0644\u0623\u064A\u0627\u0645 \u0627\u0644\u0633\u0627\u0628\u0642\u0629 \u0648\u062A\u0623\u0643\u062F \u0645\u0646 \u0623\u0646 \u0639\u062F\u0651\u0627\u062F \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u064A\u0639\u0645\u0644.");
  } catch {
  }
  const text = [
    "\u{1F4A1} \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u062A\u0637\u0648\u064A\u0631 \u062B\u0627\u0646\u0648\u064A\u0629",
    "",
    "\u0627\u0644\u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627\u060C \u0648\u0644\u064A\u0633\u062A \u062A\u063A\u064A\u064A\u0631\u0627\u062A \u062A\u0644\u0642\u0627\u0626\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639.",
    "",
    ...ideas.length ? ideas : ["\u2705 \u0644\u0627 \u062A\u0648\u062C\u062F \u0645\u0634\u0643\u0644\u0629 \u0648\u0627\u0636\u062D\u0629 \u0648\u0641\u0642 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u0623\u0645\u0643\u0646 \u0642\u0631\u0627\u0621\u062A\u0647\u0627. \u062C\u0631\u0651\u0628 \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0648\u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u0635\u0648\u0631\u0629 \u0623\u0648\u0633\u0639."],
    "",
    "\u{1F4CA} \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0645\u062A \u0642\u0631\u0627\u0621\u062A\u0647\u0627:",
    ...metrics.length ? metrics : ["\u062A\u0639\u0630\u0631\u062A \u0642\u0631\u0627\u0621\u0629 \u0628\u0639\u0636 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A\u061B \u0642\u062F \u062A\u0643\u0648\u0646 \u062C\u062F\u0627\u0648\u0644\u0647\u0627 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629."]
  ].join("\n\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, parse_mode: "HTML", reply_markup: { inline_keyboard: [
    [{ text: "\u{1F3AB} \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A", callback_data: "bridge_reports" }, { text: "\u{1FAAA} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642", callback_data: "dash_verifications" }],
    [{ text: "\u{1F4F1} \u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u062A\u0633\u0627\u0628", callback_data: "dash_wa" }],
    [{ text: "\u{1F9EA} \u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0646\u0638\u0627\u0645", callback_data: "dash_diagnostics" }],
    [{ text: "\u{1F504} \u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u062A\u062D\u0644\u064A\u0644", callback_data: "dash_improve" }],
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramImprovementIdeas, "sendTelegramImprovementIdeas");
__name2(sendTelegramImprovementIdeas, "sendTelegramImprovementIdeas");
async function sendTelegramDailyMissions(env, chatId) {
  await ensureAdminTools(env);
  const day = egyptDay2();
  const missions = [
    { key: "review_verifications", title: "\u0631\u0627\u062C\u0639 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0639\u0644\u0642\u0629", desc: "\u0627\u0641\u062A\u062D \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0648\u0627\u062A\u062E\u0630 \u0642\u0631\u0627\u0631\u064B\u0627 \u0641\u064A \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0633\u062A\u0637\u064A\u0639 \u0645\u0631\u0627\u062C\u0639\u062A\u0647\u0627.", target: "dash_verifications" },
    { key: "review_reports", title: "\u0631\u0627\u062C\u0639 \u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628", desc: "\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u062D\u062F\u0651\u062B \u062D\u0627\u0644\u0629 \u0645\u0627 \u062A\u0639\u0627\u0645\u0644\u062A \u0645\u0639\u0647.", target: "bridge_reports" },
    { key: "check_system", title: "\u0646\u0641\u0651\u0630 \u0641\u062D\u0635\u064B\u0627 \u0633\u0631\u064A\u0639\u064B\u0627 \u0644\u0644\u0646\u0638\u0627\u0645", desc: "\u0631\u0627\u062C\u0639 \u062D\u0627\u0644\u0629 \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629.", target: "dash_system" },
    { key: "review_activity", title: "\u0631\u0627\u062C\u0639 \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0646\u0635\u0629", desc: "\u0627\u0637\u0651\u0644\u0639 \u0639\u0644\u0649 \u062D\u0631\u0643\u0629 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0648\u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u0644\u0623\u062E\u064A\u0631.", target: "dash_live" }
  ];
  const completedRows = await env.DB.prepare("SELECT mission_key FROM telegram_daily_missions WHERE day=? AND chat_id=? AND completed_at IS NOT NULL").bind(day, chatId).all();
  const completed = new Set((completedRows.results || []).map((x) => String(x.mission_key)));
  const rows = missions.map((m, i) => [
    { text: (completed.has(m.key) ? "\u2705 " : "\u2B1C ") + (i + 1) + ". " + m.title, callback_data: "mission_info:" + m.key }
  ]);
  const doneCount = missions.filter((m) => completed.has(m.key)).length;
  const text = [
    "\u{1F3AF} \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u064A\u0648\u0645\u064A\u0629",
    "\u{1F4C5} " + day,
    "",
    "\u0623\u0646\u062C\u0632 \u0627\u0644\u0645\u0647\u0645\u0627\u062A \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0629 \u0644\u064A\u0648\u0645\u0643 \u0648\u0639\u0644\u0651\u0645 \u0639\u0644\u064A\u0647\u0627 \u0645\u0646 \u0647\u0646\u0627.",
    "",
    ...missions.map((m, i) => (completed.has(m.key) ? "\u2705" : "\u2B1C") + " " + (i + 1) + ". " + m.title + "\n   " + m.desc),
    "",
    "\u{1F3C1} \u0627\u0644\u062A\u0642\u062F\u0645: " + doneCount + " / " + missions.length,
    completed.size === missions.length ? "\u{1F389} \u062E\u0644\u0635\u062A \u0643\u0644 \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u064A\u0648\u0645!" : "\u0627\u062E\u062A\u0627\u0631 \u0645\u0647\u0645\u0629 \u0645\u0646 \u0627\u0644\u0623\u0632\u0631\u0627\u0631 \u0644\u0641\u062A\u062D \u0627\u0644\u0642\u0633\u0645\u060C \u0648\u0628\u0639\u062F \u0645\u0627 \u062A\u062E\u0644\u0635 \u0639\u0644\u0651\u0645\u0647\u0627 \u0643\u0645\u0643\u062A\u0645\u0644\u0629."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [
    ...rows,
    [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0645\u0647\u0645\u0627\u062A", callback_data: "dash_missions" }],
    [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(sendTelegramDailyMissions, "sendTelegramDailyMissions");
__name2(sendTelegramDailyMissions, "sendTelegramDailyMissions");
async function sendTelegramMissionInfo(env, chatId, key) {
  const map = {
    review_verifications: { title: "\u0631\u0627\u062C\u0639 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0639\u0644\u0642\u0629", desc: "\u0627\u0641\u062A\u062D \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0648\u0631\u0627\u062C\u0639 \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u064A \u062A\u0646\u062A\u0638\u0631 \u0642\u0631\u0627\u0631\u064B\u0627.", target: "dash_verifications" },
    review_reports: { title: "\u0631\u0627\u062C\u0639 \u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628", desc: "\u0627\u0641\u062A\u062D \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629 \u0648\u062D\u062F\u0651\u062B \u0627\u0644\u062D\u0627\u0644\u0627\u062A \u0628\u0639\u062F \u0627\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0647\u0627.", target: "bridge_reports" },
    check_system: { title: "\u0646\u0641\u0651\u0630 \u0641\u062D\u0635\u064B\u0627 \u0633\u0631\u064A\u0639\u064B\u0627 \u0644\u0644\u0646\u0638\u0627\u0645", desc: "\u0631\u0627\u062C\u0639 \u062D\u0627\u0644\u0629 \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0627\u0644\u062A\u064A \u064A\u0645\u0643\u0646 \u0641\u062D\u0635\u0647\u0627.", target: "dash_system" },
    review_activity: { title: "\u0631\u0627\u062C\u0639 \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0646\u0635\u0629", desc: "\u0627\u0637\u0651\u0644\u0639 \u0639\u0644\u0649 \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646 \u0648\u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0633\u062C\u0644\u0629.", target: "dash_live" }
  };
  const m = map[key];
  if (!m) {
    await sendTelegramDailyMissions(env, chatId);
    return;
  }
  const done = await env.DB.prepare("SELECT mission_key FROM telegram_daily_missions WHERE day=? AND chat_id=? AND mission_key=? AND completed_at IS NOT NULL").bind(egyptDay2(), chatId, key).first();
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: (done ? "\u2705 \u0627\u0644\u0645\u0647\u0645\u0629 \u0645\u0643\u062A\u0645\u0644\u0629 \u0628\u0627\u0644\u0641\u0639\u0644" : "\u{1F3AF} \u062A\u0641\u0627\u0635\u064A\u0644 \u0627\u0644\u0645\u0647\u0645\u0629") + "\n\n" + m.title + "\n\n" + m.desc, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F680} \u0627\u0641\u062A\u062D \u0627\u0644\u0642\u0633\u0645", callback_data: m.target }],
    ...done ? [] : [[{ text: "\u2705 \u0639\u0644\u0651\u0645\u0647\u0627 \u0643\u0645\u0643\u062A\u0645\u0644\u0629", callback_data: "mission_done:" + key }]],
    [{ text: "\u{1F3AF} \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u064A\u0648\u0645", callback_data: "dash_missions" }]
  ] } });
}
__name(sendTelegramMissionInfo, "sendTelegramMissionInfo");
__name2(sendTelegramMissionInfo, "sendTelegramMissionInfo");
async function completeTelegramMission(env, chatId, key) {
  const valid = /* @__PURE__ */ new Set(["review_verifications", "review_reports", "check_system", "review_activity"]);
  if (!valid.has(key)) {
    await sendTelegramDailyMissions(env, chatId);
    return;
  }
  await ensureAdminTools(env);
  const day = egyptDay2(), now = Date.now();
  await env.DB.prepare("INSERT INTO telegram_daily_missions(day,chat_id,mission_key,completed_at) VALUES(?,?,?,?) ON CONFLICT(day,chat_id,mission_key) DO UPDATE SET completed_at=excluded.completed_at").bind(day, chatId, key, now).run();
  await adminLog(env, chatId, "DAILY_MISSION_COMPLETE", key, day);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0625\u0646\u062C\u0627\u0632 \u0627\u0644\u0645\u0647\u0645\u0629: " + key + "\n\u{1F4C5} " + day, reply_markup: { inline_keyboard: [
    [{ text: "\u{1F3AF} \u0639\u0631\u0636 \u062A\u0642\u062F\u0645 \u0627\u0644\u064A\u0648\u0645", callback_data: "dash_missions" }],
    [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]
  ] } });
}
__name(completeTelegramMission, "completeTelegramMission");
__name2(completeTelegramMission, "completeTelegramMission");
async function sendTelegramDashboard(env, chatId) {
  const stats = await getPageViewStats(env);
  const now = Date.now();
  let linked = 0, pendingVerifications = 0, activeSubscriptions = 0, newToday = 0;
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_phones WHERE phone IS NOT NULL AND phone<>''").first();
    linked = Number(r?.n || 0);
  } catch {
  }
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM verification_requests WHERE status='pending'").first();
    pendingVerifications = Number(r?.n || 0);
  } catch {
  }
  try {
    const r = await env.DB.prepare("SELECT COUNT(DISTINCT user_id) AS n FROM subscriptions WHERE status='active' AND expires_at>?").bind(now).first();
    activeSubscriptions = Number(r?.n || 0);
  } catch {
  }
  try {
    const cairoNow = new Date((/* @__PURE__ */ new Date()).toLocaleString("en-US", { timeZone: "Africa/Cairo" }));
    const cairoOffset = Date.now() - cairoNow.getTime();
    cairoNow.setHours(0, 0, 0, 0);
    const startMs = cairoNow.getTime() + cairoOffset;
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE created_at>=?").bind(startMs).first();
    newToday = Number(r?.n || 0);
  } catch {
  }
  const text = [
    "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u062A\u062D\u0643\u0645 \u062B\u0627\u0646\u0648\u064A\u0629 \u2014 \u0627\u0644\u0625\u062F\u0627\u0631\u0629",
    "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501",
    "\u{1F465} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A: " + stats.totalUsers.toLocaleString("ar-EG"),
    "\u{1F195} \u062A\u0633\u062C\u064A\u0644\u0627\u062A \u0627\u0644\u064A\u0648\u0645: " + newToday.toLocaleString("ar-EG"),
    "\u{1F48E} \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A \u0627\u0644\u0646\u0634\u0637\u0629: " + activeSubscriptions.toLocaleString("ar-EG"),
    "\u23F3 \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0639\u0644\u0642\u0629: " + pendingVerifications.toLocaleString("ar-EG"),
    "\u{1F4F1} \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0631\u062A\u0628\u0637\u0629: " + linked.toLocaleString("ar-EG"),
    "",
    "\u{1F440} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A: " + stats.totalVisits.toLocaleString("ar-EG"),
    "\u{1F4C5} \u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645: " + stats.todayVisits.toLocaleString("ar-EG"),
    "\u{1F5D3}\uFE0F \u0632\u064A\u0627\u0631\u0627\u062A \u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645: " + stats.last7DaysVisits.toLocaleString("ar-EG"),
    "\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501\u2501",
    "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0642\u0633\u0645 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u062F\u064A\u0631\u0647 \u{1F447}"
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: telegramDashboardKeyboard() });
}
__name(sendTelegramDashboard, "sendTelegramDashboard");
__name2(sendTelegramDashboard, "sendTelegramDashboard");
async function sendTelegramUsers(env, chatId, page = 1) {
  const pageSize = 10;
  const totalRow = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
  const total = Number(totalRow?.n || 0);
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(1, Math.floor(Number(page) || 1)), pages);
  const offset = (current - 1) * pageSize;
  const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,u.email_verified_at,u.created_at,u.updated_at,p.phone FROM users u LEFT JOIN user_phones p ON p.user_id=u.id ORDER BY u.created_at DESC LIMIT ? OFFSET ?").bind(pageSize, offset).all();
  const items = rows.results || [];
  const lines = items.map((u, i) => {
    const verified = u.email_verified_at ? "\u2705" : "\u23F3";
    return [
      offset + i + 1 + ". \u{1F464} " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645") + " " + verified,
      "   \u2709\uFE0F " + String(u.email || "\u2014"),
      "   \u{1F4F1} " + String(u.phone || "\u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637"),
      "   \u{1F550} " + adminFormatDate(u.created_at)
    ].join("\n");
  });
  const buttons = items.map((u) => [{ text: "\u{1F464} " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645").slice(0, 28), callback_data: "user_view:" + String(u.id) }]);
  const nav = [];
  if (current > 1) nav.push({ text: "\u2B05\uFE0F \u0627\u0644\u0633\u0627\u0628\u0642", callback_data: "users_page:" + (current - 1) });
  nav.push({ text: "\u{1F4C4} " + current + " / " + pages, callback_data: "users_page:" + current });
  if (current < pages) nav.push({ text: "\u0627\u0644\u062A\u0627\u0644\u064A \u27A1\uFE0F", callback_data: "users_page:" + (current + 1) });
  const text = [
    "\u{1F465} \u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646",
    "",
    "\u{1F4CA} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A: " + total.toLocaleString("ar-EG"),
    "\u{1F4C4} \u0627\u0644\u0635\u0641\u062D\u0629: " + current + " \u0645\u0646 " + pages,
    "\u{1F464} \u0627\u0644\u0645\u0639\u0631\u0648\u0636 \u0627\u0644\u0622\u0646: " + items.length,
    "",
    ...lines.length ? lines : ["\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."],
    "",
    "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0645\u0633\u062A\u062E\u062F\u0645 \u0644\u0641\u062A\u062D \u0645\u0644\u0641\u0647 \u0627\u0644\u0643\u0627\u0645\u0644."
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [...buttons, nav, [{ text: "\u2B05\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
}
__name(sendTelegramUsers, "sendTelegramUsers");
__name2(sendTelegramUsers, "sendTelegramUsers");
async function sendTelegramRecentUsers(env, chatId) {
  const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,p.phone,u.email_verified_at,u.created_at,u.updated_at FROM users u LEFT JOIN user_phones p ON p.user_id=u.id ORDER BY u.created_at DESC LIMIT 10").all();
  const items = rows.results || [];
  const lines = items.map((u, i) => {
    const created = new Date(Number(u.created_at || 0)).toLocaleString("ar-EG", { dateStyle: "short", timeStyle: "short" });
    const verified = u.email_verified_at ? "\u2705" : "\u23F3";
    return i + 1 + ". " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645") + " " + verified + "\n   \u2709\uFE0F " + String(u.email || "") + "\n   \u{1F4F1} " + String(u.phone || "\u2014") + "\n   \u{1F550} " + created;
  });
  const buttons = items.slice(0, 10).map((u, i) => [{ text: "\u{1F464} " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645").slice(0, 24), callback_data: "user_view:" + String(u.id) }]);
  const text = ["\u{1F550} \u0622\u062E\u0631 10 \u062D\u0633\u0627\u0628\u0627\u062A", "", ...lines.length ? lines : ["\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u0633\u062A\u062E\u062F\u0645\u0648\u0646 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."]].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [...buttons, [{ text: "\u2B05\uFE0F \u0631\u062C\u0648\u0639 \u0644\u0644\u0648\u062D\u0629", callback_data: "dash_home" }]] } });
}
__name(sendTelegramRecentUsers, "sendTelegramRecentUsers");
__name2(sendTelegramRecentUsers, "sendTelegramRecentUsers");
async function sendTelegramUserSearch(env, chatId, query) {
  const q = "%" + query.trim().slice(0, 80) + "%";
  const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,p.phone,u.email_verified_at,u.created_at FROM users u LEFT JOIN user_phones p ON p.user_id=u.id WHERE u.name LIKE ? OR u.email LIKE ? OR COALESCE(p.phone,'') LIKE ? ORDER BY u.created_at DESC LIMIT 10").bind(q, q, q).all();
  const items = rows.results || [];
  const lines = items.map((u, i) => {
    const date = new Date(Number(u.created_at || 0)).toLocaleString("ar-EG", { dateStyle: "short", timeStyle: "short" });
    return i + 1 + ". " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645") + (u.email_verified_at ? " \u2705" : " \u23F3") + "\n   \u2709\uFE0F " + String(u.email || "") + "\n   \u{1F4F1} " + String(u.phone || "\u2014") + "\n   \u{1F550} " + date;
  });
  const buttons = items.slice(0, 10).map((u) => [{ text: "\u{1F464} " + String(u.name || "\u0628\u062F\u0648\u0646 \u0627\u0633\u0645").slice(0, 24), callback_data: "user_view:" + String(u.id) }]);
  const text = ["\u{1F50E} \u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0628\u062D\u062B \u0639\u0646: " + query, "", ...lines.length ? lines : ["\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629."]].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: { inline_keyboard: [...buttons, [{ text: "\u{1F50E} \u0628\u062D\u062B \u062C\u062F\u064A\u062F", callback_data: "dash_search" }], [{ text: "\u2B05\uFE0F \u0631\u062C\u0648\u0639", callback_data: "dash_home" }]] } });
}
__name(sendTelegramUserSearch, "sendTelegramUserSearch");
__name2(sendTelegramUserSearch, "sendTelegramUserSearch");
async function sendTelegramTraffic(env, chatId) {
  await ensurePageViews(env);
  const rows = await env.DB.prepare("SELECT day,COUNT(*) AS n FROM site_page_views WHERE day>=date(?, '-6 day') GROUP BY day ORDER BY day DESC").bind(egyptDay2()).all();
  const items = rows.results || [];
  const total = items.reduce((a, x) => a + Number(x.n || 0), 0);
  const lines = items.map((x) => "\u{1F4C5} " + String(x.day) + " \u2014 " + Number(x.n || 0).toLocaleString("ar-EG") + " \u0632\u064A\u0627\u0631\u0629");
  const text = ["\u{1F4C8} \u062D\u0631\u0643\u0629 \u0627\u0644\u0645\u0648\u0642\u0639 \u2014 \u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645", "", ...lines, "", "\u{1F522} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0641\u062A\u0631\u0629: " + total.toLocaleString("ar-EG")].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramTraffic, "sendTelegramTraffic");
__name2(sendTelegramTraffic, "sendTelegramTraffic");
async function sendTelegramAuthStats(env, chatId) {
  const verified = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified_at IS NOT NULL").first();
  const unverified = await env.DB.prepare("SELECT COUNT(*) AS n FROM users WHERE email_verified_at IS NULL").first();
  const activeSessions = await env.DB.prepare("SELECT COUNT(*) AS n FROM sessions WHERE expires_at>?").bind(Date.now()).first();
  const registerCodes = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_codes WHERE type='register' AND expires_at>?").bind(Date.now()).first();
  const resetCodes = await env.DB.prepare("SELECT COUNT(*) AS n FROM auth_codes WHERE type='reset' AND expires_at>?").bind(Date.now()).first();
  const text = [
    "\u{1F510} \u0627\u0644\u062F\u062E\u0648\u0644 \u0648\u0627\u0644\u062A\u062D\u0642\u0642",
    "",
    "\u2705 \u062D\u0633\u0627\u0628\u0627\u062A \u0645\u0624\u0643\u062F\u0629: " + Number(verified?.n || 0).toLocaleString("ar-EG"),
    "\u23F3 \u062D\u0633\u0627\u0628\u0627\u062A \u063A\u064A\u0631 \u0645\u0624\u0643\u062F\u0629: " + Number(unverified?.n || 0).toLocaleString("ar-EG"),
    "\u{1F7E2} \u062C\u0644\u0633\u0627\u062A \u062F\u062E\u0648\u0644 \u0641\u0639\u0627\u0644\u0629: " + Number(activeSessions?.n || 0).toLocaleString("ar-EG"),
    "\u{1F4E8} \u0623\u0643\u0648\u0627\u062F \u062A\u0633\u062C\u064A\u0644 \u0641\u0639\u0627\u0644\u0629: " + Number(registerCodes?.n || 0).toLocaleString("ar-EG"),
    "\u{1F511} \u0623\u0643\u0648\u0627\u062F \u0627\u0633\u062A\u0639\u0627\u062F\u0629 \u0641\u0639\u0627\u0644\u0629: " + Number(resetCodes?.n || 0).toLocaleString("ar-EG")
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramAuthStats, "sendTelegramAuthStats");
__name2(sendTelegramAuthStats, "sendTelegramAuthStats");
async function sendTelegramWhatsAppStats(env, chatId) {
  await ensureWhatsAppLog(env);
  const users = await env.DB.prepare("SELECT COUNT(*) AS n FROM user_phones WHERE phone IS NOT NULL AND phone<>''").first();
  const sent = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='sent'").first();
  const failed = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed'").first();
  const last24 = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE created_at>=?").bind(Date.now() - 864e5).first();
  const failed24 = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages WHERE status='failed' AND created_at>=?").bind(Date.now() - 864e5).first();
  const lastFailure = await env.DB.prepare("SELECT phone,error,created_at FROM whatsapp_messages WHERE status='failed' ORDER BY created_at DESC LIMIT 1").first();
  const text = [
    "\u{1F4F1} \u062A\u0641\u0627\u0635\u064A\u0644 \u0648\u0627\u062A\u0633\u0627\u0628",
    "",
    "\u{1F4DE} \u0623\u0631\u0642\u0627\u0645 \u0645\u0631\u062A\u0628\u0637\u0629: " + Number(users?.n || 0).toLocaleString("ar-EG"),
    "\u{1F4E8} \u0625\u062C\u0645\u0627\u0644\u064A \u0627\u0644\u0631\u0633\u0627\u0626\u0644: " + (Number(sent?.n || 0) + Number(failed?.n || 0)).toLocaleString("ar-EG"),
    "\u2705 \u0631\u0633\u0627\u0626\u0644 \u0646\u0627\u062C\u062D\u0629: " + Number(sent?.n || 0).toLocaleString("ar-EG"),
    "\u274C \u0631\u0633\u0627\u0626\u0644 \u0641\u0627\u0634\u0644\u0629: " + Number(failed?.n || 0).toLocaleString("ar-EG"),
    "\u{1F4E8} \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629: " + Number(last24?.n || 0).toLocaleString("ar-EG"),
    "\u274C \u0641\u0634\u0644 \u0622\u062E\u0631 24 \u0633\u0627\u0639\u0629: " + Number(failed24?.n || 0).toLocaleString("ar-EG"),
    lastFailure ? "\n\u26A0\uFE0F \u0622\u062E\u0631 \u0641\u0634\u0644: " + String(lastFailure.phone || "") + " \u2014 " + String(lastFailure.error || "\u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641").slice(0, 180) : ""
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramWhatsAppStats, "sendTelegramWhatsAppStats");
__name2(sendTelegramWhatsAppStats, "sendTelegramWhatsAppStats");
async function sendTelegramSystem(env, chatId) {
  let db = "\u274C", users = "\u2014", views = "\u2014", wa = "\u2014";
  try {
    await ensureSchema(env);
    await env.DB.prepare("SELECT 1 AS ok").first();
    db = "\u2705";
  } catch {
  }
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM users").first();
    users = Number(r?.n || 0).toLocaleString("ar-EG");
  } catch {
  }
  try {
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM site_page_views").first();
    views = Number(r?.n || 0).toLocaleString("ar-EG");
  } catch {
  }
  try {
    await ensureWhatsAppLog(env);
    const r = await env.DB.prepare("SELECT COUNT(*) AS n FROM whatsapp_messages").first();
    wa = Number(r?.n || 0).toLocaleString("ar-EG");
  } catch {
  }
  const text = [
    "\u{1FA7A} \u062D\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645",
    "",
    "\u{1F5C4}\uFE0F \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A D1: " + db,
    "\u{1F465} \u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646: " + users,
    "\u{1F440} \u0633\u062C\u0644\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A: " + views,
    "\u{1F4F1} \u0633\u062C\u0644\u0627\u062A \u0648\u0627\u062A\u0633\u0627\u0628: " + wa,
    "\u2601\uFE0F Worker: \u064A\u0639\u0645\u0644",
    "\u{1F916} Telegram: \u0645\u062A\u0635\u0644",
    "",
    "\u0622\u062E\u0631 \u0641\u062D\u0635: " + (/* @__PURE__ */ new Date()).toLocaleString("ar-EG")
  ].join("\n");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text, reply_markup: dashBack() });
}
__name(sendTelegramSystem, "sendTelegramSystem");
__name2(sendTelegramSystem, "sendTelegramSystem");
async function setTelegramAdminMode(env, chatId, mode, payload = null) {
  await ensureTelegramDashboard(env);
  await env.DB.prepare("INSERT INTO telegram_admin_state(chat_id,mode,payload_json,updated_at) VALUES(?,?,?,?) ON CONFLICT(chat_id) DO UPDATE SET mode=excluded.mode,payload_json=excluded.payload_json,updated_at=excluded.updated_at").bind(chatId, mode, payload === null ? null : JSON.stringify(payload), Date.now()).run();
}
__name(setTelegramAdminMode, "setTelegramAdminMode");
__name2(setTelegramAdminMode, "setTelegramAdminMode");
async function getTelegramAdminState(env, chatId) {
  await ensureTelegramDashboard(env);
  const row = await env.DB.prepare("SELECT mode,payload_json FROM telegram_admin_state WHERE chat_id=?").bind(chatId).first();
  let payload = null;
  if (row?.payload_json) {
    try {
      payload = JSON.parse(row.payload_json);
    } catch {
    }
  }
  return { mode: String(row?.mode || ""), payload };
}
__name(getTelegramAdminState, "getTelegramAdminState");
__name2(getTelegramAdminState, "getTelegramAdminState");
async function clearTelegramAdminMode(env, chatId) {
  await ensureTelegramDashboard(env);
  await env.DB.prepare("DELETE FROM telegram_admin_state WHERE chat_id=?").bind(chatId).run();
}
__name(clearTelegramAdminMode, "clearTelegramAdminMode");
__name2(clearTelegramAdminMode, "clearTelegramAdminMode");
async function safeTelegramAnswer(env, callbackQueryId, text, showAlert = false) {
  try {
    const payload = { callback_query_id: callbackQueryId };
    if (text) payload.text = text;
    if (showAlert) payload.show_alert = true;
    await telegramCall(env, "answerCallbackQuery", payload);
  } catch {
  }
}
__name(safeTelegramAnswer, "safeTelegramAnswer");
__name2(safeTelegramAnswer, "safeTelegramAnswer");
function ctx_kick(env) {
  processEmailCampaigns(env, 2).catch((e) => console.error("email kick", e));
}
__name(ctx_kick, "ctx_kick");
__name2(ctx_kick, "ctx_kick");
async function startTelegramEmailFlow(env, chatId) {
  await clearTelegramAdminMode(env, chatId);
  const [all, act] = await Promise.all([resolveEmailAudience(env, "all", []), resolveEmailAudience(env, "active", [])]);
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E7} \u062D\u0645\u0644\u0629 \u0625\u064A\u0645\u064A\u0644\n\n\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062C\u0645\u0647\u0648\u0631:", reply_markup: { inline_keyboard: [[{ text: "\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0629 (" + all.recipients.length + ")", callback_data: "email_aud:all" }], [{ text: "\u0627\u0644\u0645\u0634\u062A\u0631\u0643\u064A\u0646 \u0627\u0644\u0646\u0634\u0637\u064A\u0646 (" + act.recipients.length + ")", callback_data: "email_aud:active" }], [{ text: "\u0644\u0635\u0642 \u0625\u064A\u0645\u064A\u0644\u0627\u062A", callback_data: "email_aud:custom" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
}
__name(startTelegramEmailFlow, "startTelegramEmailFlow");
__name2(startTelegramEmailFlow, "startTelegramEmailFlow");
async function sendTelegramEmailStatus(env, chatId) {
  await ensureEmailTables(env);
  const row = await env.DB.prepare("SELECT id FROM email_campaigns ORDER BY created_at DESC LIMIT 1").first();
  if (!row) {
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0645\u0641\u064A\u0634 \u062D\u0645\u0644\u0627\u062A \u0625\u064A\u0645\u064A\u0644 \u0644\u0633\u0647. \u0627\u0628\u062F\u0623 \u0628\u0640 /email" });
    return;
  }
  const c = await emailCampaignStats(env, String(row.id));
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: emailStatsText(c), reply_markup: { inline_keyboard: [c.status === "sending" ? [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B", callback_data: "email_status" }, { text: "\u23F9\uFE0F \u0625\u064A\u0642\u0627\u0641", callback_data: "email_stop" }] : [{ text: "\u{1F504} \u062A\u062D\u062F\u064A\u062B", callback_data: "email_status" }]] } });
}
__name(sendTelegramEmailStatus, "sendTelegramEmailStatus");
__name2(sendTelegramEmailStatus, "sendTelegramEmailStatus");
async function stopTelegramEmail(env, chatId) {
  await ensureEmailTables(env);
  const r = await env.DB.prepare("UPDATE email_campaigns SET status='stopped',finished_at=?,note=NULL WHERE status='sending'").bind(Date.now()).run();
  await adminLog(env, chatId, "EMAIL_CAMPAIGN_STOP", "all", "");
  await telegramCall(env, "sendMessage", { chat_id: chatId, text: r.meta?.changes > 0 ? "\u23F9\uFE0F \u0627\u0644\u062D\u0645\u0644\u0629 \u0627\u062A\u0648\u0642\u0641\u062A. \u0627\u0644\u0644\u064A \u0627\u062A\u0628\u0639\u062A \u0627\u062A\u0628\u0639\u062A\u060C \u0648\u0627\u0644\u0628\u0627\u0642\u064A \u0645\u0634 \u0647\u064A\u062A\u0628\u0639\u062A." : "\u0645\u0641\u064A\u0634 \u062D\u0645\u0644\u0629 \u0634\u063A\u0627\u0644\u0629 \u062F\u0644\u0648\u0642\u062A\u064A." });
}
__name(stopTelegramEmail, "stopTelegramEmail");
__name2(stopTelegramEmail, "stopTelegramEmail");
async function handleTelegramUpdate(env, update) {
  const message2 = update?.message;
  const callback = update?.callback_query;
  const chatId = String(message2?.chat?.id ?? callback?.message?.chat?.id ?? "");
  if (!chatId || chatId !== String(env.TELEGRAM_CHAT_ID)) return;
  await ensureSchema(env);
  await ensureAdminTools(env);
  if (message2?.text) {
    const pending = await getTelegramAdminState(env, chatId);
    if (pending.mode === "competition_create_title") {
      const title = String(message2.text || "").trim();
      if (title.length < 3) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0645\u0633\u0627\u0628\u0642\u0629 \u0645\u0646 3 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." });
        return;
      }
      await clearTelegramAdminMode(env, chatId);
      await createTelegramCompetition(env, chatId, title, String(pending.payload?.kind || "curriculum"));
      return;
    }
    if (pending.mode === "competition_question") {
      const line = String(message2.text || "").trim();
      if (line === "/done" || line === "\u0627\u0646\u062A\u0647\u064A\u062A") {
        await clearTelegramAdminMode(env, chatId);
        await sendTelegramCompetitionDetails(env, chatId, String(pending.payload?.competitionId || ""));
        return;
      }
      await addTelegramCompetitionQuestion(env, chatId, String(pending.payload?.competitionId || ""), line);
      return;
    }
    if (pending.mode === "bridge_reply") {
      const replyText = String(message2.text).trim().slice(0, 2e3);
      const userId = String(pending.payload?.userId || "");
      if (!userId) {
        await clearTelegramAdminMode(env, chatId);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u062A\u0639\u0630\u0631 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0637\u0627\u0644\u0628. \u0627\u0641\u062A\u062D \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0637\u0627\u0644\u0628 \u0648\u0627\u0636\u063A\u0637 \xAB\u0631\u062F\xBB \u0645\u0646 \u062C\u062F\u064A\u062F." });
        return;
      }
      if (!replyText) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0643\u062A\u0628 \u0646\u0635 \u0627\u0644\u0631\u062F \u0641\u064A \u0631\u0633\u0627\u0644\u0629 \u0639\u0627\u062F\u064A\u0629." });
        return;
      }
      await ensureBridgeTools(env);
      await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), userId, replyText, Date.now()).run();
      if (pending.payload?.reportId) {
        await env.DB.prepare("UPDATE student_reports SET admin_reply=?,updated_at=? WHERE id=?").bind(replyText, Date.now(), String(pending.payload.reportId)).run();
      }
      await clearTelegramAdminMode(env, chatId);
      await adminLog(env, chatId, "REPLY_STUDENT", userId, replyText.slice(0, 300));
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u0644\u0631\u062F \u0627\u062A\u0633\u062C\u0644 \u0648\u0647\u064A\u0638\u0647\u0631 \u0644\u0644\u0637\u0627\u0644\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.", reply_markup: { inline_keyboard: [
        [{ text: "\u{1F4AC} \u0631\u0633\u0627\u0626\u0644 \u062C\u062F\u064A\u062F\u0629", callback_data: "bridge_messages" }],
        [{ text: "\u{1F3AB} \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A", callback_data: "bridge_reports" }]
      ] } });
      return;
    }
  }
  if (callback) {
    if (callback.id) await safeTelegramAnswer(env, callback.id);
    const data = String(callback.data || "");
    if (data === "bridge_reports") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramBridgeReports(env, chatId);
      return;
    }
    if (data === "bridge_messages") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramBridgeMessages(env, chatId);
      return;
    }
    if (data === "bridge_analysis") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramBridgeAnalysis(env, chatId);
      return;
    }
    if (data.startsWith("bridge_report_status:")) {
      const p = data.split(":"), status = p[1], id = p.slice(2).join(":");
      if (!["in_progress", "resolved"].includes(status)) return;
      await ensureBridgeTools(env);
      const report = await env.DB.prepare("SELECT user_id FROM student_reports WHERE id=?").bind(id).first();
      if (!report) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0628\u0644\u0627\u063A \u0645\u0634 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      await env.DB.prepare("UPDATE student_reports SET status=?,updated_at=? WHERE id=?").bind(status, Date.now(), id).run();
      if (status === "resolved") await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), report.user_id, "\u062A\u0645 \u062D\u0644 \u0627\u0644\u0628\u0644\u0627\u063A \u0631\u0642\u0645 " + id.slice(0, 8) + ". \u0644\u0648 \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0644\u0633\u0647 \u0645\u0648\u062C\u0648\u062F\u0629 \u0627\u0628\u0639\u062A\u0644\u0646\u0627 \u0631\u0633\u0627\u0644\u0629.", Date.now()).run();
      await adminLog(env, chatId, "REPORT_STATUS", id, status);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: status === "resolved" ? "\u2705 \u062A\u0645 \u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0628\u0644\u0627\u063A \u0648\u0625\u0628\u0644\u0627\u063A \u0627\u0644\u0637\u0627\u0644\u0628." : "\u{1F6E0}\uFE0F \u062A\u0645 \u062A\u062D\u0648\u064A\u0644 \u0627\u0644\u0628\u0644\u0627\u063A \u0625\u0644\u0649 \u0642\u064A\u062F \u0627\u0644\u062D\u0644.", reply_markup: { inline_keyboard: [[{ text: "\u{1F3AB} \u0628\u0627\u0642\u064A \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A", callback_data: "bridge_reports" }]] } });
      return;
    }
    if (data.startsWith("srr:")) {
      const p = data.split(":"), status = p[1], id = p.slice(2).join(":");
      if (!["in_review", "resolved", "rejected"].includes(status)) return;
      const report = await env.DB.prepare("SELECT id,reporter_id FROM study_room_reports WHERE id=?").bind(id).first();
      if (!report) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0628\u0644\u0627\u063A \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      await env.DB.prepare("UPDATE study_room_reports SET status=?,updated_at=? WHERE id=?").bind(status, Date.now(), id).run();
      const label = status === "in_review" ? "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629" : status === "resolved" ? "\u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644" : "\u0645\u0631\u0641\u0648\u0636 \u0628\u0639\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629";
      if (status !== "in_review") await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), report.reporter_id, "\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u062D\u0627\u0644\u0629 \u0628\u0644\u0627\u063A \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u0631\u0642\u0645 " + id.slice(0, 8) + " \u0625\u0644\u0649: " + label + ".", Date.now()).run();
      await adminLog(env, chatId, "STUDY_ROOM_REPORT_STATUS", id, status);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0628\u0644\u0627\u063A \u063A\u0631\u0641\u0629 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u0625\u0644\u0649: " + label });
      return;
    }
    if (data.startsWith("crs:")) {
      const p = data.split(":"), status = p[1], id = p.slice(2).join(":");
      if (!["in_review", "resolved", "rejected"].includes(status)) return;
      const report = await env.DB.prepare("SELECT id,reporter_id FROM community_reports WHERE id=?").bind(id).first();
      if (!report) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      await env.DB.prepare("UPDATE community_reports SET status=?,updated_at=? WHERE id=?").bind(status, Date.now(), id).run();
      const label = status === "in_review" ? "\u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629" : status === "resolved" ? "\u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644" : "\u0645\u0631\u0641\u0648\u0636 \u0628\u0639\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629";
      if (status === "resolved" || status === "rejected") {
        await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), report.reporter_id, "\u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u062D\u0627\u0644\u0629 \u0628\u0644\u0627\u063A\u0643 \u0631\u0642\u0645 " + id.slice(0, 8) + " \u0625\u0644\u0649: " + label + ".", Date.now()).run();
      }
      await adminLog(env, chatId, "COMMUNITY_REPORT_STATUS", id, status);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0644\u0627\u063A \u0625\u0644\u0649: " + label, reply_markup: { inline_keyboard: [[{ text: "\u{1F6A8} \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0645\u0641\u062A\u0648\u062D\u0629", callback_data: "bridge_reports" }]] } });
      return;
    }
    if (data.startsWith("bridge_report_reply:")) {
      const id = data.slice("bridge_report_reply:".length);
      await ensureBridgeTools(env);
      const report = await env.DB.prepare("SELECT user_id FROM student_reports WHERE id=?").bind(id).first();
      if (!report) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0628\u0644\u0627\u063A \u0645\u0634 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      await setTelegramAdminMode(env, chatId, "bridge_reply", { userId: String(report.user_id), reportId: id });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u270D\uFE0F \u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u062F \u0627\u0644\u0644\u064A \u0647\u064A\u0648\u0635\u0644 \u0644\u0644\u0637\u0627\u0644\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.\n\u0628\u0644\u0627\u063A: " + id.slice(0, 8), reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data.startsWith("competition_award_approve:")) {
      const p = data.split(":");
      const months = Math.max(1, Math.min(3, Number(p[1]) || 1));
      const requestId = p.slice(2).join(":");
      const row = await env.DB.prepare("SELECT vr.id,vr.user_id,vr.status,vr.receipt_file_id,u.name,u.email FROM verification_requests vr JOIN users u ON u.id=vr.user_id WHERE vr.id=?").bind(requestId).first();
      if (!row || !String(row.receipt_file_id || "").startsWith("competition_award:")) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0637\u0644\u0628 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u0634 \u062A\u0627\u0628\u0639 \u0644\u0645\u0633\u0627\u0628\u0642\u0629." });
        return;
      }
      if (String(row.status) !== "pending") {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0637\u0644\u0628 \u0627\u062A\u0631\u0627\u062C\u0639 \u0641\u064A\u0647 \u0628\u0627\u0644\u0641\u0639\u0644: " + String(row.status) });
        return;
      }
      const now = Date.now();
      const current = await env.DB.prepare("SELECT expires_at FROM subscriptions WHERE user_id=? AND status='active' AND expires_at>? ORDER BY expires_at DESC LIMIT 1").bind(String(row.user_id), now).first();
      const start = Math.max(now, Number(current?.expires_at || 0)), expires = start + months * 30 * 864e5, subId = randomHex(16);
      await env.DB.batch([
        env.DB.prepare("INSERT INTO subscriptions(id,user_id,status,started_at,expires_at,created_at,updated_at) VALUES(?,?,'active',?,?,?,?)").bind(subId, String(row.user_id), start, expires, now, now),
        env.DB.prepare("UPDATE verification_requests SET status='approved',reviewed_at=?,reviewed_by=?,subscription_id=? WHERE id=? AND status='pending'").bind(now, chatId, subId, requestId),
        env.DB.prepare("UPDATE users SET verified=1,updated_at=? WHERE id=?").bind(now, String(row.user_id)),
        env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), String(row.user_id), "\u2705 \u062A\u0645 \u0627\u0639\u062A\u0645\u0627\u062F \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0624\u0642\u062A\u0629 \u0644\u062D\u0633\u0627\u0628\u0643 \u0644\u0645\u062F\u0629 " + months * 30 + " \u064A\u0648\u0645\u064B\u0627. \u062A\u0628\u062F\u0623 \u0645\u0646 " + adminFormatDate(start) + " \u0648\u062A\u0646\u062A\u0647\u064A \u0641\u064A " + adminFormatDate(expires) + ".", now)
      ]);
      await adminLog(env, chatId, "APPROVE_COMPETITION_VERIFICATION", String(row.user_id), months + " months");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u0627\u0639\u062A\u0645\u0627\u062F \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0624\u0642\u062A\u0629\n\n\u{1F464} " + String(row.name || "\u2014") + "\n\u2709\uFE0F " + String(row.email || "\u2014") + "\n\u{1F4C5} \u0627\u0644\u0645\u062F\u0629: " + months * 30 + " \u064A\u0648\u0645\n\u23F3 \u062A\u0646\u062A\u0647\u064A: " + adminFormatDate(expires), reply_markup: { inline_keyboard: [[{ text: "\u{1F4B3} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642", callback_data: "dash_verifications" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
      return;
    }
    if (data.startsWith("competition_award_reject:")) {
      const requestId = data.slice("competition_award_reject:".length);
      const row = await env.DB.prepare("SELECT vr.id,vr.user_id,vr.status,vr.receipt_file_id,u.name FROM verification_requests vr JOIN users u ON u.id=vr.user_id WHERE vr.id=?").bind(requestId).first();
      if (!row || !String(row.receipt_file_id || "").startsWith("competition_award:")) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0637\u0644\u0628 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u0634 \u062A\u0627\u0628\u0639 \u0644\u0645\u0633\u0627\u0628\u0642\u0629." });
        return;
      }
      if (String(row.status) !== "pending") {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0644\u0637\u0644\u0628 \u0627\u062A\u0631\u0627\u062C\u0639 \u0641\u064A\u0647 \u0628\u0627\u0644\u0641\u0639\u0644: " + String(row.status) });
        return;
      }
      const now = Date.now();
      await env.DB.batch([
        env.DB.prepare("UPDATE verification_requests SET status='rejected',reviewed_at=?,reviewed_by=?,rejection_reason='Competition award request declined' WHERE id=? AND status='pending'").bind(now, chatId, requestId),
        env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), String(row.user_id), "\u062A\u0645\u062A \u0645\u0631\u0627\u062C\u0639\u0629 \u0637\u0644\u0628 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0627\u0644\u0645\u0631\u062A\u0628\u0637 \u0628\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629\u060C \u0648\u0644\u0645 \u062A\u062A\u0645 \u0627\u0644\u0645\u0648\u0627\u0641\u0642\u0629 \u0639\u0644\u064A\u0647 \u062D\u0627\u0644\u064A\u064B\u0627. \u0644\u0648 \u0645\u062D\u062A\u0627\u062C \u062A\u0648\u0636\u064A\u062D \u062A\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0646 \u0642\u0633\u0645 \u0627\u0644\u062F\u0639\u0645.", now)
      ]);
      await adminLog(env, chatId, "REJECT_COMPETITION_VERIFICATION", String(row.user_id), requestId);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u062A\u0645 \u0631\u0641\u0636 \u0637\u0644\u0628 \u062C\u0627\u0626\u0632\u0629 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0625\u0628\u0644\u0627\u063A \u0627\u0644\u0641\u0627\u0626\u0632." });
      return;
    }
    if (data.startsWith("bridge_message_reply:")) {
      await setTelegramAdminMode(env, chatId, "bridge_reply", { userId: data.slice("bridge_message_reply:".length) });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4AC} \u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u062A\u0643 \u0644\u0644\u0637\u0627\u0644\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "bridge_poll_create") {
      await setTelegramAdminMode(env, chatId, "bridge_poll_question", {});
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4CA} \u0625\u0646\u0634\u0627\u0621 \u0627\u0633\u062A\u0637\u0644\u0627\u0639\n\n\u0627\u0628\u0639\u062A \u0633\u0624\u0627\u0644 \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "bridge_poll_confirm") {
      const st = await getTelegramAdminState(env, chatId), p = st.payload || {};
      if (st.mode !== "bridge_poll_confirm" || !p.question || !Array.isArray(p.options) || p.options.length < 2) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u0646\u0627\u0642\u0635. \u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F." });
        return;
      }
      await ensureBridgeTools(env);
      const id = randomHex(10), now = Date.now(), hours = Math.min(720, Math.max(1, Number(p.hours) || 24));
      await env.DB.prepare("INSERT INTO site_polls(id,question,options_json,active,expires_at,created_at) VALUES(?,?,?,1,?,?)").bind(id, p.question, JSON.stringify(p.options), now + hours * 36e5, now).run();
      await clearTelegramAdminMode(env, chatId);
      await adminLog(env, chatId, "CREATE_POLL", id, p.question);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u0627\u062A\u0646\u0634\u0631 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.\n\u{1F4CA} " + p.question + "\n\u23F3 \u0627\u0644\u0645\u062F\u0629: " + hours + " \u0633\u0627\u0639\u0629", reply_markup: { inline_keyboard: [[{ text: "\u{1F4CA} \u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u062C\u062F\u064A\u062F", callback_data: "bridge_poll_create" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
      return;
    }
    if (data === "dash_improve") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramImprovementIdeas(env, chatId);
      return;
    }
    if (data === "dash_missions") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramDailyMissions(env, chatId);
      return;
    }
    if (data.startsWith("mission_info:")) {
      await sendTelegramMissionInfo(env, chatId, data.slice("mission_info:".length));
      return;
    }
    if (data.startsWith("mission_done:")) {
      await completeTelegramMission(env, chatId, data.slice("mission_done:".length));
      return;
    }
    if (data === "dash_center") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCommandCenter(env, chatId);
      return;
    }
    if (data === "dash_diagnostics") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramDiagnostics(env, chatId);
      return;
    }
    if (data === "admin_nl_maintenance_on" || data === "admin_nl_maintenance_off") {
      const enabled = data === "admin_nl_maintenance_on";
      await setAdminSetting(env, "maintenance", enabled ? "1" : "0");
      await adminLog(env, chatId, enabled ? "ENABLE_MAINTENANCE" : "DISABLE_MAINTENANCE", "maintenance", "natural_language_command");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: enabled ? "\u{1F534} \u062A\u0645 \u062A\u0641\u0639\u064A\u0644 \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0628\u0623\u0645\u0631 \u0645\u0624\u0643\u062F." : "\u{1F7E2} \u062A\u0645 \u0625\u064A\u0642\u0627\u0641 \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0648\u0627\u0644\u0645\u0648\u0642\u0639 \u0645\u062A\u0627\u062D \u0644\u0644\u0632\u0648\u0627\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u{1F9EA} \u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0646\u0638\u0627\u0645", callback_data: "dash_diagnostics" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
      return;
    }
    if (data === "dash_live") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramLive(env, chatId);
      return;
    }
    if (data === "dash_growth") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramGrowth(env, chatId);
      return;
    }
    if (data === "dash_security") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramSecurity(env, chatId);
      return;
    }
    if (data === "dash_data") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramDataCenter(env, chatId);
      return;
    }
    if (data === "dash_alerts") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAlerts(env, chatId);
      return;
    }
    if (data === "dash_campaigns") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCampaigns(env, chatId);
      return;
    }
    if (data === "dash_competitions") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCompetitions(env, chatId);
      return;
    }
    if (data === "competition_create") {
      await clearTelegramAdminMode(env, chatId);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F3C6} \u0627\u062E\u062A\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0627\u0644\u0623\u0648\u0644:", reply_markup: { inline_keyboard: [[{ text: "\u{1F4DA} \u0627\u0644\u0645\u0646\u0647\u062C \u0648\u0627\u0644\u062F\u0631\u062C\u0627\u062A", callback_data: "competition_kind:curriculum" }], [{ text: "\u{1F4C5} \u062A\u062D\u062F\u064A \u064A\u0648\u0645\u064A", callback_data: "competition_kind:daily" }], [{ text: "\u{1F389} \u062A\u0631\u0641\u064A\u0647 \u0648\u062C\u0648\u0627\u0626\u0632", callback_data: "competition_kind:fun" }], [{ text: "\u26A1 \u0645\u0646\u0627\u0641\u0633\u0629 \u0645\u0628\u0627\u0634\u0631\u0629", callback_data: "competition_kind:live" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_competitions" }]] } });
      return;
    }
    if (data.startsWith("competition_kind:")) {
      const kind = data.slice(17);
      if (!["curriculum", "daily", "fun", "live"].includes(kind)) return;
      await setTelegramAdminMode(env, chatId, "competition_create_title", { kind });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u270D\uFE0F \u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0627\u0644\u062C\u062F\u064A\u062F\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_competitions" }]] } });
      return;
    }
    if (data.startsWith("competition_view:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCompetitionDetails(env, chatId, data.slice(17));
      return;
    }
    if (data.startsWith("competition_add_question:")) {
      const id = data.slice(25);
      await setTelegramAdminMode(env, chatId, "competition_question", { competitionId: id });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u270D\uFE0F \u0627\u0628\u0639\u062A \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0627\u0644\u0634\u0643\u0644: \u0627\u0644\u0633\u0624\u0627\u0644 | \u0627\u062E\u062A\u064A\u0627\u0631 1 | \u0627\u062E\u062A\u064A\u0627\u0631 2 | \u0627\u062E\u062A\u064A\u0627\u0631 3 | \u0627\u062E\u062A\u064A\u0627\u0631 4 | \u0631\u0642\u0645 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 (1-4)." });
      return;
    }
    if (data.startsWith("competition_publish:")) {
      const id = data.slice(20);
      await ensureCompetitionTables(env);
      const c = await env.DB.prepare("SELECT status,questions_json FROM site_competitions WHERE id=?").bind(id).first();
      if (!c) {
        await sendTelegramCompetitions(env, chatId);
        return;
      }
      let qs = [];
      try {
        qs = JSON.parse(c.questions_json || "[]");
      } catch {
      }
      if (String(c.status) !== "published" && qs.length === 0) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0644\u0627\u0632\u0645 \u062A\u0636\u064A\u0641 \u0633\u0624\u0627\u0644 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0642\u0628\u0644 \u0627\u0644\u0646\u0634\u0631." });
        return;
      }
      const status = String(c.status) === "published" ? "draft" : "published";
      await env.DB.prepare("UPDATE site_competitions SET status=? WHERE id=?").bind(status, id).run();
      await adminLog(env, chatId, "COMPETITION_STATUS", id, status);
      await sendTelegramCompetitionDetails(env, chatId, id);
      return;
    }
    if (data.startsWith("competition_draw:")) {
      await drawTelegramCompetitionWinner(env, chatId, data.slice(17));
      return;
    }
    if (data === "dash_home") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramDashboard(env, chatId);
      return;
    }
    if (data === "dash_stats") {
      await sendTelegramDashboard(env, chatId);
      return;
    }
    if (data === "dash_payment") {
      await setTelegramAdminMode(env, chatId, "payment_phone");
      await sendTelegramPaymentSettings(env, chatId);
      return;
    }
    if (data === "dash_verifications") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramVerifications(env, chatId);
      return;
    }
    if (data.startsWith("verification_view:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendVerificationRequestDetails(env, chatId, data.slice(18));
      return;
    }
    if (data.startsWith("verification_approve:")) {
      await approveVerification(env, chatId, data.slice(21));
      return;
    }
    if (data.startsWith("verification_reject:")) {
      await clearTelegramAdminMode(env, chatId);
      await rejectVerification(env, chatId, data.slice(20));
      return;
    }
    if (data.startsWith("verification_cancel:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendVerificationRequestDetails(env, chatId, data.slice(20));
      return;
    }
    if (data.startsWith("verification_custom:")) {
      const requestId = data.slice(20);
      await setTelegramAdminMode(env, chatId, "verification_custom_months", { requestId });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u270F\uFE0F \u0627\u0643\u062A\u0628 \u0639\u062F\u062F \u0627\u0644\u0634\u0647\u0648\u0631 \u0645\u0646 1 \u0625\u0644\u0649 120.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_verifications" }]] } });
      return;
    }
    if (data.startsWith("verification_months:")) {
      const parts = data.split(":");
      const months = Number(parts[1]);
      const requestId = parts.slice(2).join(":");
      await clearTelegramAdminMode(env, chatId);
      try {
        await activateVerification(env, chatId, requestId, months);
      } catch (e) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F " + (e instanceof Error ? e.message : String(e)).slice(0, 500) });
      }
      return;
    }
    if (data === "dash_users") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramUsers(env, chatId, 1);
      return;
    }
    if (data.startsWith("users_page:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramUsers(env, chatId, Number(data.slice(11)) || 1);
      return;
    }
    if (data === "dash_recent") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramRecentUsers(env, chatId);
      return;
    }
    if (data === "dash_search") {
      await setTelegramAdminMode(env, chatId, "user_search");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F50E} \u0627\u0628\u0639\u062A \u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0631\u0642\u0645 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u062F\u0648\u0631 \u0639\u0644\u064A\u0647.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "dash_traffic") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramTraffic(env, chatId);
      return;
    }
    if (data === "dash_traffic30") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramTrafficDetailed(env, chatId);
      return;
    }
    if (data === "global_notification_send") {
      const state2 = await getTelegramAdminState(env, chatId);
      if (text && /^(بلاغات|بلاغات الطلاب|تذاكر الدعم)$/.test(text)) {
        await clearTelegramAdminMode(env, chatId);
        await sendTelegramBridgeReports(env, chatId);
        return;
      }
      if (text && /^(رسائل الموقع|رسائل الطلاب|صندوق الرسائل)$/.test(text)) {
        await clearTelegramAdminMode(env, chatId);
        await sendTelegramBridgeMessages(env, chatId);
        return;
      }
      if (text && /^(حلل الاعطال|تحليل الاعطال|حلل المشاكل|مساعد الاعطال)$/.test(text)) {
        await clearTelegramAdminMode(env, chatId);
        await sendTelegramBridgeAnalysis(env, chatId);
        return;
      }
      if (text && /^(استطلاع جديد|اعمل استطلاع|انشاء استطلاع)$/.test(text)) {
        await setTelegramAdminMode(env, chatId, "bridge_poll_question", {});
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4CA} \u0627\u0628\u0639\u062A \u0633\u0624\u0627\u0644 \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
        return;
      }
      if (state2.mode === "bridge_reply" && text) {
        const userId = String(state2.payload?.userId || "");
        if (!userId) {
          await clearTelegramAdminMode(env, chatId);
          await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u062A\u0639\u0630\u0631 \u062A\u062D\u062F\u064A\u062F \u0627\u0644\u0637\u0627\u0644\u0628." });
          return;
        }
        await ensureBridgeTools(env);
        await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), userId, text.slice(0, 2e3), Date.now()).run();
        if (state2.payload?.reportId) await env.DB.prepare("UPDATE student_reports SET admin_reply=?,updated_at=? WHERE id=?").bind(text.slice(0, 2e3), Date.now(), String(state2.payload.reportId)).run();
        await clearTelegramAdminMode(env, chatId);
        await adminLog(env, chatId, "REPLY_STUDENT", userId, text.slice(0, 300));
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u0627\u0644\u0631\u062F \u0627\u062A\u0633\u062C\u0644 \u0648\u0647\u064A\u0638\u0647\u0631 \u0644\u0644\u0637\u0627\u0644\u0628 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u{1F4AC} \u0631\u0633\u0627\u0626\u0644 \u062C\u062F\u064A\u062F\u0629", callback_data: "bridge_messages" }], [{ text: "\u{1F3AB} \u0627\u0644\u0628\u0644\u0627\u063A\u0627\u062A", callback_data: "bridge_reports" }]] } });
        return;
      }
      if (state2.mode === "bridge_poll_question" && text) {
        await setTelegramAdminMode(env, chatId, "bridge_poll_options", { question: text.slice(0, 240) });
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F5F3}\uFE0F \u0627\u0628\u0639\u062A \u0627\u0644\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u062A \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0641\u0627\u0635\u0644\u0629 \u0639\u0631\u0628\u064A\u0629 \u0623\u0648 \u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629.\n\u0645\u062B\u0627\u0644: \u062C\u062F\u0648\u0644 \u0645\u0630\u0627\u0643\u0631\u0629\u060C \u0628\u0646\u0643 \u0623\u0633\u0626\u0644\u0629\u060C \u0648\u0636\u0639 \u062C\u0645\u0627\u0639\u064A", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
        return;
      }
      if (state2.mode === "bridge_poll_options" && text) {
        const options = text.split(/[,،\n]/).map((x) => x.trim()).filter(Boolean).slice(0, 8);
        if (options.length < 2) {
          await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0644\u0627\u0632\u0645 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644. \u0627\u0628\u0639\u062A\u0647\u0645 \u0645\u0641\u0635\u0648\u0644\u064A\u0646 \u0628\u0641\u0648\u0627\u0635\u0644." });
          return;
        }
        await setTelegramAdminMode(env, chatId, "bridge_poll_confirm", { ...state2.payload, options, hours: 24 });
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4CA} \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639\n\n" + String(state2.payload?.question || "") + "\n\n" + options.map((x, i) => i + 1 + ". " + x).join("\n") + "\n\n\u0627\u0644\u0645\u062F\u0629 \u0627\u0644\u0627\u0641\u062A\u0631\u0627\u0636\u064A\u0629 24 \u0633\u0627\u0639\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u{1F680} \u0646\u0634\u0631 \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639", callback_data: "bridge_poll_confirm" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
        return;
      }
      if (state2.mode !== "global_notification_confirm") {
        await sendTelegramGlobalNotifications(env, chatId);
        return;
      }
      await safeTelegramAnswer(env, callback.id, "\u23F3 \u062C\u0627\u0631\u064A \u0627\u0644\u0625\u0631\u0633\u0627\u0644...");
      await createGlobalNotification(env, chatId, state2.payload);
      return;
    }
    if (data === "dash_community_posts") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCommunityPosts(env, chatId);
      return;
    }
    if (data === "dash_community_manager") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramCommunityManager(env, chatId);
      return;
    }
    if (data === "dash_undo_last") {
      await clearTelegramAdminMode(env, chatId);
      await undoLastAdminOperation(env, chatId);
      return;
    }
    if (data === "assistant_post_confirm") {
      const pending = await getTelegramAdminState(env, chatId);
      if (pending.mode !== "assistant_post_confirm" || !pending.payload?.title || !pending.payload?.content) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0627\u0646\u062A\u0647\u062A \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0623\u0648 \u0644\u0645 \u062A\u0639\u062F \u0645\u0648\u062C\u0648\u062F\u0629. \u0627\u0641\u062A\u062D \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0648\u0627\u0628\u062F\u0623 \u0645\u0646 \u062C\u062F\u064A\u062F." });
        return;
      }
      await publishTelegramCommunityPost(env, chatId, pending.payload);
      return;
    }
    if (data === "dash_admin_assistant") {
      await setTelegramAdminMode(env, chatId, "admin_assistant", {});
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F916} \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A \u0627\u0644\u0630\u0643\u064A \u0644\u062B\u0627\u0646\u0648\u064A\u0629\n\n\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0623\u0648 \u0627\u0637\u0644\u0628 \u062A\u062D\u0644\u064A\u0644\u064B\u0627 \u0623\u0648 \u0627\u0642\u062A\u0631\u0627\u062D\u064B\u0627 \u0628\u0627\u0644\u0639\u0631\u0628\u064A\u060C \u0648\u0633\u064A\u062C\u064A\u0628\u0643 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0627\u0639\u062A\u0645\u0627\u062F\u064B\u0627 \u0639\u0644\u0649 \u0633\u064A\u0627\u0642 \u0627\u0644\u0645\u0646\u0635\u0629. \u064A\u0642\u062F\u0631 \u0643\u0645\u0627\u0646 \u064A\u0641\u062A\u062D \u0644\u0643 \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u062F\u0639\u0648\u0645\u0629.\n\n\u0623\u0645\u062B\u0644\u0629: \xAB\u0625\u0632\u0627\u064A \u0623\u0632\u0648\u062F \u062A\u0641\u0627\u0639\u0644 \u0627\u0644\u0637\u0644\u0627\u0628\u061F\xBB \u0623\u0648 \xAB\u062D\u0644\u0644 \u0622\u062E\u0631 \u0645\u0634\u0627\u0643\u0644 \u0627\u0644\u0645\u0646\u0635\u0629\xBB \u0623\u0648 \xAB\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u0635\u0629\xBB.\n\n\u0644\u0644\u062E\u0631\u0648\u062C \u0627\u0643\u062A\u0628 \xAB\u0625\u0644\u063A\u0627\u0621\xBB. ", reply_markup: { inline_keyboard: [[{ text: "\u{1F4CA} \u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u0635\u0629", callback_data: "admin_assistant_summary" }], [{ text: "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "dash_community_manager" }], [{ text: "\u21A9\uFE0F \u0627\u0644\u062A\u0631\u0627\u062C\u0639", callback_data: "dash_undo_last" }], [{ text: "\u274C \u0625\u063A\u0644\u0627\u0642", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "admin_assistant_summary") {
      await clearTelegramAdminMode(env, chatId);
      await answerTelegramAdminAssistant(env, chatId, "\u0645\u0644\u062E\u0635 \u0627\u0644\u0645\u0646\u0635\u0629");
      return;
    }
    if (data.startsWith("community_post_delete:")) {
      const id = data.slice("community_post_delete:".length);
      const post = await env.DB.prepare("SELECT id,title,deleted_at FROM community_posts WHERE id=?").bind(id).first();
      if (!post) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      if (post.deleted_at) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0645\u062E\u0641\u064A \u0628\u0627\u0644\u0641\u0639\u0644." });
        return;
      }
      await env.DB.prepare("UPDATE community_posts SET deleted_at=? WHERE id=?").bind(Date.now(), id).run();
      await recordAdminUndo(env, chatId, "RESTORE_COMMUNITY_POST", id, { title: post.title });
      await adminLog(env, chatId, "HIDE_COMMUNITY_POST", id, String(post.title || ""));
      await sendTelegramCommunityManager(env, chatId);
      return;
    }
    if (data.startsWith("community_post_restore:")) {
      const id = data.slice("community_post_restore:".length);
      const post = await env.DB.prepare("SELECT id,title,deleted_at FROM community_posts WHERE id=?").bind(id).first();
      if (!post) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." });
        return;
      }
      if (!post.deleted_at) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0638\u0627\u0647\u0631 \u0628\u0627\u0644\u0641\u0639\u0644." });
        return;
      }
      await env.DB.prepare("UPDATE community_posts SET deleted_at=NULL WHERE id=?").bind(id).run();
      await recordAdminUndo(env, chatId, "DELETE_COMMUNITY_POST", id, { title: post.title });
      await adminLog(env, chatId, "RESTORE_COMMUNITY_POST", id, String(post.title || ""));
      await sendTelegramCommunityManager(env, chatId);
      return;
    }
    if (data === "community_post_add") {
      await setTelegramAdminMode(env, chatId, "community_post_title", {});
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4F0} \u0625\u0646\u0634\u0627\u0621 \u0645\u0646\u0634\u0648\u0631 \u0631\u0633\u0645\u064A \u0644\u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629\n\n\u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 (\u062D\u062F \u0623\u0642\u0635\u0649 120 \u062D\u0631\u0641).", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "community_post_publish") {
      const state2 = await getTelegramAdminState(env, chatId);
      if (state2.mode !== "community_post_confirm") {
        await sendTelegramCommunityPosts(env, chatId);
        return;
      }
      await publishTelegramCommunityPost(env, chatId, state2.payload);
      return;
    }
    if (data === "dash_global_notifications") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramGlobalNotifications(env, chatId);
      return;
    }
    if (data === "global_notification_add") {
      await setTelegramAdminMode(env, chatId, "global_notification_title", {});
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E2} \u0625\u0636\u0627\u0641\u0629 \u0625\u0634\u0639\u0627\u0631 \u0639\u0627\u0645\n\n\u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0634\u0639\u0627\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data.startsWith("global_notification_delete:")) {
      const id = data.slice("global_notification_delete:".length);
      const notification = await env.DB.prepare("SELECT id,title,enabled FROM global_notifications WHERE id=?").bind(id).first();
      if (notification && Number(notification.enabled) !== 0) {
        await env.DB.prepare("UPDATE global_notifications SET enabled=0 WHERE id=?").bind(id).run();
        await recordAdminUndo(env, chatId, "DISABLE_GLOBAL_NOTIFICATION", id, { title: notification.title });
        await adminLog(env, chatId, "DISABLE_GLOBAL_NOTIFICATION", id, String(notification.title || ""));
      }
      await sendTelegramGlobalNotifications(env, chatId);
      return;
    }
    if (data === "dash_global_lectures") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramGlobalLectures(env, chatId);
      return;
    }
    if (data === "global_lecture_add") {
      await setTelegramAdminMode(env, chatId, "global_lecture_title", {});
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DA} \u0625\u0636\u0627\u0641\u0629 \u0645\u0635\u062F\u0631 \u0639\u0627\u0645\n\n\u0627\u0628\u0639\u062A \u0627\u0633\u0645 \u0627\u0644\u0645\u0635\u062F\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data.startsWith("global_lecture_delete:")) {
      const id = data.slice("global_lecture_delete:".length);
      const row = await env.DB.prepare("SELECT title FROM global_lectures WHERE id=?").bind(id).first();
      if (row) {
        await env.DB.prepare("UPDATE global_lectures SET enabled=0,updated_at=? WHERE id=?").bind(Date.now(), id).run();
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F5D1}\uFE0F \u062A\u0645 \u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0639\u0627\u0645: " + String(row.title), reply_markup: { inline_keyboard: [[{ text: "\u{1F4DA} \u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A", callback_data: "dash_global_lectures" }]] } });
      } else await sendTelegramGlobalLectures(env, chatId);
      return;
    }
    if (data === "dash_tools") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAdminTools(env, chatId);
      return;
    }
    if (data === "admin_activity") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAdminActivity(env, chatId);
      return;
    }
    if (data === "admin_report") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAdminReport(env, chatId);
      return;
    }
    if (data === "admin_maintenance") {
      await clearTelegramAdminMode(env, chatId);
      await toggleMaintenance(env, chatId);
      return;
    }
    if (data === "admin_announcements") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAnnouncements(env, chatId);
      return;
    }
    if (data === "announcement_add") {
      await setTelegramAdminMode(env, chatId, "announcement_title");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E2} \u0625\u0636\u0627\u0641\u0629 \u0625\u0639\u0644\u0627\u0646 \u0644\u0644\u0645\u0648\u0642\u0639\n\n\u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0639\u0644\u0627\u0646.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "announcement_location_top" || data === "announcement_location_center" || data === "announcement_location_modal") {
      const state2 = await getTelegramAdminState(env, chatId);
      const placement = data.endsWith("top") ? "top" : data.endsWith("center") ? "center" : "modal";
      const payload = { ...state2.payload, placement };
      if (placement === "modal") {
        await setTelegramAdminMode(env, chatId, "announcement_duration", payload);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F6A8} Popup \u0643\u0628\u064A\u0631\n\n\u0643\u0627\u0645 \u062B\u0627\u0646\u064A\u0629 \u064A\u0641\u0636\u0644 \u0638\u0627\u0647\u0631\u061F\n\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0645\u0646 1 \u0625\u0644\u0649 60.\n\u0645\u062B\u0627\u0644: 5", reply_markup: { inline_keyboard: [[{ text: "\u26A1 5 \u062B\u0648\u0627\u0646\u064A", callback_data: "announcement_duration_5" }, { text: "\u26A1 10 \u062B\u0648\u0627\u0646\u064A", callback_data: "announcement_duration_10" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      } else {
        await setTelegramAdminMode(env, chatId, "announcement_type", payload);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E6} \u0627\u062E\u062A\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u0638\u0647\u0648\u0631:", reply_markup: { inline_keyboard: [
          [{ text: "\u{1F44B} \u0623\u0648\u0644 \u062F\u062E\u0648\u0644 \u0641\u0642\u0637", callback_data: "announcement_type_first" }],
          [{ text: "\u{1F4CC} \u062B\u0627\u0628\u062A", callback_data: "announcement_type_fixed" }],
          [{ text: "\u23F1\uFE0F \u0645\u0624\u0642\u062A", callback_data: "announcement_type_temporary" }],
          [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
        ] } });
      }
      return;
    }
    if (data === "announcement_duration_5" || data === "announcement_duration_10") {
      const state2 = await getTelegramAdminState(env, chatId);
      const durationSec = data.endsWith("_5") ? 5 : 10;
      await setTelegramAdminMode(env, chatId, "announcement_type", { ...state2.payload, durationSec });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E6} \u0627\u062E\u062A\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u0638\u0647\u0648\u0631:", reply_markup: { inline_keyboard: [
        [{ text: "\u{1F44B} \u0623\u0648\u0644 \u062F\u062E\u0648\u0644 \u0641\u0642\u0637", callback_data: "announcement_type_first" }],
        [{ text: "\u{1F4CC} \u062B\u0627\u0628\u062A", callback_data: "announcement_type_fixed" }],
        [{ text: "\u23F1\uFE0F \u0645\u0624\u0642\u062A", callback_data: "announcement_type_temporary" }],
        [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
      ] } });
      return;
    }
    if (data === "announcement_type_first" || data === "announcement_type_fixed") {
      const state2 = await getTelegramAdminState(env, chatId);
      await setTelegramAdminMode(env, chatId, "announcement_button_text", { ...state2.payload, type: data.endsWith("_first") ? "first" : "fixed" });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F518} \u0632\u0631 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\n\n\u0627\u0628\u0639\u062A \u0627\u0633\u0645 \u0627\u0644\u0632\u0631\u060C \u0623\u0648 \u0627\u0636\u063A\u0637 \u062A\u062E\u0637\u064A \u0644\u0648 \u0645\u0634 \u0639\u0627\u064A\u0632 \u0632\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u23ED\uFE0F \u062A\u062E\u0637\u064A", callback_data: "announcement_skip_button" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "announcement_type_temporary") {
      const state2 = await getTelegramAdminState(env, chatId);
      await setTelegramAdminMode(env, chatId, "announcement_duration_hours", { ...state2.payload, type: "temporary" });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u23F1\uFE0F \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0645\u0624\u0642\u062A\n\n\u0627\u0628\u0639\u062A \u0645\u062F\u0629 \u0638\u0647\u0648\u0631 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0628\u0627\u0644\u0633\u0627\u0639\u0627\u062A.\n\u0645\u062B\u0627\u0644: 24", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "announcement_skip_button") {
      const state2 = await getTelegramAdminState(env, chatId);
      await createSiteAnnouncement(env, chatId, { ...state2.payload, buttonText: "", buttonUrl: "" });
      return;
    }
    if (data === "announcement_toggle") {
      await clearTelegramAdminMode(env, chatId);
      await toggleSiteAnnouncement(env, chatId);
      return;
    }
    if (data === "announcement_delete") {
      await clearTelegramAdminMode(env, chatId);
      await deleteSiteAnnouncement(env, chatId);
      return;
    }
    if (data === "dash_cleanup") {
      await clearTelegramAdminMode(env, chatId);
      await cleanupAdminData(env, chatId);
      return;
    }
    if (data === "dash_auth") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramAuthStats(env, chatId);
      return;
    }
    if (data === "dash_wa") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramWhatsAppStats(env, chatId);
      return;
    }
    if (data === "dash_system") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramSystem(env, chatId);
      return;
    }
    if (data.startsWith("user_view:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramUserDetails(env, chatId, data.slice(10));
      return;
    }
    if (data.startsWith("user_logout:")) {
      await clearTelegramAdminMode(env, chatId);
      await logoutUserSessions(env, chatId, data.slice(11));
      await adminLog(env, chatId, "LOGOUT_USER", data.slice(11));
      return;
    }
    if (data.startsWith("user_delete:")) {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramUserActionConfirm(env, chatId, data.slice(12), "delete");
      return;
    }
    if (data.startsWith("user_delete_confirm:")) {
      await clearTelegramAdminMode(env, chatId);
      await deleteUser(env, chatId, data.slice(20));
      return;
    }
    if (data === "dash_broadcast") {
      await setTelegramAdminMode(env, chatId, "broadcast");
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E2} \u0627\u0628\u0639\u062A\u0644\u064A \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0644\u064A \u0639\u0627\u064A\u0632 \u062A\u0628\u0639\u062A\u0647\u0627 \u0644\u0643\u0644 \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0627\u0644\u0645\u0633\u062C\u0644\u0629.\n\n\u26A0\uFE0F \u0628\u0639\u062F \u0645\u0627 \u062A\u0628\u0639\u062A\u0647\u0627 \u0647\u0639\u0631\u0636 \u0639\u0644\u064A\u0643 \u062A\u0623\u0643\u064A\u062F \u0642\u0628\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0644\u0644\u062C\u0645\u064A\u0639.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "dash_email_broadcast") {
      await startTelegramEmailFlow(env, chatId);
      return;
    }
    if (data.startsWith("email_aud:")) {
      const aud = data.slice(10);
      if (aud === "custom") {
        await setTelegramAdminMode(env, chatId, "email2_custom", { audience: "custom" });
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0635\u0642 \u0627\u0644\u0625\u064A\u0645\u064A\u0644\u0627\u062A (\u0648\u0627\u062D\u062F \u0641\u064A \u0643\u0644 \u0633\u0637\u0631 \u0623\u0648 \u0645\u0641\u0635\u0648\u0644\u0629 \u0628\u0645\u0633\u0627\u0641\u0629/\u0641\u0627\u0635\u0644\u0629).", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
        return;
      }
      await setTelegramAdminMode(env, chatId, "email2_subject", { audience: aud === "active" ? "active" : "all" });
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 (Subject).", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
      return;
    }
    if (data === "email_go") {
      const state2 = await getTelegramAdminState(env, chatId);
      const pl = state2.payload || {};
      if (state2.mode !== "email2_pending" || !pl.subject || !pl.message) {
        await clearTelegramAdminMode(env, chatId);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u0645\u0641\u064A\u0634 \u062D\u0645\u0644\u0629 \u0645\u0639\u0644\u0651\u0642\u0629. \u0627\u0628\u062F\u0623 \u0645\u0646 /email" });
        return;
      }
      await clearTelegramAdminMode(env, chatId);
      try {
        const r = await createEmailCampaign(env, String(pl.audience || "all"), parseEmailList(pl.custom), String(pl.subject), String(pl.message), chatId);
        await adminLog(env, chatId, "EMAIL_CAMPAIGN", r.id, String(pl.subject).slice(0, 120) + " total=" + r.total);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F680} \u0627\u0644\u062D\u0645\u0644\u0629 \u0628\u062F\u0623\u062A: " + r.total + " \u0645\u0633\u062A\u0644\u0645" + (r.days > 1 ? " (\u0639\u0644\u0649 " + r.days + " \u0623\u064A\u0627\u0645 \u0628\u0633\u0628\u0628 \u0627\u0644\u062D\u062F \u0627\u0644\u064A\u0648\u0645\u064A)" : "") + "\n\u062A\u0627\u0628\u0639\u0647\u0627 \u0628\u0640 /email_status \u0648\u0623\u0648\u0642\u0641\u0647\u0627 \u0628\u0640 /email_stop", reply_markup: { inline_keyboard: [[{ text: "\u{1F4CA} \u0627\u0644\u062D\u0627\u0644\u0629", callback_data: "email_status" }, { text: "\u23F9\uFE0F \u0625\u064A\u0642\u0627\u0641", callback_data: "email_stop" }]] } });
        ctx_kick(env);
      } catch (e) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F " + (e instanceof Error ? e.message : String(e)).slice(0, 500) });
      }
      return;
    }
    if (data === "email_status") {
      await sendTelegramEmailStatus(env, chatId);
      return;
    }
    if (data === "email_stop") {
      await stopTelegramEmail(env, chatId);
      return;
    }
    if (data === "dash_broadcast_confirm") {
      const state2 = await getTelegramAdminState(env, chatId);
      const pending = String(state2.payload?.message || "").trim();
      if (!pending) {
        await clearTelegramAdminMode(env, chatId);
        await sendTelegramDashboard(env, chatId);
        return;
      }
      await clearTelegramAdminMode(env, chatId);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u23F3 \u062C\u0627\u0631\u064A \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u062D\u0645\u0644\u0629 \u0644\u0643\u0644 \u0627\u0644\u0623\u0631\u0642\u0627\u0645..." });
      try {
        const result = await broadcastWhatsApp(env, pending);
        await adminLog(env, chatId, "WHATSAPP_BROADCAST", "all", pending);
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F4E2} \u0646\u062A\u064A\u062C\u0629 \u0627\u0644\u062D\u0645\u0644\u0629", "", "\u{1F465} \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: " + result.total, "\u2705 \u062A\u0645 \u0627\u0644\u0625\u0631\u0633\u0627\u0644: " + result.sent, "\u274C \u0641\u0634\u0644: " + result.failed, result.errors.length ? "\n\u0623\u0645\u062B\u0644\u0629 \u0644\u0644\u0623\u062E\u0637\u0627\u0621:\n" + result.errors.join("\n") : ""].join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
      } catch (e) {
        await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u062A\u0639\u0630\u0631 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u062D\u0645\u0644\u0629: " + (e instanceof Error ? e.message : String(e)).slice(0, 700), reply_markup: { inline_keyboard: [[{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
      }
      return;
    }
    if (data === "dash_cancel") {
      await clearTelegramAdminMode(env, chatId);
      await sendTelegramDashboard(env, chatId);
      return;
    }
    return;
  }
  const text = String(message2?.text || "").trim();
  await ensureAdminTools(env);
  const state = await getTelegramAdminState(env, chatId);
  if (state.mode === "admin_assistant" && text) {
    await answerTelegramAdminAssistant(env, chatId, text);
    return;
  }
  if (state.mode === "community_post_title" && text) {
    const title = text.trim().slice(0, 120);
    if (title.length < 2) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0642\u0635\u064A\u0631 \u062C\u062F\u064B\u0627. \u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0623\u0648\u0636\u062D." });
      return;
    }
    await setTelegramAdminMode(env, chatId, "community_post_content", { title });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DD} \u062A\u0645\u0627\u0645\u060C \u0627\u0628\u0639\u062A \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 (\u062D\u062F \u0623\u0642\u0635\u0649 4000 \u062D\u0631\u0641).", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "community_post_content" && text) {
    const content = text.trim().slice(0, 4e3);
    if (content.length < 3) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0642\u0635\u064A\u0631 \u062C\u062F\u064B\u0627. \u0627\u0628\u0639\u062A \u062A\u0641\u0627\u0635\u064A\u0644 \u0623\u0643\u062A\u0631." });
      return;
    }
    await setTelegramAdminMode(env, chatId, "community_post_confirm", { ...state.payload, content });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F440} \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0627\u0644\u0631\u0633\u0645\u064A\n\n\u{1F4F0} " + String(state.payload?.title || "") + "\n\n" + content + "\n\n\u0647\u064A\u0638\u0647\u0631 \u0641\u064A \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629 \u0628\u0627\u0633\u0645 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0648\u0628\u062A\u0645\u064A\u064A\u0632 \u0631\u0633\u0645\u064A. \u062A\u0646\u0634\u0631\u0647\u061F", reply_markup: { inline_keyboard: [
      [{ text: "\u{1F680} \u0646\u0634\u0631 \u0641\u064A \u0627\u0644\u0645\u062C\u062A\u0645\u0639", callback_data: "community_post_publish" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
    ] } });
    return;
  }
  if (state.mode === "global_notification_title" && text) {
    await setTelegramAdminMode(env, chatId, "global_notification_message", { title: text.slice(0, 140) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DD} \u0627\u0628\u0639\u062A \u0646\u0635 \u0627\u0644\u0625\u0634\u0639\u0627\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "global_notification_message" && text) {
    await setTelegramAdminMode(env, chatId, "global_notification_confirm", { ...state.payload, message: text.slice(0, 2e3) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F3AF} \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u062C\u0627\u0647\u0632 \u0644\u0644\u0625\u0631\u0633\u0627\u0644 \u0643\u0640 Push \u062D\u0642\u064A\u0642\u064A \u0639\u0644\u0649 \u0627\u0644\u0623\u062C\u0647\u0632\u0629.\n\n\u0627\u0636\u063A\u0637 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0622\u0646.", reply_markup: { inline_keyboard: [
      [{ text: "\u{1F680} \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0622\u0646", callback_data: "global_notification_send" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
    ] } });
    return;
  }
  if (state.mode === "global_lecture_title" && text) {
    await setTelegramAdminMode(env, chatId, "global_lecture_subject", { title: text.slice(0, 160) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4D6} \u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0627\u062F\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "global_lecture_subject" && text) {
    await setTelegramAdminMode(env, chatId, "global_lecture_url", { ...state.payload, subject_name: text.slice(0, 100) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F517} \u0627\u0628\u0639\u062A \u0631\u0627\u0628\u0637 \u0627\u0644\u0645\u0635\u062F\u0631.\n\u0644\u0627\u0632\u0645 \u064A\u0628\u062F\u0623 \u0628\u0640 https:// \u0623\u0648 http://", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "global_lecture_url" && text) {
    if (!/^https?:\/\//i.test(text)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0627\u0632\u0645 \u064A\u0628\u062F\u0623 \u0628\u0640 https:// \u0623\u0648 http://" });
      return;
    }
    await createGlobalLecture(env, chatId, { ...state.payload, url: text });
    return;
  }
  if (state.mode === "announcement_title" && text) {
    await setTelegramAdminMode(env, chatId, "announcement_message", { title: text.slice(0, 120) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DD} \u062A\u0645\u0627\u0645. \u0627\u0628\u0639\u062A \u0646\u0635 \u0627\u0644\u0625\u0639\u0644\u0627\u0646 \u0627\u0644\u0644\u064A \u0647\u064A\u0638\u0647\u0631 \u0644\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "announcement_message" && text) {
    await setTelegramAdminMode(env, chatId, "announcement_location", { title: String(state.payload?.title || ""), message: text.slice(0, 2e3) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4CD} \u062D\u062F\u062F \u0645\u0643\u0627\u0646 \u0627\u0644\u0625\u0639\u0644\u0627\u0646:", reply_markup: { inline_keyboard: [
      [{ text: "\u2B06\uFE0F \u0623\u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062D\u0629", callback_data: "announcement_location_top" }],
      [{ text: "\u{1F3AF} \u0646\u0635 \u0627\u0644\u0635\u0641\u062D\u0629", callback_data: "announcement_location_center" }],
      [{ text: "\u{1F6A8} \u0625\u0639\u0644\u0627\u0646 \u0643\u0628\u064A\u0631 Popup", callback_data: "announcement_location_modal" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
    ] } });
    return;
  }
  if (state.mode === "announcement_duration" && text) {
    const seconds = Number(text.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(seconds) || seconds < 1 || seconds > 60) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0643\u062A\u0628 \u0639\u062F\u062F \u062B\u0648\u0627\u0646\u064A \u0628\u064A\u0646 1 \u064860." });
      return;
    }
    await setTelegramAdminMode(env, chatId, "announcement_type", { ...state.payload, durationSec: Math.round(seconds) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4E6} \u0627\u062E\u062A\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u0638\u0647\u0648\u0631:", reply_markup: { inline_keyboard: [
      [{ text: "\u{1F44B} \u0623\u0648\u0644 \u062F\u062E\u0648\u0644 \u0641\u0642\u0637", callback_data: "announcement_type_first" }],
      [{ text: "\u{1F4CC} \u062B\u0627\u0628\u062A", callback_data: "announcement_type_fixed" }],
      [{ text: "\u23F1\uFE0F \u0645\u0624\u0642\u062A", callback_data: "announcement_type_temporary" }],
      [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]
    ] } });
    return;
  }
  if (state.mode === "announcement_duration_hours" && text) {
    const hours = Number(text.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(hours) || hours < 1 || hours > 720) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0643\u062A\u0628 \u0639\u062F\u062F \u0633\u0627\u0639\u0627\u062A \u0628\u064A\u0646 1 \u0648720." });
      return;
    }
    await setTelegramAdminMode(env, chatId, "announcement_button_text", { ...state.payload, hours });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F518} \u0632\u0631 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\n\n\u0627\u0628\u0639\u062A \u0627\u0633\u0645 \u0627\u0644\u0632\u0631\u060C \u0623\u0648 \u0627\u0636\u063A\u0637 \u062A\u062E\u0637\u064A \u0644\u0648 \u0645\u0634 \u0639\u0627\u064A\u0632 \u0632\u0631.", reply_markup: { inline_keyboard: [[{ text: "\u23ED\uFE0F \u062A\u062E\u0637\u064A", callback_data: "announcement_skip_button" }], [{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "announcement_button_text" && text) {
    await setTelegramAdminMode(env, chatId, "announcement_button_url", { ...state.payload, buttonText: text.slice(0, 50) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F517} \u0627\u0628\u0639\u062A \u0627\u0644\u0631\u0627\u0628\u0637 \u0627\u0644\u0644\u064A \u064A\u0641\u062A\u062D\u0647 \u0627\u0644\u0632\u0631.\n\u0645\u062B\u0627\u0644: https://example.com", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "announcement_button_url" && text) {
    if (!/^https?:\/\//i.test(text)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0627\u0632\u0645 \u064A\u0628\u062F\u0623 \u0628\u0640 https:// \u0623\u0648 http://" });
      return;
    }
    await createSiteAnnouncement(env, chatId, { ...state.payload, buttonUrl: text.slice(0, 500) });
    return;
  }
  if (state.mode === "email2_custom" && text && !text.startsWith("/")) {
    const list = parseEmailList(text);
    await setTelegramAdminMode(env, chatId, "email2_subject", { audience: "custom", custom: list.join("\n") });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0633\u062A\u0644\u0645\u062A " + list.length + " \u0639\u0646\u0648\u0627\u0646. \u0627\u0628\u0639\u062A \u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 (Subject).", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "email2_subject" && text && !text.startsWith("/")) {
    await setTelegramAdminMode(env, chatId, "email2_body", { ...state.payload, subject: text.slice(0, 180) });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2709\uFE0F \u0627\u0628\u0639\u062A \u0646\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629.", reply_markup: { inline_keyboard: [[{ text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "email2_body" && text && !text.startsWith("/")) {
    const pl = { ...state.payload, message: text.slice(0, 8e3) };
    const p = await emailPreview(env, String(pl.audience || "all"), parseEmailList(pl.custom), String(pl.subject || ""), String(pl.message));
    await setTelegramAdminMode(env, chatId, "email2_pending", pl);
    const aud = pl.audience === "active" ? "\u0627\u0644\u0645\u0634\u062A\u0631\u0643\u064A\u0646 \u0627\u0644\u0646\u0634\u0637\u064A\u0646" : pl.audience === "custom" ? "\u0642\u0627\u0626\u0645\u0629 \u0645\u0644\u0635\u0648\u0642\u0629" : "\u0643\u0644 \u0627\u0644\u0637\u0644\u0628\u0629 \u0627\u0644\u0645\u0633\u062C\u0644\u064A\u0646";
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: ["\u{1F4DD} \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u062D\u0645\u0644\u0629", "", "\u{1F465} \u0627\u0644\u062C\u0645\u0647\u0648\u0631: " + aud, "\u{1F4EC} \u0647\u064A\u062A\u0628\u0639\u062A \u0644\u0640 " + p.count + " \u0634\u062E\u0635" + (p.days > 1 ? " (\u0639\u0644\u0649 " + p.days + " \u0623\u064A\u0627\u0645)" : ""), p.duplicates ? "\u267B\uFE0F \u0645\u0643\u0631\u0631 \u0627\u062A\u0634\u0627\u0644: " + p.duplicates : "", p.unsubscribed ? "\u{1F6AB} \u0645\u0644\u063A\u064A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643: " + p.unsubscribed : "", p.alreadySent ? "\u23ED\uFE0F \u0627\u0633\u062A\u0644\u0645 \u0646\u0641\u0633 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0642\u0628\u0644 \u0643\u062F\u0647: " + p.alreadySent : "", "", "\u{1F4CC} " + pl.subject, "", String(pl.message), "", "(\u0647\u064A\u062A\u0636\u0627\u0641 \u0631\u0627\u0628\u0637 \u0625\u0644\u063A\u0627\u0621 \u0627\u0634\u062A\u0631\u0627\u0643 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627)"].filter((x) => x !== "" || true).join("\n"), reply_markup: { inline_keyboard: [[{ text: "\u{1F4E7} \u0627\u0628\u0639\u062A \u0627\u0644\u062D\u0645\u0644\u0629", callback_data: "email_go" }, { text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "broadcast" && text) {
    await setTelegramAdminMode(env, chatId, "broadcast_pending", { message: text });
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4DD} \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0625\u0631\u0633\u0627\u0644:\n\n" + text + "\n\n\u0647\u0644 \u0623\u0646\u062A \u0645\u062A\u0623\u0643\u062F \u0625\u0646\u0643 \u0639\u0627\u064A\u0632 \u062A\u0628\u0639\u062A\u0647\u0627 \u0644\u0643\u0644 \u0623\u0631\u0642\u0627\u0645 \u0648\u0627\u062A\u0633\u0627\u0628\u061F", reply_markup: { inline_keyboard: [[{ text: "\u2705 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0625\u0631\u0633\u0627\u0644", callback_data: "dash_broadcast_confirm" }, { text: "\u274C \u0625\u0644\u063A\u0627\u0621", callback_data: "dash_cancel" }]] } });
    return;
  }
  if (state.mode === "payment_phone" && text) {
    const phone = cleanPhone(text);
    if (!validPhone(phone)) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0645\u0648\u0628\u0627\u064A\u0644 \u0635\u062D\u064A\u062D." });
      return;
    }
    await setAdminSetting(env, "payment_phone", phone);
    await clearTelegramAdminMode(env, chatId);
    await adminLog(env, chatId, "SET_PAYMENT_PHONE", "payment_phone", phone);
    await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u2705 \u062A\u0645 \u062A\u062D\u062F\u064A\u062B \u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0625\u0644\u0649:\n" + phone, reply_markup: { inline_keyboard: [[{ text: "\u{1F4B3} \u0637\u0644\u0628\u0627\u062A \u0627\u0644\u062A\u0648\u062B\u064A\u0642", callback_data: "dash_verifications" }], [{ text: "\u{1F39B}\uFE0F \u0644\u0648\u062D\u0629 \u0627\u0644\u062A\u062D\u0643\u0645", callback_data: "dash_home" }]] } });
    return;
  }
  if (state.mode === "verification_custom_months" && text) {
    const months = Number(text.replace(/[^0-9]/g, ""));
    const requestId = String(state.payload?.requestId || "");
    if (!Number.isFinite(months) || months < 1 || months > 120) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u274C \u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0634\u0647\u0648\u0631 \u0645\u0646 1 \u0625\u0644\u0649 120." });
      return;
    }
    await clearTelegramAdminMode(env, chatId);
    try {
      await activateVerification(env, chatId, requestId, months);
    } catch (e) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F " + (e instanceof Error ? e.message : String(e)).slice(0, 500) });
    }
    return;
  }
  if (state.mode === "user_search" && text) {
    await clearTelegramAdminMode(env, chatId);
    await sendTelegramUserSearch(env, chatId, text);
    return;
  }
  const dashboardTextActions = {
    "\u{1F4CA} \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629 \u0648\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A": "dash_stats",
    "\u26A1 \u0645\u0631\u0643\u0632 \u0627\u0644\u0642\u064A\u0627\u062F\u0629": "dash_center",
    "\u{1F465} \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646": "dash_users",
    "\u{1F4B3} \u0627\u0644\u062A\u0648\u062B\u064A\u0642": "dash_verifications",
    "\u{1F3AB} \u0628\u0644\u0627\u063A\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628": "bridge_reports",
    "\u{1F4AC} \u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0645\u0648\u0642\u0639": "bridge_messages",
    "\u{1F7E2} \u0646\u0634\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646": "dash_live",
    "\u{1F550} \u0622\u062E\u0631 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646": "dash_recent",
    "\u{1F4C8} \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A": "dash_traffic",
    "\u{1F4CA} \u062A\u062D\u0644\u064A\u0644\u0627\u062A 30 \u064A\u0648\u0645": "dash_traffic30",
    "\u{1F9E0} \u062A\u062D\u0644\u064A\u0644 \u0627\u0644\u0623\u0639\u0637\u0627\u0644": "bridge_analysis",
    "\u{1FA7A} \u062D\u0627\u0644\u0629 \u0627\u0644\u0646\u0638\u0627\u0645": "dash_system",
    "\u{1F50E} \u0628\u062D\u062B \u0639\u0646 \u0645\u0633\u062A\u062E\u062F\u0645": "dash_search",
    "\u{1F510} \u0627\u0644\u062F\u062E\u0648\u0644 \u0648 OTP": "dash_auth",
    "\u{1F4F1} \u0648\u0627\u062A\u0633\u0627\u0628": "dash_wa",
    "\u{1F6E0}\uFE0F \u0623\u062F\u0648\u0627\u062A \u0627\u0644\u0625\u062F\u0627\u0631\u0629": "dash_tools",
    "\u{1F4DA} \u0645\u0635\u0627\u062F\u0631 \u0627\u0644\u0645\u062D\u0627\u0636\u0631\u0627\u062A": "dash_global_lectures",
    "\u{1F3C6} \u0645\u0633\u0627\u0628\u0642\u0627\u062A \u062B\u0627\u0646\u0648\u064A\u0629": "dash_competitions",
    "\u{1F9F9} \u0645\u062F\u064A\u0631 \u0645\u062C\u062A\u0645\u0639 \u062B\u0627\u0646\u0648\u064A\u0629": "dash_community_manager",
    "\u{1F4F0} \u0645\u0646\u0634\u0648\u0631\u0627\u062A \u0627\u0644\u0645\u062C\u062A\u0645\u0639": "dash_community_posts",
    "\u{1F9E0} \u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0625\u062F\u0627\u0631\u064A": "dash_admin_assistant",
    "\u{1F3AF} \u0645\u0647\u0645\u0627\u062A \u0627\u0644\u064A\u0648\u0645": "dash_missions",
    "\u{1F4A1} \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A \u062A\u0637\u0648\u064A\u0631": "dash_improve",
    "\u{1F9EA} \u062A\u0634\u062E\u064A\u0635 \u0627\u0644\u0646\u0638\u0627\u0645": "dash_diagnostics",
    "\u{1F4E2} \u0645\u0631\u0643\u0632 \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A": "dash_global_notifications",
    "\u{1F4CA} \u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u062C\u062F\u064A\u062F": "bridge_poll_create",
    "\u{1F4E2} \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628": "dash_broadcast",
    "\u{1F4E7} \u0625\u0631\u0633\u0627\u0644 Gmail": "dash_email_broadcast",
    "\u21A9\uFE0F \u062A\u0631\u0627\u062C\u0639 \u0639\u0646 \u0622\u062E\u0631 \u0639\u0645\u0644\u064A\u0629": "dash_undo_last",
    "\u{1F504} \u062A\u062D\u062F\u064A\u062B \u0627\u0644\u0644\u0648\u062D\u0629": "dash_home"
  };
  const dashboardAction = dashboardTextActions[text];
  if (dashboardAction) {
    await handleTelegramUpdate(env, { callback_query: { id: "reply-keyboard-" + Date.now(), data: dashboardAction, message: message2 } });
    return;
  }
  if (text === "/start" || text === "/panel" || text === "/dashboard" || text === "/stats" || text === "\u{1F4CA} \u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0627\u0644\u0622\u0646") {
    await sendTelegramDashboard(env, chatId);
    return;
  }
  if (text === "/email" || text.startsWith("/email@")) {
    await startTelegramEmailFlow(env, chatId);
    return;
  }
  if (text === "/email_status") {
    await sendTelegramEmailStatus(env, chatId);
    return;
  }
  if (text === "/email_stop") {
    await stopTelegramEmail(env, chatId);
    return;
  }
  if (text === "/report") {
    await sendTelegramAdminReport(env, chatId);
    return;
  }
  if (text === "/tools") {
    await sendTelegramAdminTools(env, chatId);
    return;
  }
  if (await handleTelegramNaturalCommand(env, chatId, text)) return;
  if (text.startsWith("/waall ")) {
    const messageText = text.slice(7).trim();
    if (!messageText) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645: /waall \u0631\u0633\u0627\u0644\u062A\u0643 \u0647\u0646\u0627" });
      return;
    }
    try {
      const result = await broadcastWhatsApp(env, messageText);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u{1F4F2} \u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u062D\u0645\u0644\u0629 \u0648\u0627\u062A\u0633\u0627\u0628\n\n\u{1F465} \u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A: " + result.total + "\n\u2705 \u0646\u062C\u062D: " + result.sent + "\n\u274C \u0641\u0634\u0644: " + result.failed });
    } catch (e) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u062D\u0645\u0644\u0629 \u0648\u0627\u062A\u0633\u0627\u0628: " + (e instanceof Error ? e.message : String(e)).slice(0, 700) });
    }
    return;
  }
  if (text.startsWith("/wa ")) {
    const parts = text.split(/\s+/), phone = cleanPhone(parts[1] || ""), messageText = parts.slice(2).join(" ").trim();
    if (!validPhone(phone) || !messageText) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u0627\u0644\u0627\u0633\u062A\u062E\u062F\u0627\u0645: /wa +201xxxxxxxxx \u0631\u0633\u0627\u0644\u062A\u0643 \u0647\u0646\u0627" });
      return;
    }
    try {
      const row = await env.DB.prepare("SELECT user_id FROM user_phones WHERE phone=?").bind(phone).first();
      const result = await sendWhatsAppToUser(env, String(row?.user_id || ""), phone, messageText);
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: result.ok ? "\u2705 \u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628 \u0625\u0644\u0649 " + phone : "\u274C \u0641\u0634\u0644 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0625\u0644\u0649 " + phone + "\n" + result.error });
    } catch (e) {
      await telegramCall(env, "sendMessage", { chat_id: chatId, text: "\u26A0\uFE0F \u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u0648\u0627\u062A\u0633\u0627\u0628: " + (e instanceof Error ? e.message : String(e)).slice(0, 700) });
    }
    return;
  }
  await sendTelegramDashboard(env, chatId);
}
__name(handleTelegramUpdate, "handleTelegramUpdate");
__name2(handleTelegramUpdate, "handleTelegramUpdate");
var index_default = {
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(processEmailCampaigns(env, 6).catch((e) => console.error("email cron", e)));
  },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "POST" && (url.pathname === "/api/admin/login" || url.pathname === "/api/auth/register/start" || url.pathname === "/api/auth/forgot/start")) {
      const __ip = String(request.headers.get("CF-Connecting-IP") || "unknown");
      const __lim = url.pathname === "/api/admin/login" ? [5, "adm"] : [5, "mail"];
      try {
        if (!globalThis.__rlInit) {
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS rl_hits (k TEXT, ts INTEGER)").run();
          globalThis.__rlInit = true;
        }
        const __c = await env.DB.prepare("SELECT COUNT(*) n FROM rl_hits WHERE k = ? AND ts > ?").bind(__lim[1] + ":" + __ip, Date.now() - 36e5).first();
        if (__c && Number(__c.n) >= __lim[0]) return json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062B\u064A\u0631\u0629\u060C \u062C\u0631\u0628 \u0628\u0639\u062F \u0633\u0627\u0639\u0629." }, 429);
        await env.DB.prepare("INSERT INTO rl_hits (k, ts) VALUES (?,?)").bind(__lim[1] + ":" + __ip, Date.now()).run();
      } catch (e) {
      }
    }
    if (url.pathname.startsWith("/api/")) {
      try {
        if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": "https://thanaweya.sheenomatp.workers.dev", "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS", "access-control-allow-headers": "content-type, accept", "cache-control": "no-store" } });
        if (url.pathname === "/api/client-error" && request.method === "POST") {
          await ensureClientErrors(env);
          const b = await body(request);
          if (!b || typeof b !== "object") return json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629" }, 400);
          const ip = String(request.headers.get("CF-Connecting-IP") || "unknown").slice(0, 80);
          const sourceKey = await sha256(ip);
          const recent = await env.DB.prepare("SELECT COUNT(*) n FROM client_errors WHERE source_key=? AND created_at>?").bind(sourceKey, Date.now() - 10 * 60 * 1e3).first();
          if (Number(recent?.n || 0) >= 20) return json({ ok: true, limited: true }, 202);
          const message2 = String(b.message || "\u062E\u0637\u0623 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641").replace(/[\\r\\n\\t]+/g, " ").slice(0, 400);
          const page = String(b.page || "/").split("?")[0].split("#")[0].slice(0, 180);
          const stack = String(b.stack || "").slice(0, 1800);
          const userAgent = String(request.headers.get("User-Agent") || "").slice(0, 300);
          let userId = null;
          try {
            const u = await userFrom(request, env);
            if (u) userId = String(u.id);
          } catch {
          }
          await env.DB.prepare("INSERT INTO client_errors(id,source_key,source,page,message,stack,user_agent,user_id,created_at,resolved_at) VALUES(?,?,?,?,?,?,?,?,?,NULL)").bind(randomHex(12), sourceKey, "client", page, message2, stack, userAgent, userId, Date.now()).run();
          return json({ ok: true }, 202);
        }
        if (url.pathname !== "/api/pageview" && url.pathname !== "/api/telegram/webhook" && url.pathname !== "/api/health" && url.pathname !== "/api/health/ai" && !url.pathname.startsWith("/api/auth/")) {
          const maintenanceRead = env.DB.prepare("SELECT value FROM admin_settings WHERE key=?").bind("maintenance").first().then((row) => String(row?.value || "0")).catch(() => "0");
          const maintenance = await Promise.race([maintenanceRead, new Promise((resolve) => setTimeout(() => resolve("0"), 1500))]);
          const token = cookieValue(request);
          let ownerBypass = false;
          if (token) {
            const tokenHash = await sha256(token);
            const owner = await env.DB.prepare("SELECT u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(tokenHash, Date.now()).first().catch(() => null);
            ownerBypass = String(owner?.role || "") === "owner";
          }
          const adminToken = adminCookieValue(request);
          if (!ownerBypass && adminToken) {
            const adminHash = await sha256(adminToken);
            const adminOwner = await env.DB.prepare("SELECT u.role FROM admin_sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>?").bind(adminHash, Date.now()).first().catch(() => null);
            ownerBypass = String(adminOwner?.role || "") === "owner";
          }
          if (maintenance === "1" && !ownerBypass && url.pathname !== "/api/admin/login") return json({ error: "\u0627\u0644\u0645\u0648\u0642\u0639 \u0641\u064A \u0648\u0636\u0639 \u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u062D\u0627\u0644\u064A\u064B\u0627. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0644\u0627\u062D\u0642\u064B\u0627." }, 503, { "retry-after": "300" });
        }
        if (url.pathname === "/api/push/public-key" && request.method === "GET") {
          if (!env.VAPID_PUBLIC_KEY) return json({ error: "Push notifications are not configured" }, 503);
          return json({ publicKey: env.VAPID_PUBLIC_KEY });
        }
        if (url.pathname === "/api/push/status" && request.method === "GET") {
          await ensureSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          await ensurePushSubscriptions(env);
          const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions WHERE user_id=?").bind(u.id).first();
          return json({ enabled: Number(row?.n || 0) > 0, devices: Number(row?.n || 0) });
        }
        if (url.pathname === "/api/push/subscribe" && request.method === "POST") {
          await ensureSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), sub = validatePushSubscription(b?.subscription);
          if (!sub) return json({ error: "\u0627\u0634\u062A\u0631\u0627\u0643 Push \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          await ensurePushSubscriptions(env);
          const now = Date.now();
          await env.DB.prepare("INSERT INTO push_subscriptions(id,user_id,endpoint,p256dh,auth,user_agent,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET user_id=excluded.user_id,p256dh=excluded.p256dh,auth=excluded.auth,user_agent=excluded.user_agent,updated_at=excluded.updated_at").bind(randomHex(16), u.id, sub.endpoint, sub.p256dh, sub.auth, String(b?.userAgent || "").slice(0, 500), now, now).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/push/subscribe" && request.method === "DELETE") {
          await ensureSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), endpoint = String(b?.endpoint || "").trim();
          if (endpoint) await env.DB.prepare("DELETE FROM push_subscriptions WHERE user_id=? AND endpoint=?").bind(u.id, endpoint).run();
          else await env.DB.prepare("DELETE FROM push_subscriptions WHERE user_id=?").bind(u.id).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/global-notifications" && request.method === "GET") {
          try {
            await ensureGlobalNotifications(env);
            const now = Date.now();
            await env.DB.prepare("UPDATE global_notifications SET enabled=0 WHERE enabled=1 AND expires_at IS NOT NULL AND expires_at<=?").bind(now).run();
            const rows = await env.DB.prepare("SELECT id,title,message,type,expires_at,created_at FROM global_notifications WHERE enabled=1 AND (expires_at IS NULL OR expires_at>?) ORDER BY created_at DESC LIMIT 20").bind(now).all();
            return json({ notifications: (rows.results || []).map((x) => ({ id: String(x.id), title: String(x.title || ""), message: String(x.message || ""), type: String(x.type || "info"), expiresAt: x.expires_at ? Number(x.expires_at) : null, createdAt: Number(x.created_at || 0) })) });
          } catch (e) {
            console.error("Global notifications API failed", e);
            return json({ notifications: [] });
          }
        }
        if (url.pathname === "/api/global-lectures" && request.method === "GET") {
          try {
            const items = await getGlobalLectures(env);
            return json({ lectures: items.map((x) => ({ id: String(x.id), title: String(x.title || ""), subjectName: String(x.subject_name || ""), url: String(x.url || ""), description: String(x.description || ""), kind: String(x.kind || "link"), createdAt: Number(x.created_at || 0) })) });
          } catch (e) {
            console.error("Global lectures API failed", e);
            return json({ lectures: [] });
          }
        }
        if (url.pathname === "/api/announcement" && request.method === "GET") {
          const a = await getSiteAnnouncement(env);
          if (!a || !a.enabled) return json({ announcement: null });
          if (a.expiresAt && Number(a.expiresAt) <= Date.now()) {
            a.enabled = false;
            await saveSiteAnnouncement(env, a);
            return json({ announcement: null });
          }
          return json({ announcement: {
            id: String(a.id || ""),
            title: String(a.title || ""),
            message: String(a.message || ""),
            type: String(a.type || "fixed"),
            placement: String(a.placement || "top"),
            durationSec: Number(a.durationSec || 0),
            buttonText: String(a.buttonText || ""),
            buttonUrl: String(a.buttonUrl || ""),
            expiresAt: a.expiresAt ? Number(a.expiresAt) : null
          } });
        }
        if (url.pathname === "/api/pageview" && request.method === "POST") {
          try {
            await ensurePageViews(env);
            const day = egyptDay2();
            await env.DB.prepare("INSERT INTO site_page_views(day,created_at) VALUES(?,?)").bind(day, Date.now()).run();
          } catch (e) {
            console.error("Page view counter failed", e);
          }
          return json({ ok: true });
        }
        if (url.pathname === "/api/email/unsubscribe") {
          const e = String(url.searchParams.get("e") || "").trim().toLowerCase(), t = String(url.searchParams.get("t") || "");
          const page = /* @__PURE__ */ __name2((msg, btn = "") => new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\u062B\u0627\u0646\u0648\u064A\u0629</title><body style="font-family:system-ui,sans-serif;background:#0b1020;color:#eef;display:grid;place-items:center;min-height:100vh;margin:0"><main style="max-width:420px;padding:28px;text-align:center"><h2>\u062B\u0627\u0646\u0648\u064A\u0629</h2><p>' + msg + "</p>" + btn + "</main></body></html>", { headers: { ...SECURITY_HEADERS, "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } }), "page");
          if (!e || !t || t !== await unsubToken(env, e)) return page("\u0627\u0644\u0631\u0627\u0628\u0637 \u062F\u0647 \u0645\u0634 \u0635\u062D\u064A\u062D \u0623\u0648 \u0645\u0646\u062A\u0647\u064A.");
          await ensureEmailTables(env);
          if (request.method === "POST") {
            await env.DB.prepare("INSERT OR IGNORE INTO email_unsubscribes(email,created_at,source) VALUES(?,?,'link')").bind(e, Date.now()).run();
            return page("\u062A\u0645\u0627\u0645\u060C \u0645\u0634 \u0647\u0646\u0628\u0639\u062A\u0644\u0643 \u0631\u0633\u0627\u0626\u0644 \u062A\u0627\u0646\u064A\u0629 \u0639\u0644\u0649 " + e.replace(/[<>&"]/g, "") + ".");
          }
          return page("\u0639\u0627\u064A\u0632 \u062A\u0648\u0642\u0641 \u0631\u0633\u0627\u0626\u0644 \u062B\u0627\u0646\u0648\u064A\u0629 \u0639\u0644\u0649 " + e.replace(/[<>&"]/g, "") + "\u061F", '<form method="post"><button style="padding:12px 22px;border:0;border-radius:10px;background:#54d6a0;font-weight:700;font-size:16px">\u0623\u064A\u0648\u0647\u060C \u0623\u0644\u063A\u0650 \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643</button></form>');
        }
        if (url.pathname === "/api/telegram/webhook" && request.method === "POST") {
          const expectedSecret = await sha256(String(env.TELEGRAM_BOT_TOKEN || ""));
          const suppliedSecret = request.headers.get("X-Telegram-Bot-Api-Secret-Token") || "";
          if (!env.TELEGRAM_BOT_TOKEN || !suppliedSecret || suppliedSecret !== expectedSecret) return json({ ok: false, error: "Unauthorized" }, 401);
          const update = await body(request);
          try {
            await handleTelegramUpdate(env, update);
          } catch (e) {
            console.error("Telegram webhook error", e);
            const chatId = String(update?.message?.chat?.id ?? update?.callback_query?.message?.chat?.id ?? "");
            if (chatId && chatId === String(env.TELEGRAM_CHAT_ID)) {
              try {
                await telegramCall(env, "sendMessage", {
                  chat_id: chatId,
                  text: "\u26A0\uFE0F \u062D\u0635\u0644 \u062E\u0637\u0623 \u0623\u062B\u0646\u0627\u0621 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0623\u0645\u0631. \u062C\u0631\u0651\u0628 \u0627\u0644\u0632\u0631 \u0645\u0631\u0629 \u062A\u0627\u0646\u064A\u0629."
                });
              } catch (err) {
                console.error("Telegram error reply failed", err);
              }
            }
          }
          return json({ ok: true });
        }
        if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
          return new Response(null, { status: 204, headers: {
            "access-control-allow-origin": "https://thanaweya.sheenomatp.workers.dev",
            "access-control-allow-credentials": "true",
            "access-control-allow-methods": "GET,POST,PUT,DELETE,OPTIONS",
            "access-control-allow-headers": "content-type",
            "access-control-max-age": "86400",
            "cache-control": "no-store"
          } });
        }
        if (url.pathname === "/api/health") {
          try {
            await ensureSchema(env);
            await env.DB.prepare("SELECT 1 AS ok").first();
            return json({ ok: true, db: true });
          } catch (e) {
            console.error("D1 health check failed", e);
            return json({ ok: false, db: false, error: "D1 binding/database is not available. Check the DB binding in Cloudflare." }, 503);
          }
        }
        if (url.pathname === "/api/health/ai" && request.method === "POST") {
          if (!env.TELEGRAM_BOT_TOKEN || request.headers.get("x-thanaweya-health-token") !== env.TELEGRAM_BOT_TOKEN) return json({ error: "Not found" }, 404);
          const started = Date.now();
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS ai_health_checks (id INTEGER PRIMARY KEY AUTOINCREMENT, ok INTEGER NOT NULL, code TEXT NOT NULL, model TEXT NOT NULL, latency_ms INTEGER NOT NULL, created_at INTEGER NOT NULL)").run();
          try {
            const raw = await callGemini(env, [{ role: "user", parts: [{ text: "Return exactly a JSON object with the boolean field ok set to true." }] }], "You are an automated deployment smoke test. Return only valid JSON with ok=true.", { responseMimeType: "application/json", responseSchema: { type: "object", properties: { ok: { type: "boolean" } }, required: ["ok"] } });
            const result = JSON.parse(raw);
            if (result?.ok !== true) throw new Error("GEMINI_SMOKE_INVALID_RESPONSE");
            const latency = Date.now() - started;
            await env.DB.prepare("INSERT INTO ai_health_checks(ok,code,model,latency_ms,created_at) VALUES(1,'OK','gemini-3.5-flash-lite',?,?)").bind(latency, Date.now()).run();
            await env.DB.prepare("DELETE FROM ai_health_checks WHERE id NOT IN (SELECT id FROM ai_health_checks ORDER BY id DESC LIMIT 10)").run();
            return json({ ok: true, provider: "gemini", model: "gemini-3.5-flash-lite", latencyMs: latency });
          } catch (e) {
            const detail = String(e instanceof Error ? e.message : e || "AI_UNAVAILABLE");
            const code = detail === "NO_AI" ? "NO_AI" : detail.startsWith("AI_AUTH_ERROR:") ? "GEMINI_AUTH" : /HTTP_429/.test(detail) ? "GEMINI_QUOTA" : /HTTP_404/.test(detail) ? "GEMINI_MODEL_NOT_FOUND" : /HTTP_400/.test(detail) ? "GEMINI_BAD_REQUEST" : /TIMEOUT/.test(detail) ? "GEMINI_TIMEOUT" : "GEMINI_UNAVAILABLE";
            await env.DB.prepare("INSERT INTO ai_health_checks(ok,code,model,latency_ms,created_at) VALUES(0,?,'gemini-3.5-flash-lite',?,?)").bind(code, Date.now() - started, Date.now()).run();
            await env.DB.prepare("DELETE FROM ai_health_checks WHERE id NOT IN (SELECT id FROM ai_health_checks ORDER BY id DESC LIMIT 10)").run();
            console.error("Gemini deployment smoke test failed", code);
            return json({ ok: false, provider: "gemini", code }, 503);
          }
        }
        if (url.pathname === "/api/auth/google/config" && request.method === "GET") {
          const googleClientId = String(env.GOOGLE_CLIENT_ID || "").trim();
          return json({ enabled: Boolean(googleClientId), clientId: googleClientId });
        }
        if (url.pathname.startsWith("/api/auth/") && url.pathname !== "/api/auth/login" && url.pathname !== "/api/auth/me") {
          await ensureAuthSchema(env);
        } else if (!url.pathname.startsWith("/api/auth/") && !url.pathname.startsWith("/api/admin/") && url.pathname !== "/api/community" && !url.pathname.startsWith("/api/study-rooms") && !url.pathname.startsWith("/api/study/") && !url.pathname.startsWith("/api/social/") && !url.pathname.startsWith("/api/competitions")) {
          await ensureSchema(env);
        }
        if (url.pathname === "/api/admin/login" && request.method === "POST") {
          const b = await body(request), email = cleanEmail(b?.email), password = String(b?.password || "");
          const configured = String(env.ADMIN_PASSWORD || "");
          const storedHash = await getAdminSetting(env, "admin_password_hash", "");
          const storedSalt = await getAdminSetting(env, "admin_password_salt", "");
          if (!configured && !storedHash) return json({ error: "\u062F\u062E\u0648\u0644 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u063A\u064A\u0631 \u0645\u0647\u064A\u0623 \u0628\u0639\u062F. \u0627\u0636\u0628\u0637 ADMIN_PASSWORD \u0641\u064A \u0623\u0633\u0631\u0627\u0631 Cloudflare." }, 503);
          if (email !== "hamza@thanaweya.dev" || !password) return json({ error: "\u0627\u0644\u0628\u0631\u064A\u062F \u0623\u0648 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0627\u0644\u0645\u0627\u0644\u0643 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629." }, 401);
          const dbOk = storedHash && storedSalt ? await verifyPassword(password, storedSalt, storedHash) : false;
          const envOk = !storedHash && configured ? await sha256(password) === await sha256(configured) : false;
          if (!dbOk && !envOk) return json({ error: "\u0627\u0644\u0628\u0631\u064A\u062F \u0623\u0648 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631 \u0627\u0644\u0645\u0627\u0644\u0643 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629." }, 401);
          const owner = await env.DB.prepare("SELECT id,email,name,role FROM users WHERE id='owner-hamza' AND role='owner'").first();
          if (!owner) return json({ error: "\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0627\u0644\u0643 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A." }, 503);
          await ensureLoginAudit(env);
          const token = randomHex(32), tokenHash = await sha256(token), expires = Date.now() + SESSION_DAYS * 864e5, now = Date.now();
          await env.DB.prepare("INSERT INTO admin_sessions(id,user_id,token_hash,expires_at,created_at) VALUES(?,?,?,?,?)").bind(randomHex(16), String(owner.id), tokenHash, expires, now).run();
          await recordLogin(env, owner, request, "admin");
          return json({ ok: true, user: { email: owner.email, name: owner.name, role: "owner" } }, 200, { "set-cookie": adminSessionCookie(token) });
        }
        if (url.pathname === "/api/admin/password" && request.method === "POST") {
          const admin = await adminUserFrom(request, env);
          if (!admin) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629." }, 401);
          const b = await body(request), nextPassword = String(b?.password || "");
          if (nextPassword.length < 8) return json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0644\u0627\u0632\u0645 8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
          if (nextPassword.length > 200) return json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0637\u0648\u064A\u0644 \u062C\u062F\u064B\u0627." }, 400);
          const salt = randomHex(16), hash = await hashPassword(nextPassword, salt), now = Date.now();
          await env.DB.prepare("INSERT INTO admin_settings(key,value,updated_at) VALUES('admin_password_hash',?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(hash, now).run();
          await env.DB.prepare("INSERT INTO admin_settings(key,value,updated_at) VALUES('admin_password_salt',?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value,updated_at=excluded.updated_at").bind(salt, now).run();
          await env.DB.prepare("UPDATE users SET password_hash=?,password_salt=?,updated_at=? WHERE id='owner-hamza'").bind(hash, salt, now).run();
          await env.DB.prepare("DELETE FROM login_attempts WHERE key LIKE '%hamza@thanaweya.dev%'").run().catch(() => null);
          await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_PASSWORD_ROTATED", String(admin.id), "owner password changed from the admin panel");
          return json({ ok: true });
        }
        if (url.pathname.startsWith("/api/admin/whatsapp/")) {
          const admin = await adminUserFrom(request, env);
          if (!admin) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629." }, 401);
          const base = String(env.WA_BOT_BASE || "").trim().replace(/\/$/, "");
          const token = String(env.WA_BOT_TOKEN || "").trim();
          if (!base || !token) return json({ error: "\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0634 \u0645\u0636\u0628\u0648\u0637\u0629. \u0645\u062D\u062A\u0627\u062C WA_BOT_BASE \u0648 WA_BOT_TOKEN \u0641\u064A \u0623\u0633\u0631\u0627\u0631 Cloudflare." }, 503);
          const waPath = url.pathname.replace("/api/admin/whatsapp", "");
          if (waPath === "/students") {
            const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,COALESCE(p.phone,u.phone) AS phone FROM users u LEFT JOIN user_phones p ON p.user_id=u.id WHERE COALESCE(p.phone,u.phone) IS NOT NULL AND COALESCE(p.phone,u.phone)<>'' ORDER BY u.name LIMIT 500").all();
            const students = (rows.results || []).map((r) => ({ id: String(r.id), name: String(r.name || ""), email: String(r.email || ""), phone: String(r.phone || "").replace(/[^0-9]/g, "") })).filter((r) => r.phone.length >= 8);
            return json({ ok: true, students });
          }
          const allowed = /^\/(status|send|broadcast|recipients|settings|campaigns)(\/[A-Za-z0-9_-]+(\/stop)?)?$/.test(waPath);
          if (!allowed) return json({ error: "\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." }, 404);
          const method = request.method === "GET" ? "GET" : "POST";
          let upstreamBody = void 0;
          if (method === "POST") {
            const b = await body(request);
            if (waPath === "/send") {
              const to = String(b?.to || "").replace(/[^0-9]/g, "").slice(0, 20);
              const text2 = String(b?.text || "").trim().slice(0, 4e3);
              if (to.length < 8 || !text2) return json({ error: "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0635\u062D\u064A\u062D \u0648\u0646\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629." }, 400);
              upstreamBody = { to, text: text2 };
            } else if (waPath === "/broadcast") {
              const targets = Array.isArray(b?.targets) ? b.targets.map((t) => String(t).replace(/[^0-9]/g, "")).filter((t) => t.length >= 8).slice(0, 5e3) : [];
              const text2 = String(b?.text || "").trim().slice(0, 4e3);
              if (!targets.length) return json({ error: "\u0645\u062D\u062A\u0627\u062C \u0631\u0642\u0645 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
              if (!text2) return json({ error: "\u0627\u0643\u062A\u0628 \u0646\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629." }, 400);
              upstreamBody = { targets, text: text2 };
              if (b?.delayMs) upstreamBody.delayMs = Math.max(1e3, Math.min(6e5, Number(b.delayMs) || 0));
              if (b?.name) upstreamBody.name = String(b.name).slice(0, 80);
            } else {
              upstreamBody = b && typeof b === "object" ? b : {};
            }
          }
          let upstream;
          try {
            const target = new Request(base + "/api" + waPath, { method, headers: { "x-api-key": token, "content-type": "application/json" }, body: method === "POST" ? JSON.stringify(upstreamBody) : void 0 });
            upstream = env.WA_BOT ? await env.WA_BOT.fetch(target) : await fetch(target);
          } catch {
            return json({ error: "\u0645\u0634 \u0642\u0627\u062F\u0631 \u0623\u0648\u0635\u0644 \u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628. \u0627\u062A\u0623\u0643\u062F \u0625\u0646\u0647\u0627 \u0634\u063A\u0627\u0644\u0629." }, 502);
          }
          if (upstream.status === 401) return json({ error: "\u062A\u0648\u0643\u0646 \u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0631\u0641\u0648\u0636. \u0631\u0627\u062C\u0639 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A." }, 502);
          if (upstream.status === 503) return json({ error: "\u0627\u0644\u0628\u0648\u062A \u0645\u0634 \u0634\u063A\u0627\u0644 \u062F\u0644\u0648\u0642\u062A\u064A. \u0634\u063A\u0651\u0644\u0647 \u0648\u0628\u0639\u062F\u064A\u0646 \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A." }, 503);
          if (upstream.status === 502 || upstream.status === 504) return json({ error: "\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0634\u063A\u0627\u0644\u0629 \u0628\u0633 \u0627\u0644\u0628\u0648\u062A \u0646\u0641\u0633\u0647 \u0645\u0634 \u0648\u0627\u0635\u0644. \u0634\u063A\u0651\u0644 \u0627\u0644\u0628\u0648\u062A (start-bot.sh) \u0648\u062A\u0623\u0643\u062F \u0625\u0646\u0647 connected\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A." }, 503);
          const text = await upstream.text();
          let payload = null;
          try {
            payload = JSON.parse(text);
          } catch {
            payload = null;
          }
          if (!upstream.ok) return json({ error: payload && payload.error || "\u062E\u062F\u0645\u0629 \u0627\u0644\u0648\u0627\u062A\u0633\u0627\u0628 \u0631\u062C\u0651\u0639\u062A \u062E\u0637\u0623 (" + upstream.status + ")", upstreamStatus: upstream.status, upstreamPath: "/api" + waPath, upstreamBody: text.slice(0, 400) }, 502);
          return json(payload ?? { ok: true });
        }
        if (url.pathname === "/api/admin/session" && request.method === "GET") {
          const admin = await adminUserFrom(request, env);
          if (!admin) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629." }, 401);
          return json({ ok: true, user: { email: admin.email, name: admin.name, role: "owner" } });
        }
        if (url.pathname === "/api/admin/logout" && request.method === "POST") {
          const token = adminCookieValue(request);
          if (token) {
            await ensureLoginAudit(env);
            await env.DB.prepare("DELETE FROM admin_sessions WHERE token_hash=?").bind(await sha256(token)).run();
          }
          return json({ ok: true }, 200, { "set-cookie": clearAdminCookie() });
        }
        if (url.pathname.startsWith("/api/admin/")) {
          const admin = await adminUserFrom(request, env);
          if (!admin) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0627\u0644\u0643 \u0623\u0648\u0644\u064B\u0627." }, 401);
          if (String(admin.role || "") !== "owner") return json({ error: "\u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D. \u0644\u0648\u062D\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0644\u0644\u0645\u0627\u0644\u0643 \u0641\u0642\u0637." }, 403);
          await ensureBridgeTools(env);
          await ensureAdminTools(env);
          if (url.pathname === "/api/admin/users" && request.method === "GET") {
            const q = String(url.searchParams.get("q") || "").trim().slice(0, 100);
            const like = "%" + q + "%";
            const rows = await env.DB.prepare("SELECT u.id,u.name,u.email,u.role,u.verified,u.email_verified_at,u.created_at,u.updated_at,p.phone,(SELECT COUNT(*) FROM sessions s WHERE s.user_id=u.id AND s.expires_at>?) AS active_sessions FROM users u LEFT JOIN user_phones p ON p.user_id=u.id WHERE (?='' OR u.name LIKE ? OR u.email LIKE ? OR COALESCE(p.phone,'') LIKE ?) ORDER BY u.created_at DESC LIMIT 100").bind(Date.now(), q, like, like, like).all();
            return json({ ok: true, users: rows.results || [] });
          }
          if (url.pathname === "/api/admin/user-action" && request.method === "POST") {
            const b = await body(request), id = String(b?.id || ""), action = String(b?.action || "");
            if (!id || id === "owner-hamza") return json({ error: "\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u0646\u0641\u064A\u0630 \u0627\u0644\u0625\u062C\u0631\u0627\u0621 \u0639\u0644\u0649 \u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0627\u0644\u0643." }, 400);
            const user = await env.DB.prepare("SELECT id,email,name FROM users WHERE id=?").bind(id).first();
            if (!user) return json({ error: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
            if (action === "logout") {
              const r = await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_LOGOUT_USER", id, String(r.meta?.changes || 0) + " sessions");
              return json({ ok: true, changed: Number(r.meta?.changes || 0) });
            }
            if (action === "delete") {
              await env.DB.batch([
                env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(id),
                env.DB.prepare("DELETE FROM auth_codes WHERE email=?").bind(String(user.email || "")),
                env.DB.prepare("DELETE FROM user_phones WHERE user_id=?").bind(id),
                env.DB.prepare("DELETE FROM user_data WHERE user_id=?").bind(id),
                env.DB.prepare("DELETE FROM users WHERE id=?").bind(id)
              ]);
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_USER", id, String(user.email || ""));
              return json({ ok: true });
            }
            if (action === "verify") {
              await env.DB.prepare("UPDATE users SET verified=1,updated_at=? WHERE id=?").bind(Date.now(), id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_VERIFY_USER", id, String(user.email || ""));
              return json({ ok: true });
            }
            if (action === "unverify") {
              await env.DB.prepare("UPDATE users SET verified=0,updated_at=? WHERE id=?").bind(Date.now(), id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_UNVERIFY_USER", id, String(user.email || ""));
              return json({ ok: true });
            }
            return json({ error: "\u0625\u062C\u0631\u0627\u0621 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." }, 400);
          }
          if (url.pathname === "/api/admin/verifications" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT vr.id,vr.status,vr.transfer_phone,vr.created_at,vr.reviewed_at,vr.rejection_reason,u.id AS user_id,u.name,u.email FROM verification_requests vr JOIN users u ON u.id=vr.user_id ORDER BY CASE vr.status WHEN 'pending' THEN 0 ELSE 1 END,vr.created_at DESC LIMIT 100").all();
            return json({ ok: true, requests: rows.results || [], paymentPhone: await getPaymentPhone(env) });
          }
          if (url.pathname === "/api/admin/verification-decision" && request.method === "POST") {
            const b = await body(request), id = String(b?.id || ""), decision = String(b?.decision || "");
            if (!id) return json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0637\u0644\u0628 \u0645\u0637\u0644\u0648\u0628." }, 400);
            if (decision === "approve") {
              const months = Math.max(1, Math.min(120, Math.floor(Number(b?.months) || 1)));
              await activateVerification(env, String(env.TELEGRAM_CHAT_ID || admin.id), id, months);
              return json({ ok: true });
            }
            if (decision === "reject") {
              const row = await env.DB.prepare("SELECT id,user_id,status FROM verification_requests WHERE id=?").bind(id).first();
              if (!row) return json({ error: "\u0637\u0644\u0628 \u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
              if (String(row.status) !== "pending") return json({ error: "\u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644 \u0645\u0639 \u0627\u0644\u0637\u0644\u0628 \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
              await env.DB.prepare("UPDATE verification_requests SET status='rejected',reviewed_at=?,reviewed_by=? WHERE id=? AND status='pending'").bind(Date.now(), String(admin.id), id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_REJECT_VERIFICATION", String(row.user_id), id);
              return json({ ok: true });
            }
            return json({ error: "\u0642\u0631\u0627\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
          }
          if (url.pathname === "/api/admin/community" && request.method === "GET") {
            await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER)").run();
            const rows = await env.DB.prepare("SELECT p.id,p.user_id,p.subject,p.kind,p.title,p.content,p.created_at,u.name,u.email,(CASE WHEN u.role='owner' THEN 1 WHEN EXISTS(SELECT 1 FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND s.expires_at>strftime('%s','now')*1000) THEN 1 ELSE 0 END) AS verified FROM community_posts p LEFT JOIN users u ON u.id=p.user_id WHERE p.deleted_at IS NULL ORDER BY p.created_at DESC LIMIT 100").all();
            return json({ ok: true, posts: rows.results || [] });
          }
          if (url.pathname === "/api/admin/community" && request.method === "POST") {
            const b = await body(request), id = String(b?.id || ""), action = String(b?.action || "");
            if (action !== "delete" || !id) return json({ error: "\u0625\u062C\u0631\u0627\u0621 \u0623\u0648 \u0645\u0646\u0634\u0648\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
            const r = await env.DB.prepare("UPDATE community_posts SET deleted_at=? WHERE id=? AND deleted_at IS NULL").bind(Date.now(), id).run();
            if (!Number(r.meta?.changes || 0)) return json({ error: "\u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u062D\u0630\u0648\u0641." }, 404);
            await recordAdminUndo(env, String(env.TELEGRAM_CHAT_ID || admin.id), "DELETE_COMMUNITY_POST", id, {});
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_COMMUNITY_POST", id);
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/announcement" && request.method === "GET") {
            const raw = await getAdminSetting(env, "site_announcement", "");
            let announcement = null;
            try {
              announcement = raw ? JSON.parse(raw) : null;
            } catch {
            }
            return json({ ok: true, announcement });
          }
          if (url.pathname === "/api/admin/announcement" && request.method === "POST") {
            const b = await body(request), action = String(b?.action || "save");
            if (action === "delete") {
              await setAdminSetting(env, "site_announcement", "");
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_ANNOUNCEMENT");
              return json({ ok: true });
            }
            const title = String(b?.title || "").trim().slice(0, 120), message2 = String(b?.message || "").trim().slice(0, 2e3);
            const placement = ["top", "center", "modal"].includes(String(b?.placement)) ? String(b.placement) : "top";
            const type = ["first", "fixed", "temporary"].includes(String(b?.type)) ? String(b.type) : "fixed";
            const buttonText = String(b?.buttonText || "").trim().slice(0, 50), buttonUrl = String(b?.buttonUrl || "").trim().slice(0, 500);
            if (!title || !message2) return json({ error: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0645\u0637\u0644\u0648\u0628\u0627\u0646." }, 400);
            if (buttonText && !/^https?:\/\//i.test(buttonUrl)) return json({ error: "\u0631\u0627\u0628\u0637 \u0627\u0644\u0632\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
            const previous = await getAdminSetting(env, "site_announcement", "");
            let prior = null;
            try {
              prior = previous ? JSON.parse(previous) : null;
            } catch {
            }
            const a = { id: prior?.id || randomHex(12), title, message: message2, placement, type, durationSec: placement === "modal" ? Math.max(1, Math.min(60, Number(b?.durationSec) || 5)) : 0, buttonText, buttonUrl, enabled: b?.enabled === false ? false : true, createdAt: prior?.createdAt || Date.now(), expiresAt: type === "temporary" ? Date.now() + Math.max(1, Math.min(720, Number(b?.hours) || 24)) * 36e5 : null };
            await setAdminSetting(env, "site_announcement", JSON.stringify(a));
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_SAVE_ANNOUNCEMENT", a.id, title);
            return json({ ok: true, announcement: a });
          }
          if (url.pathname === "/api/admin/lectures" && request.method === "GET") {
            await ensureGlobalLectures(env);
            const rows = await env.DB.prepare("SELECT id,title,subject_name, url,description,kind,enabled,created_at,updated_at FROM global_lectures ORDER BY created_at DESC LIMIT 100").all();
            return json({ ok: true, lectures: rows.results || [] });
          }
          if (url.pathname === "/api/admin/lectures" && request.method === "POST") {
            await ensureGlobalLectures(env);
            const b = await body(request), action = String(b?.action || "save"), id = String(b?.id || "");
            if (action === "delete") {
              await env.DB.prepare("DELETE FROM global_lectures WHERE id=?").bind(id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_LECTURE", id);
              return json({ ok: true });
            }
            const title = String(b?.title || "").trim().slice(0, 160), subject = String(b?.subject_name || "").trim().slice(0, 100), link = String(b?.url || "").trim().slice(0, 1e3), description = String(b?.description || "").trim().slice(0, 1e3);
            if (!title || !subject || !/^https?:\/\//i.test(link)) return json({ error: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0631\u0627\u0628\u0637 \u0635\u062D\u064A\u062D \u0645\u0637\u0644\u0648\u0628\u064A\u0646." }, 400);
            const now = Date.now();
            if (action === "update" && id) {
              await env.DB.prepare("UPDATE global_lectures SET title=?,subject_name=?,url=?,description=?,updated_at=? WHERE id=?").bind(title, subject, link, description, now, id).run();
            } else await env.DB.prepare("INSERT INTO global_lectures(id,title,subject_name,url,description,kind,enabled,created_at,updated_at) VALUES(?,?,?,?,?,'link',1,?,?)").bind(randomHex(16), title, subject, link, description, now, now).run();
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), action === "update" ? "WEB_ADMIN_UPDATE_LECTURE" : "WEB_ADMIN_CREATE_LECTURE", id || subject, title);
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/notifications" && request.method === "GET") {
            await ensureGlobalNotifications(env);
            await ensurePushSubscriptions(env);
            const [rows, devices] = await Promise.all([
              env.DB.prepare("SELECT id,title,message,type,enabled,expires_at,created_at FROM global_notifications ORDER BY created_at DESC LIMIT 100").all(),
              env.DB.prepare("SELECT COUNT(*) AS n FROM push_subscriptions").first()
            ]);
            return json({ ok: true, notifications: rows.results || [], devices: Number(devices?.n || 0) });
          }
          if (url.pathname === "/api/admin/notifications" && request.method === "POST") {
            const b = await body(request), action = String(b?.action || "send");
            if (action === "delete") {
              await env.DB.prepare("DELETE FROM global_notifications WHERE id=?").bind(String(b?.id || "")).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_NOTIFICATION", String(b?.id || ""));
              return json({ ok: true });
            }
            const title = String(b?.title || "").trim().slice(0, 140), message2 = String(b?.message || "").trim().slice(0, 2e3), link = String(b?.url || "/").trim().slice(0, 500);
            if (!title || !message2) return json({ error: "\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0625\u0634\u0639\u0627\u0631 \u0648\u0646\u0635\u0647 \u0645\u0637\u0644\u0648\u0628\u0627\u0646." }, 400);
            if (link !== "/" && !/^https?:\/\//i.test(link)) return json({ error: "\u0627\u0644\u0631\u0627\u0628\u0637 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 http \u0623\u0648 https." }, 400);
            const result = await broadcastWebPush(env, title, message2, link);
            const now = Date.now();
            await ensureGlobalNotifications(env);
            await env.DB.prepare("INSERT INTO global_notifications(id,title,message,type,enabled,expires_at,created_at) VALUES(?,?,?,'info',1,NULL,?)").bind(randomHex(16), title, message2, now).run();
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_PUSH_BROADCAST", "all", title + " | sent=" + result.sent + " failed=" + result.failed);
            return json({ ok: true, result });
          }
          if (url.pathname === "/api/admin/polls" && request.method === "GET") {
            await ensureBridgeTools(env);
            const rows = await env.DB.prepare("SELECT p.id,p.question,p.options_json,p.active,p.expires_at,p.created_at,(SELECT COUNT(*) FROM site_poll_votes v WHERE v.poll_id=p.id) AS votes FROM site_polls p ORDER BY p.created_at DESC LIMIT 100").all();
            return json({ ok: true, polls: (rows.results || []).map((p) => {
              let options = [];
              try {
                options = JSON.parse(p.options_json || "[]");
              } catch {
              }
              return { ...p, options, votes: Number(p.votes || 0) };
            }) });
          }
          if (url.pathname === "/api/admin/polls" && request.method === "POST") {
            await ensureBridgeTools(env);
            const b = await body(request), action = String(b?.action || "create");
            if (action === "delete") {
              await env.DB.prepare("DELETE FROM site_poll_votes WHERE poll_id=?").bind(String(b?.id || "")).run();
              await env.DB.prepare("DELETE FROM site_polls WHERE id=?").bind(String(b?.id || "")).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_POLL", String(b?.id || ""));
              return json({ ok: true });
            }
            if (action === "toggle") {
              const id2 = String(b?.id || "");
              await env.DB.prepare("UPDATE site_polls SET active=CASE WHEN active=1 THEN 0 ELSE 1 END WHERE id=?").bind(id2).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_TOGGLE_POLL", id2);
              return json({ ok: true });
            }
            const question = String(b?.question || "").trim().slice(0, 240), options = Array.isArray(b?.options) ? b.options.map((x) => String(x).trim().slice(0, 100)).filter(Boolean).slice(0, 8) : [];
            if (!question || options.length < 2) return json({ error: "\u0627\u0644\u0633\u0624\u0627\u0644 \u0648\u0627\u062E\u062A\u064A\u0627\u0631\u0627\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0645\u0637\u0644\u0648\u0628\u0627\u0646." }, 400);
            const hours = Math.max(1, Math.min(720, Number(b?.hours) || 24)), now = Date.now();
            const id = randomHex(10);
            await env.DB.prepare("INSERT INTO site_polls(id,question,options_json,active,expires_at,created_at) VALUES(?,?,?,1,?,?)").bind(id, question, JSON.stringify(options), now + hours * 36e5, now).run();
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_CREATE_POLL", id, question);
            return json({ ok: true, id });
          }
          if (url.pathname === "/api/admin/errors" && request.method === "GET") {
            await ensureClientErrors(env);
            const status = String(url.searchParams.get("status") || "open") === "all" ? "all" : "open";
            const rows = await env.DB.prepare("SELECT id,source,page,message,stack,user_agent,user_id,created_at,resolved_at FROM client_errors " + (status === "all" ? "" : "WHERE resolved_at IS NULL ") + "ORDER BY created_at DESC LIMIT 200").all();
            const counts = await env.DB.prepare("SELECT COUNT(*) total,SUM(CASE WHEN resolved_at IS NULL THEN 1 ELSE 0 END) open FROM client_errors").first();
            return json({ ok: true, errors: rows.results || [], counts: { total: Number(counts?.total || 0), open: Number(counts?.open || 0) } });
          }
          if (url.pathname === "/api/admin/errors/resolve" && request.method === "POST") {
            await ensureClientErrors(env);
            const b = await body(request), id = String(b?.id || "").trim(), action = String(b?.action || "resolve");
            if (!id) return json({ error: "\u062D\u062F\u062F \u0627\u0644\u062E\u0637\u0623 \u0627\u0644\u0645\u0637\u0644\u0648\u0628." }, 400);
            if (action === "reopen") await env.DB.prepare("UPDATE client_errors SET resolved_at=NULL WHERE id=?").bind(id).run();
            else await env.DB.prepare("UPDATE client_errors SET resolved_at=? WHERE id=?").bind(Date.now(), id).run();
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_CLIENT_ERROR", id, action === "reopen" ? "\u0625\u0639\u0627\u062F\u0629 \u0641\u062A\u062D \u062E\u0637\u0623" : "\u062D\u0644 \u062E\u0637\u0623");
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/system" && request.method === "GET") {
            const checks = [];
            const run = /* @__PURE__ */ __name2(async (label, fn) => {
              const start = Date.now();
              try {
                await fn();
                checks.push({ label, ok: true, ms: Date.now() - start });
              } catch {
                checks.push({ label, ok: false, ms: Date.now() - start });
              }
            }, "run");
            await run("D1 / \u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", async () => {
              const x = await env.DB.prepare("SELECT 1 AS ok").first();
              if (Number(x?.ok) !== 1) throw new Error("db");
            });
            await run("\u0627\u0644\u062C\u062F\u0627\u0648\u0644 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629", async () => {
              await env.DB.prepare("SELECT (SELECT COUNT(*) FROM users) u,(SELECT COUNT(*) FROM sessions) s,(SELECT COUNT(*) FROM user_data) d").first();
            });
            await run("\u0627\u0644\u062A\u0648\u062B\u064A\u0642 \u0648\u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643\u0627\u062A", async () => {
              await env.DB.prepare("SELECT (SELECT COUNT(*) FROM verification_requests) v,(SELECT COUNT(*) FROM subscriptions) s").first();
            });
            await run("\u0633\u062C\u0644 \u0627\u0644\u0646\u0634\u0627\u0637", async () => {
              await env.DB.prepare("SELECT COUNT(*) n FROM admin_activity").first();
            });
            await run("\u0625\u0634\u0639\u0627\u0631\u0627\u062A Push", async () => {
              await ensurePushSubscriptions(env);
              await env.DB.prepare("SELECT COUNT(*) n FROM push_subscriptions").first();
            });
            return json({ ok: true, checks, config: { ai: !!String(env.GEMINI_API_KEY || "").trim(), telegram: !!(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID), email: !!String(env.GOOGLE_APPS_SCRIPT_URL || "").trim(), whatsapp: !!String(env.WA_BOT_TOKEN || "").trim(), push: !!(env.VAPID_PUBLIC_KEY && env.VAPID_PRIVATE_KEY && env.VAPID_SUBJECT) } });
          }
          if (url.pathname === "/api/admin/traffic" && request.method === "GET") {
            await ensurePageViews(env);
            const rows = await env.DB.prepare("SELECT day,COUNT(*) AS visits FROM site_page_views WHERE day>=date(?, '-29 day') GROUP BY day ORDER BY day DESC").bind(egyptDay2()).all();
            const users = await env.DB.prepare("SELECT COUNT(*) n FROM users").first();
            return json({ ok: true, days: rows.results || [], users: Number(users?.n || 0) });
          }
          if (url.pathname === "/api/admin/messages" && request.method === "GET") {
            await ensureBridgeTools(env);
            const userId = String(url.searchParams.get("userId") || "").slice(0, 120);
            const rows = userId ? await env.DB.prepare("SELECT m.id,m.user_id,m.sender,m.message,m.read_at,m.created_at,u.name,u.email FROM admin_messages m JOIN users u ON u.id=m.user_id WHERE m.user_id=? ORDER BY m.created_at DESC LIMIT 100").bind(userId).all() : await env.DB.prepare("SELECT m.id,m.user_id,m.sender,m.message,m.read_at,m.created_at,u.name,u.email FROM admin_messages m JOIN users u ON u.id=m.user_id WHERE m.user_id IN (SELECT user_id FROM admin_messages GROUP BY user_id ORDER BY MAX(created_at) DESC LIMIT 150) ORDER BY m.created_at DESC LIMIT 750").all();
            return json({ ok: true, messages: rows.results || [] });
          }
          if (url.pathname === "/api/admin/messages/read" && request.method === "POST") {
            await ensureBridgeTools(env);
            const b = await body(request), userId = String(b?.userId || "").slice(0, 120);
            if (!userId) return json({ error: "\u062D\u062F\u062F \u0645\u062D\u0627\u062F\u062B\u0629 \u0627\u0644\u0637\u0627\u0644\u0628." }, 400);
            await env.DB.prepare("UPDATE admin_messages SET read_at=? WHERE user_id=? AND sender='user' AND read_at IS NULL").bind(Date.now(), userId).run();
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/messages" && request.method === "POST") {
            await ensureBridgeTools(env);
            const b = await body(request), userId = String(b?.userId || ""), message2 = String(b?.message || "").trim().slice(0, 2e3);
            if (!userId || !message2) return json({ error: "\u062D\u062F\u062F \u0627\u0644\u0637\u0627\u0644\u0628 \u0648\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u062F." }, 400);
            const user = await env.DB.prepare("SELECT id FROM users WHERE id=?").bind(userId).first();
            if (!user) return json({ error: "\u062D\u0633\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
            const now = Date.now();
            await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), userId, message2, now).run();
            await env.DB.prepare("UPDATE admin_messages SET read_at=? WHERE user_id=? AND sender='user' AND read_at IS NULL").bind(now, userId).run();
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_REPLY_MESSAGE", userId, message2.slice(0, 300));
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/activity" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 100").all();
            return json({ ok: true, activity: rows.results || [] });
          }
          if (url.pathname === "/api/admin/payment-phone" && (request.method === "GET" || request.method === "POST")) {
            if (request.method === "GET") return json({ ok: true, phone: await getPaymentPhone(env) });
            const b = await body(request), phone = cleanPhone(b?.phone || "");
            if (phone && !validPhone(phone)) return json({ error: "\u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
            await setAdminSetting(env, "payment_phone", phone);
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_SET_PAYMENT_PHONE", "payment_phone", phone);
            return json({ ok: true, phone });
          }
          if (url.pathname.startsWith("/api/admin/email/")) {
            await ensureEmailTables(env);
            const sub = url.pathname.replace("/api/admin/email/", "");
            const adminId = String(env.TELEGRAM_CHAT_ID || admin.id);
            if (sub === "audience" && request.method === "GET") {
              const [all, act, un] = await Promise.all([resolveEmailAudience(env, "all", []), resolveEmailAudience(env, "active", []), env.DB.prepare("SELECT COUNT(*) n FROM email_unsubscribes").first()]);
              return json({ ok: true, all: all.recipients.length, active: act.recipients.length, duplicates: all.duplicates, testAccounts: all.testAccounts, unsubscribed: Number(un?.n || 0), dailyLimit: Number(await getAdminSetting(env, "email_daily_limit", "90")) || 90 });
            }
            if (sub === "preview" && request.method === "POST") {
              const b = await body(request);
              const p = await emailPreview(env, String(b?.audience || "all"), parseEmailList(b?.emails), String(b?.subject || ""), String(b?.message || ""));
              return json({ ok: true, count: p.count, alreadySent: p.alreadySent, duplicates: p.duplicates, invalid: p.invalid, unsubscribed: p.unsubscribed, testAccounts: p.testAccounts, dailyLimit: p.dailyLimit, days: p.days, sample: p.sample });
            }
            if (sub === "campaigns" && request.method === "POST") {
              const b = await body(request);
              if (b?.confirm !== true) return json({ error: "\u0644\u0627\u0632\u0645 \u062A\u0623\u0643\u064A\u062F \u0635\u0631\u064A\u062D." }, 400);
              try {
                const r = await createEmailCampaign(env, String(b?.audience || "all"), parseEmailList(b?.emails), String(b?.subject || ""), String(b?.message || ""), adminId);
                await adminLog(env, adminId, "WEB_ADMIN_EMAIL_CAMPAIGN", r.id, String(b?.subject || "").slice(0, 120) + " total=" + r.total);
                ctx.waitUntil(processEmailCampaigns(env, 3).catch((e) => console.error("email tick", e)));
                return json({ ok: true, ...r });
              } catch (e) {
                return json({ error: e instanceof Error ? e.message : "\u062A\u0639\u0630\u0631 \u0628\u062F\u0621 \u0627\u0644\u062D\u0645\u0644\u0629." }, 400);
              }
            }
            if (sub === "campaigns" && request.method === "GET") {
              const rows = await env.DB.prepare("SELECT id FROM email_campaigns ORDER BY created_at DESC LIMIT 20").all();
              const list = [];
              for (const r of rows.results || []) list.push(await emailCampaignStats(env, String(r.id)));
              return json({ ok: true, campaigns: list });
            }
            const m = sub.match(/^campaigns\/(ec_[a-f0-9]+)(?:\/(stop|resume|tick))?$/);
            if (m) {
              const id = m[1], act = m[2] || "";
              if (!act && request.method === "GET") {
                const c = await emailCampaignStats(env, id);
                if (!c) return json({ error: "\u0627\u0644\u062D\u0645\u0644\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629." }, 404);
                const rc = await env.DB.prepare("SELECT email,status,error,sent_at FROM email_campaign_recipients WHERE campaign_id=? ORDER BY rowid").bind(id).all();
                return json({ ok: true, campaign: c, recipients: rc.results || [] });
              }
              if (act === "stop" && request.method === "POST") {
                await env.DB.prepare("UPDATE email_campaigns SET status='stopped',finished_at=?,note=NULL WHERE id=? AND status='sending'").bind(Date.now(), id).run();
                await adminLog(env, adminId, "WEB_ADMIN_EMAIL_STOP", id, "");
                return json({ ok: true, campaign: await emailCampaignStats(env, id) });
              }
              if (act === "resume" && request.method === "POST") {
                const other = await env.DB.prepare("SELECT id FROM email_campaigns WHERE status='sending' LIMIT 1").first();
                if (other) return json({ error: "\u0641\u064A\u0647 \u062D\u0645\u0644\u0629 \u062A\u0627\u0646\u064A\u0629 \u0634\u063A\u0627\u0644\u0629." }, 400);
                await env.DB.prepare("UPDATE email_campaigns SET status='sending',finished_at=NULL WHERE id=? AND status='stopped'").bind(id).run();
                return json({ ok: true, campaign: await emailCampaignStats(env, id) });
              }
              if (act === "tick" && request.method === "POST") {
                await processEmailCampaigns(env, 3);
                return json({ ok: true, campaign: await emailCampaignStats(env, id) });
              }
            }
            if (sub === "unsubscribes" && request.method === "GET") {
              const r = await env.DB.prepare("SELECT email,created_at,source FROM email_unsubscribes ORDER BY created_at DESC LIMIT 200").all();
              return json({ ok: true, unsubscribes: r.results || [] });
            }
            if (sub === "unsubscribes" && request.method === "POST") {
              const b = await body(request);
              const e = String(b?.email || "").trim().toLowerCase();
              if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)) return json({ error: "\u0625\u064A\u0645\u064A\u0644 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
              await env.DB.prepare("INSERT OR IGNORE INTO email_unsubscribes(email,created_at,source) VALUES(?,?,'admin')").bind(e, Date.now()).run();
              return json({ ok: true });
            }
            return json({ error: "\u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
          }
          if (url.pathname === "/api/admin/broadcast" && request.method === "POST") {
            const b = await body(request), channel = String(b?.channel || ""), message2 = String(b?.message || "").trim().slice(0, 4e3), subject = String(b?.subject || "").trim().slice(0, 180);
            if (!message2) return json({ error: "\u0646\u0635 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0645\u0637\u0644\u0648\u0628." }, 400);
            if (channel === "whatsapp") {
              const result = await broadcastWhatsApp(env, message2);
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_WHATSAPP_BROADCAST", "all", message2.slice(0, 250) + " sent=" + result.sent + " failed=" + result.failed);
              return json({ ok: true, result });
            }
            if (channel === "email") {
              return json({ error: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0628\u0642\u0649 \u0645\u0646 \u0642\u0633\u0645 \xAB\u0625\u064A\u0645\u064A\u0644\xBB \u0641\u064A \u0627\u0644\u0644\u0648\u062D\u0629." }, 400);
              const result = await broadcastEmail(env, subject, message2);
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_EMAIL_BROADCAST", "all", subject + " sent=" + result.sent + " failed=" + result.failed);
              return json({ ok: true, result });
            }
            return json({ error: "\u0642\u0646\u0627\u0629 \u0625\u0631\u0633\u0627\u0644 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641\u0629." }, 400);
          }
          if (url.pathname === "/api/admin/competitions" && request.method === "GET") {
            await ensureCompetitionTables(env);
            const rows = await env.DB.prepare("SELECT c.id,c.title,c.description,c.kind,c.subject,c.status,c.duration_seconds,c.points,c.questions_json,c.created_at,c.starts_at,c.ends_at,(SELECT COUNT(*) FROM site_competition_attempts a WHERE a.competition_id=c.id) AS participants FROM site_competitions c ORDER BY c.created_at DESC LIMIT 100").all();
            return json({ ok: true, competitions: (rows.results || []).map((c) => {
              let questions = [];
              try {
                questions = JSON.parse(c.questions_json || "[]");
              } catch {
              }
              return { ...c, questions, participants: Number(c.participants || 0) };
            }) });
          }
          if (url.pathname === "/api/admin/competitions" && request.method === "POST") {
            await ensureCompetitionTables(env);
            const b = await body(request), action = String(b?.action || "create"), id = String(b?.id || "");
            if (action === "delete") {
              await env.DB.prepare("DELETE FROM site_competition_sessions WHERE competition_id=?").bind(id).run();
              await env.DB.prepare("DELETE FROM site_competition_attempts WHERE competition_id=?").bind(id).run();
              await env.DB.prepare("DELETE FROM site_competitions WHERE id=?").bind(id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_DELETE_COMPETITION", id);
              return json({ ok: true });
            }
            if (action === "toggle") {
              const row = await env.DB.prepare("SELECT status FROM site_competitions WHERE id=?").bind(id).first();
              if (!row) return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629." }, 404);
              const next = String(row.status) === "published" ? "draft" : "published";
              await env.DB.prepare("UPDATE site_competitions SET status=? WHERE id=?").bind(next, id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_TOGGLE_COMPETITION", id, next);
              return json({ ok: true, status: next });
            }
            const title = String(b?.title || "").trim().slice(0, 160), description = String(b?.description || "").trim().slice(0, 1e3), kind = ["curriculum", "daily", "fun", "live"].includes(String(b?.kind)) ? String(b.kind) : "curriculum", subject = String(b?.subject || "").trim().slice(0, 100), questions = Array.isArray(b?.questions) ? b.questions.slice(0, 100) : [];
            if (!title) return json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0645\u0637\u0644\u0648\u0628." }, 400);
            if (questions.some((q) => !q.question || !Array.isArray(q.options) || q.options.length < 2 || !Number.isInteger(Number(q.correctIndex)) || Number(q.correctIndex) < 0 || Number(q.correctIndex) >= q.options.length)) return json({ error: "\u0631\u0627\u062C\u0639 \u0627\u0644\u0623\u0633\u0626\u0644\u0629: \u0643\u0644 \u0633\u0624\u0627\u0644 \u064A\u062D\u062A\u0627\u062C \u0646\u0635\u064B\u0627 \u0648\u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0648\u0631\u0642\u0645 \u0625\u062C\u0627\u0628\u0629 \u0635\u062D\u064A\u062D\u0629 \u064A\u0628\u062F\u0623 \u0645\u0646 \u0635\u0641\u0631." }, 400);
            const now = Date.now(), duration = Math.max(300, Math.min(7200, Number(b?.durationSeconds) || 1800)), points = Math.max(1, Math.min(1e4, Number(b?.points) || 100));
            if (action === "update" && id) {
              await env.DB.prepare("UPDATE site_competitions SET title=?,description=?,kind=?,subject=?,questions_json=?,duration_seconds=?,points=? WHERE id=?").bind(title, description, kind, subject, JSON.stringify(questions), duration, points, id).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_UPDATE_COMPETITION", id, title);
            } else {
              await env.DB.prepare("INSERT INTO site_competitions(id,title,description,kind,subject,status,duration_seconds,points,questions_json,created_at) VALUES(?,?,?,?,?,'draft',?,?,?,?)").bind(randomHex(12), title, description, kind, subject, duration, points, JSON.stringify(questions), now).run();
              await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_CREATE_COMPETITION", "", title);
            }
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/sessions" && request.method === "GET") {
            await ensureLoginAudit(env);
            const rows = await env.DB.prepare("SELECT s.id AS session_id,s.user_id,u.name,u.email,s.created_at,s.expires_at,(SELECT lh.device_name FROM login_history lh WHERE lh.user_id=s.user_id AND lh.login_type='site' AND ABS(lh.logged_in_at-s.created_at)<120000 ORDER BY ABS(lh.logged_in_at-s.created_at) LIMIT 1) AS device_name FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.expires_at>? ORDER BY s.created_at DESC LIMIT 200").bind(Date.now()).all();
            return json({ ok: true, sessions: rows.results || [] });
          }
          if (url.pathname === "/api/admin/sessions/revoke" && request.method === "POST") {
            const b = await body(request), sessionId = String(b?.sessionId || "").trim(), userId = String(b?.userId || "").trim();
            if (sessionId) {
              const result = await env.DB.prepare("DELETE FROM sessions WHERE id=? AND user_id<>'owner-hamza'").bind(sessionId).run();
              if (!Number(result.meta?.changes || 0)) return json({ error: "\u0627\u0644\u062C\u0644\u0633\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 \u0623\u0648 \u062A\u0645 \u0625\u0646\u0647\u0627\u0624\u0647\u0627 \u0628\u0627\u0644\u0641\u0639\u0644." }, 404);
            } else if (userId && userId !== "owner-hamza") {
              await env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(userId).run();
            } else return json({ error: "\u062D\u062F\u062F \u062C\u0644\u0633\u0629 \u0623\u0648 \u062D\u0633\u0627\u0628\u064B\u0627 \u0635\u062D\u064A\u062D\u064B\u0627." }, 400);
            await adminLog(env, String(env.TELEGRAM_CHAT_ID || admin.id), "WEB_ADMIN_REVOKE_SESSION", sessionId || userId, sessionId ? "\u0625\u0646\u0647\u0627\u0621 \u062C\u0644\u0633\u0629 \u0648\u0627\u062D\u062F\u0629" : "\u0625\u0646\u0647\u0627\u0621 \u062C\u0645\u064A\u0639 \u062C\u0644\u0633\u0627\u062A \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645");
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/login-history" && request.method === "GET") {
            await ensureLoginAudit(env);
            const rows = await env.DB.prepare("SELECT id,user_id,email,name,device_name,user_agent,login_type,logged_in_at FROM login_history ORDER BY logged_in_at DESC LIMIT 200").all();
            return json({ ok: true, logins: rows.results || [] });
          }
          if (url.pathname === "/api/admin/overview" && request.method === "GET") {
            await ensureLoginAudit(env);
            await ensurePageViews(env).catch(() => {
            });
            const [users, verified, pending, posts, reports, messages, activity, maintenance, announcement, activeSessions, visitsToday] = await Promise.all([
              env.DB.prepare("SELECT COUNT(*) n FROM users").first(),
              env.DB.prepare("SELECT COUNT(*) n FROM users WHERE verified=1").first(),
              env.DB.prepare("SELECT COUNT(*) n FROM verification_requests WHERE status='pending'").first().catch(() => ({ n: 0 })),
              env.DB.prepare("SELECT COUNT(*) n FROM community_posts WHERE deleted_at IS NULL").first().catch(() => ({ n: 0 })),
              env.DB.prepare("SELECT COUNT(*) n FROM student_reports WHERE status NOT IN ('resolved','closed')").first().catch(() => ({ n: 0 })),
              env.DB.prepare("SELECT COUNT(*) n FROM admin_messages WHERE sender='user' AND read_at IS NULL").first().catch(() => ({ n: 0 })),
              env.DB.prepare("SELECT action,target,message,created_at FROM admin_activity ORDER BY created_at DESC LIMIT 8").all().catch(() => ({ results: [] })),
              getAdminSetting(env, "maintenance", "0"),
              getAdminSetting(env, "site_announcement", ""),
              env.DB.prepare("SELECT COUNT(*) n FROM sessions WHERE expires_at>?").bind(Date.now()).first().catch(() => ({ n: 0 })),
              env.DB.prepare("SELECT COUNT(*) n FROM site_page_views WHERE day=?").bind(egyptDay2()).first().catch(() => ({ n: 0 }))
            ]);
            let announcementData = null;
            try {
              announcementData = announcement ? JSON.parse(announcement) : null;
            } catch {
            }
            return json({ ok: true, stats: { users: Number(users?.n || 0), verified: Number(verified?.n || 0), pending: Number(pending?.n || 0), posts: Number(posts?.n || 0), reports: Number(reports?.n || 0), messages: Number(messages?.n || 0), activeSessions: Number(activeSessions?.n || 0), visitsToday: Number(visitsToday?.n || 0), maintenance: maintenance === "1" }, announcement: announcementData, activity: (activity.results || []).map((x) => ({ action: String(x.action || ""), target: String(x.target || ""), message: String(x.message || ""), created_at: Number(x.created_at || 0) })) });
          }
          if (url.pathname === "/api/admin/reports" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT r.id,r.category,r.message,r.status,r.admin_reply,r.created_at,r.updated_at,u.name,u.email FROM student_reports r JOIN users u ON u.id=r.user_id ORDER BY CASE r.status WHEN 'new' THEN 0 WHEN 'in_progress' THEN 1 ELSE 2 END,r.created_at DESC LIMIT 100").all();
            return json({ ok: true, reports: rows.results || [] });
          }
          if (url.pathname === "/api/admin/report-update" && request.method === "POST") {
            const b = await body(request), id = String(b?.id || "").trim(), status = String(b?.status || "").trim(), reply = String(b?.reply || "").trim().slice(0, 2e3);
            if (!id) return json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0628\u0644\u0627\u063A \u0645\u0637\u0644\u0648\u0628." }, 400);
            if (!["new", "in_progress", "resolved", "closed"].includes(status)) return json({ error: "\u062D\u0627\u0644\u0629 \u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629." }, 400);
            const report = await env.DB.prepare("SELECT id,user_id FROM student_reports WHERE id=?").bind(id).first();
            if (!report) return json({ error: "\u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
            await env.DB.prepare("UPDATE student_reports SET status=?,admin_reply=?,updated_at=? WHERE id=?").bind(status, reply, Date.now(), id).run();
            if (reply) await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'admin',?,?)").bind(randomHex(10), String(report.user_id), reply, Date.now()).run();
            await adminLog(env, String(admin.id), "WEB_ADMIN_REPORT_UPDATE", id, "status=" + status + (reply ? " +reply" : ""));
            return json({ ok: true });
          }
          if (url.pathname === "/api/admin/maintenance" && request.method === "POST") {
            const b = await body(request), enabled = !!b?.enabled;
            await setAdminSetting(env, "maintenance", enabled ? "1" : "0");
            await adminLog(env, String(admin.id), enabled ? "WEB_ADMIN_MAINTENANCE_ON" : "WEB_ADMIN_MAINTENANCE_OFF");
            return json({ ok: true, enabled });
          }
          return json({ error: "\u0645\u0633\u0627\u0631 \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F." }, 404);
        }
        if (url.pathname === "/api/competitions" && request.method === "GET") {
          await ensureCompetitionTables(env);
          const u = await userFrom(request, env);
          const rows = await env.DB.prepare("SELECT c.id,c.title,c.description,c.kind,c.subject,c.status,c.duration_seconds,c.points,c.questions_json,c.starts_at,c.ends_at,c.created_at,(SELECT COUNT(*) FROM site_competition_attempts a WHERE a.competition_id=c.id) AS participant_count,EXISTS(SELECT 1 FROM site_competition_attempts a WHERE a.competition_id=c.id AND a.user_id=?) AS attempted FROM site_competitions c WHERE c.status IN ('published','scheduled') ORDER BY CASE c.status WHEN 'published' THEN 0 ELSE 1 END,c.created_at DESC").bind(String(u?.id || "")).all();
          const competitions = (rows.results || []).map((c) => {
            let qs = [];
            try {
              qs = JSON.parse(c.questions_json || "[]");
            } catch {
            }
            ;
            return { id: c.id, title: c.title, description: c.description, kind: c.kind, subject: c.subject, status: c.status, durationSeconds: Number(c.duration_seconds || 0), points: Number(c.points || 0), questionCount: qs.length, participantCount: Number(c.participant_count || 0), startsAt: c.starts_at ? Number(c.starts_at) : null, endsAt: c.ends_at ? Number(c.ends_at) : null, attempted: Boolean(c.attempted) };
          });
          let attempts = [];
          if (u) {
            const a = await env.DB.prepare("SELECT competition_id AS competitionId,score,total,points,created_at AS createdAt FROM site_competition_attempts WHERE user_id=? ORDER BY created_at DESC LIMIT 30").bind(u.id).all();
            attempts = a.results || [];
          }
          return json({ ok: true, competitions, attempts });
        }
        if (url.pathname === "/api/competitions/start" && request.method === "POST") {
          await ensureCompetitionTables(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0627\u062A." }, 401);
          const b = await body(request), id = String(b?.competitionId || "");
          const c = await env.DB.prepare("SELECT id,title,status,questions_json,ends_at,starts_at FROM site_competitions WHERE id=?").bind(id).first();
          if (!c || String(c.status) !== "published") return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u062D\u0627\u0644\u064A\u064B\u0627." }, 404);
          const now = Date.now();
          if (c.starts_at && Number(c.starts_at) > now) return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0644\u0645 \u062A\u0628\u062F\u0623 \u0628\u0639\u062F." }, 400);
          if (c.ends_at && Number(c.ends_at) < now) return json({ error: "\u0627\u0646\u062A\u0647\u0649 \u0645\u0648\u0639\u062F \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629." }, 400);
          const old = await env.DB.prepare("SELECT id FROM site_competition_attempts WHERE competition_id=? AND user_id=?").bind(id, u.id).first();
          if (old) return json({ error: "\u0623\u0646\u062A \u0634\u0627\u0631\u0643\u062A \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u062F\u064A \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
          let qs = [];
          try {
            qs = JSON.parse(c.questions_json || "[]");
          } catch {
          }
          ;
          if (!qs.length) return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0644\u0633\u0647 \u0645\u0641\u064A\u0647\u0627\u0634 \u0623\u0633\u0626\u0644\u0629." }, 400);
          const existing = await env.DB.prepare("SELECT questions_json,expires_at FROM site_competition_sessions WHERE competition_id=? AND user_id=?").bind(id, u.id).first();
          if (existing && Number(existing.expires_at) > now) {
            try {
              qs = JSON.parse(existing.questions_json || "[]");
            } catch {
              qs = [];
            }
          } else {
            await env.DB.prepare("DELETE FROM site_competition_sessions WHERE competition_id=? AND user_id=?").bind(id, u.id).run();
            for (let i = qs.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [qs[i], qs[j]] = [qs[j], qs[i]];
            }
            qs = qs.slice(0, Math.min(10, qs.length));
            const duration = Math.max(300, Math.min(7200, Number((await env.DB.prepare("SELECT duration_seconds FROM site_competitions WHERE id=?").bind(id).first())?.duration_seconds || 1800)));
            await env.DB.prepare("INSERT INTO site_competition_sessions(id,competition_id,user_id,questions_json,expires_at,created_at) VALUES(?,?,?,?,?,?)").bind(randomHex(12), id, u.id, JSON.stringify(qs), now + duration * 1e3, now).run();
          }
          return json({ ok: true, questions: qs.map((q) => ({ id: String(q.id), question: String(q.question), options: Array.isArray(q.options) ? q.options.map(String) : [] })) });
        }
        if (url.pathname === "/api/competitions/submit" && request.method === "POST") {
          await ensureCompetitionTables(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0641\u064A \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0627\u062A." }, 401);
          const b = await body(request), id = String(b?.competitionId || ""), answers = b?.answers && typeof b.answers === "object" ? b.answers : {};
          const c = await env.DB.prepare("SELECT id,status,questions_json,points,ends_at,starts_at FROM site_competitions WHERE id=?").bind(id).first();
          if (!c || String(c.status) !== "published") return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629." }, 404);
          const now = Date.now();
          if (c.starts_at && Number(c.starts_at) > now) return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0644\u0645 \u062A\u0628\u062F\u0623 \u0628\u0639\u062F." }, 400);
          if (c.ends_at && Number(c.ends_at) < now) return json({ error: "\u0627\u0646\u062A\u0647\u0649 \u0645\u0648\u0639\u062F \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629." }, 400);
          const old = await env.DB.prepare("SELECT id FROM site_competition_attempts WHERE competition_id=? AND user_id=?").bind(id, u.id).first();
          if (old) return json({ error: "\u062A\u0645 \u062A\u0633\u0644\u064A\u0645 \u0625\u062C\u0627\u0628\u0627\u062A\u0643 \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
          const session = await env.DB.prepare("SELECT questions_json,expires_at FROM site_competition_sessions WHERE competition_id=? AND user_id=?").bind(id, u.id).first();
          if (!session || Number(session.expires_at) <= now) return json({ error: "\u0627\u0646\u062A\u0647\u0649 \u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0629. \u0627\u0628\u062F\u0623 \u0627\u0644\u0645\u0633\u0627\u0628\u0642\u0629 \u0645\u0646 \u062C\u062F\u064A\u062F." }, 400);
          let qs = [];
          try {
            qs = JSON.parse(session.questions_json || "[]");
          } catch {
          }
          ;
          if (!qs.length) return json({ error: "\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u0633\u0626\u0644\u0629 \u0635\u0627\u0644\u062D\u0629 \u0644\u0644\u0645\u062D\u0627\u0648\u0644\u0629." }, 400);
          const ids = qs.map((q) => String(q.id));
          const submittedIds = Object.keys(answers);
          if (submittedIds.length !== ids.length || ids.some((qid) => !Object.prototype.hasOwnProperty.call(answers, qid))) return json({ error: "\u062C\u0627\u0648\u0628 \u0639\u0644\u0649 \u0643\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0642\u0628\u0644 \u0627\u0644\u062A\u0633\u0644\u064A\u0645." }, 400);
          let score = 0;
          for (const q of qs) {
            const answer = Number(answers[q.id]);
            if (!Number.isInteger(answer) || answer < 0 || answer >= q.options.length) return json({ error: "\u0641\u064A\u0647 \u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
            if (answer === Number(q.correctIndex)) score++;
          }
          const total = qs.length, points = Math.round(Number(c.points || 100) * score / Math.max(1, total));
          try {
            await env.DB.prepare("INSERT INTO site_competition_attempts(id,competition_id,user_id,score,total,points,answers_json,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(randomHex(12), id, u.id, score, total, points, JSON.stringify(answers), now).run();
          } catch {
            return json({ error: "\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0645\u0634\u0627\u0631\u0643\u062A\u0643 \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
          }
          await env.DB.prepare("DELETE FROM site_competition_sessions WHERE competition_id=? AND user_id=?").bind(id, u.id).run();
          await adminLog(env, u.id, "COMPETITION_SUBMIT", id, score + "/" + total);
          return json({ ok: true, score, total, points });
        }
        if (url.pathname.startsWith("/api/bridge/")) {
          await ensureBridgeTools(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (url.pathname === "/api/bridge/notifications" && request.method === "GET") {
            const read = await env.DB.prepare("SELECT last_seen_at FROM bridge_notification_reads WHERE user_id=?").bind(u.id).first();
            const lastSeen = Number(read?.last_seen_at || 0);
            const reports = await env.DB.prepare("SELECT COUNT(*) AS n FROM student_reports WHERE user_id=? AND updated_at>? AND (status IN ('in_progress','resolved') OR LENGTH(TRIM(admin_reply))>0)").bind(u.id, lastSeen).first();
            const messages = await env.DB.prepare("SELECT COUNT(*) AS n FROM admin_messages WHERE user_id=? AND sender='admin' AND read_at IS NULL").bind(u.id).first();
            return json({ ok: true, unread: Number(reports?.n || 0) + Number(messages?.n || 0) });
          }
          if (url.pathname === "/api/bridge/notifications/read" && request.method === "POST") {
            const now = Date.now();
            await env.DB.prepare("INSERT INTO bridge_notification_reads(user_id,last_seen_at) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET last_seen_at=excluded.last_seen_at").bind(u.id, now).run();
            await env.DB.prepare("UPDATE admin_messages SET read_at=? WHERE user_id=? AND sender='admin' AND read_at IS NULL").bind(now, u.id).run();
            return json({ ok: true });
          }
          if (url.pathname === "/api/bridge/reports" && request.method === "POST") {
            const b = await body(request), category = String(b?.category || "\u0645\u0634\u0643\u0644\u0629 \u0639\u0627\u0645\u0629").trim().slice(0, 60), message2 = String(b?.message || "").trim().slice(0, 2e3);
            if (message2.length < 8) return json({ error: "\u0627\u0643\u062A\u0628 \u062A\u0641\u0627\u0635\u064A\u0644 \u0623\u0648\u0636\u062D \u0644\u0644\u0645\u0634\u0643\u0644\u0629 (8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)." }, 400);
            const id = randomHex(10), now = Date.now();
            await env.DB.prepare("INSERT INTO student_reports(id,user_id,category,message,status,admin_reply,created_at,updated_at) VALUES(?,?,?,?,'new','',?,?)").bind(id, u.id, category, message2, now, now).run();
            ctx.waitUntil(notifyOwnerTelegram(env, "\u{1F3AB} \u0628\u0644\u0627\u063A \u062C\u062F\u064A\u062F \u0645\u0646 \u062B\u0627\u0646\u0648\u064A\u0629\n\n\u{1F464} " + u.name + " (" + u.email + ")\n\u{1F4C2} " + category + "\n\u{1F194} " + id + "\n\n" + message2, { inline_keyboard: [[{ text: "\u270D\uFE0F \u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0644\u0628", callback_data: "bridge_report_reply:" + id }], [{ text: "\u{1F6E0}\uFE0F \u0642\u064A\u062F \u0627\u0644\u062D\u0644", callback_data: "bridge_report_status:in_progress:" + id }, { text: "\u2705 \u062A\u0645 \u0627\u0644\u062D\u0644", callback_data: "bridge_report_status:resolved:" + id }]] }));
            return json({ ok: true, id, message: "\u0648\u0635\u0644 \u0628\u0644\u0627\u063A\u0643 \u0644\u0644\u0625\u062F\u0627\u0631\u0629." });
          }
          if (url.pathname === "/api/bridge/reports" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT id,category,message,status,admin_reply,created_at,updated_at FROM student_reports WHERE user_id=? ORDER BY created_at DESC LIMIT 20").bind(u.id).all();
            return json({ ok: true, reports: rows.results || [] });
          }
          if (url.pathname === "/api/bridge/messages" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT id,sender,message,created_at,read_at FROM admin_messages WHERE user_id=? ORDER BY created_at ASC LIMIT 100").bind(u.id).all();
            await env.DB.prepare("UPDATE admin_messages SET read_at=? WHERE user_id=? AND sender='admin' AND read_at IS NULL").bind(Date.now(), u.id).run();
            return json({ ok: true, messages: rows.results || [] });
          }
          if (url.pathname === "/api/bridge/messages" && request.method === "POST") {
            const b = await body(request), message2 = String(b?.message || "").trim().slice(0, 2e3);
            if (message2.length < 1) return json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0623\u0648\u0644." }, 400);
            const id = randomHex(10), now = Date.now();
            await env.DB.prepare("INSERT INTO admin_messages(id,user_id,sender,message,created_at) VALUES(?,?,'user',?,?)").bind(id, u.id, message2, now).run();
            try {
              if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) throw new Error("\u0625\u0639\u062F\u0627\u062F\u0627\u062A Telegram \u063A\u064A\u0631 \u0645\u0643\u062A\u0645\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u064A\u0631\u0641\u0631.");
              await telegramCall(env, "sendMessage", { chat_id: env.TELEGRAM_CHAT_ID, text: "\u{1F4AC} \u0631\u0633\u0627\u0644\u0629 \u062C\u062F\u064A\u062F\u0629 \u0645\u0646 \u0637\u0627\u0644\u0628\n\n\u{1F464} " + u.name + " (" + u.email + ")\n\u{1F194} user_id: " + u.id + "\n\n" + message2, reply_markup: { inline_keyboard: [[{ text: "\u21A9\uFE0F \u0627\u0644\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0637\u0627\u0644\u0628", callback_data: "bridge_message_reply:" + u.id }]] } });
              return json({ ok: true, delivered: true });
            } catch (e) {
              console.error("Bridge message Telegram delivery failed", e);
              return json({ ok: false, saved: true, delivered: false, id, error: "\u062A\u0645 \u062D\u0641\u0638 \u0631\u0633\u0627\u0644\u062A\u0643 \u0641\u064A \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0644\u0643\u0646 \u062A\u0639\u0630\u0631 \u0625\u0631\u0633\u0627\u0644 \u062A\u0646\u0628\u064A\u0647 \u0644\u0644\u0625\u062F\u0627\u0631\u0629 \u0639\u0628\u0631 \u062A\u064A\u0644\u064A\u062C\u0631\u0627\u0645. \u0627\u0644\u0631\u0633\u0627\u0644\u0629 \u0644\u0645 \u062A\u0636\u0650\u0639\u061B \u0627\u0641\u062A\u062D \u0644\u0648\u062D\u0629 \u062A\u064A\u0644\u064A\u062C\u0631\u0627\u0645 \u062B\u0645 \u{1F4AC} \u0631\u0633\u0627\u0626\u0644 \u0627\u0644\u0645\u0648\u0642\u0639.", detail: e instanceof Error ? e.message : "Telegram delivery failed" }, 502);
            }
          }
          if (url.pathname === "/api/bridge/polls" && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT id,question,options_json,expires_at,created_at FROM site_polls WHERE active=1 AND (expires_at IS NULL OR expires_at>?) ORDER BY created_at DESC LIMIT 10").bind(Date.now()).all();
            const polls = [];
            for (const p of rows.results || []) {
              let options = [];
              try {
                options = JSON.parse(p.options_json);
              } catch {
              }
              const vote = await env.DB.prepare("SELECT option_index FROM site_poll_votes WHERE poll_id=? AND user_id=?").bind(p.id, u.id).first();
              const counts = await env.DB.prepare("SELECT option_index,COUNT(*) n FROM site_poll_votes WHERE poll_id=? GROUP BY option_index").bind(p.id).all();
              polls.push({ id: p.id, question: p.question, options, voted: vote ? Number(vote.option_index) : null, counts: Object.fromEntries((counts.results || []).map((x) => [String(x.option_index), Number(x.n || 0)])) });
            }
            return json({ ok: true, polls });
          }
          if (url.pathname === "/api/bridge/polls/vote" && request.method === "POST") {
            const b = await body(request), pollId = String(b?.pollId || ""), optionIndex = Number(b?.optionIndex);
            const poll = await env.DB.prepare("SELECT id,options_json,active,expires_at FROM site_polls WHERE id=?").bind(pollId).first();
            if (!poll || !Number(poll.active) || poll.expires_at && Number(poll.expires_at) <= Date.now()) return json({ error: "\u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u0627\u0646\u062A\u0647\u0649 \u0623\u0648 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D." }, 404);
            let options = [];
            try {
              options = JSON.parse(poll.options_json);
            } catch {
            }
            if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= options.length) return json({ error: "\u0627\u062E\u062A\u064A\u0627\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D." }, 400);
            try {
              await env.DB.prepare("INSERT INTO site_poll_votes(poll_id,user_id,option_index,created_at) VALUES(?,?,?,?)").bind(pollId, u.id, optionIndex, Date.now()).run();
            } catch {
              return json({ error: "\u0635\u0648\u062A\u0643 \u0645\u0633\u062C\u0644 \u0628\u0627\u0644\u0641\u0639\u0644 \u0641\u064A \u0627\u0644\u0627\u0633\u062A\u0637\u0644\u0627\u0639 \u062F\u0647." }, 409);
            }
            return json({ ok: true });
          }
          return json({ error: "\u0627\u0644\u0645\u0633\u0627\u0631 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F" }, 404);
        }
        if (url.pathname !== "/api/telegram/webhook" && url.pathname !== "/api/pageview" && url.pathname !== "/api/health" && !url.pathname.startsWith("/api/auth/")) {
          try {
            const currentUser = await userFrom(request, env);
            if (currentUser) ctx.waitUntil(touchUserActivity(env, currentUser.id, url.pathname, request.method));
          } catch {
          }
        }
        if (url.pathname === "/api/ai/usage" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (!await hasAIAccess(env, u.id, u.role)) return json({ error: "\u062B\u0627\u0646\u0648\u064A\u0629 AI \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0623\u0648 \u0630\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0642\u0637." }, 403);
          const day = egyptDay2(), limit = 40;
          const row = await env.DB.prepare("SELECT count FROM ai_usage WHERE user_id=? AND day=?").bind(u.id, day).first();
          const used = Math.min(Number(row?.count || 0), limit);
          return json({ ok: true, used, remaining: Math.max(0, limit - used), limit });
        }
        if (url.pathname === "/api/ai/chats" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (!await hasAIAccess(env, u.id, u.role)) return json({ error: "\u062B\u0627\u0646\u0648\u064A\u0629 AI \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0623\u0648 \u0630\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0642\u0637." }, 403);
          const rows = await env.DB.prepare("SELECT id,title,created_at,updated_at FROM ai_chats WHERE user_id=? ORDER BY updated_at DESC").bind(u.id).all();
          return json({ ok: true, chats: rows.results || [] });
        }
        if (url.pathname.startsWith("/api/ai/chats/") && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (!await hasAIAccess(env, u.id, u.role)) return json({ error: "\u062B\u0627\u0646\u0648\u064A\u0629 AI \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0623\u0648 \u0630\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0642\u0637." }, 403);
          const chatId = decodeURIComponent(url.pathname.slice("/api/ai/chats/".length)).trim();
          const chat = await env.DB.prepare("SELECT id,title,created_at,updated_at FROM ai_chats WHERE id=? AND user_id=?").bind(chatId, u.id).first();
          if (!chat) return json({ error: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
          const rows = await env.DB.prepare("SELECT role,text,created_at FROM ai_messages WHERE chat_id=? ORDER BY created_at ASC").bind(chatId).all();
          return json({ ok: true, chat, messages: rows.results || [] });
        }
        if (url.pathname.startsWith("/api/ai/chats/") && request.method === "DELETE") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const chatId = decodeURIComponent(url.pathname.slice("/api/ai/chats/".length)).trim();
          const chat = await env.DB.prepare("SELECT id FROM ai_chats WHERE id=? AND user_id=?").bind(chatId, u.id).first();
          if (!chat) return json({ error: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
          await env.DB.prepare("DELETE FROM ai_messages WHERE chat_id=?").bind(chatId).run();
          await env.DB.prepare("DELETE FROM ai_chats WHERE id=? AND user_id=?").bind(chatId, u.id).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/ai/advice" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (!await hasAIAccess(env, u.id, u.role)) return json({ error: "\u062B\u0627\u0646\u0648\u064A\u0629 AI \u0645\u062A\u0627\u062D\u0629 \u0644\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0645\u0648\u062B\u0642\u0629 \u0623\u0648 \u0630\u0627\u062A \u0627\u0644\u0627\u0634\u062A\u0631\u0627\u0643 \u0627\u0644\u0645\u0641\u0639\u0651\u0644 \u0641\u0642\u0637." }, 403);
          const b = await body(request), question = String(b?.question || "").trim().slice(0, 4e3);
          if (!question) return json({ error: "\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0623\u0648\u0644\u064B\u0627." }, 400);
          const day = egyptDay2(), limit = 40;
          const usage = await env.DB.prepare("SELECT count FROM ai_usage WHERE user_id=? AND day=?").bind(u.id, day).first();
          const used = Number(usage?.count || 0);
          if (used >= limit) return json({ error: "\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u064A\u0648\u0645\u064A \u0644\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A (40 \u0631\u0633\u0627\u0644\u0629). \u062C\u0631\u0651\u0628 \u0628\u0643\u0631\u0629.", used, remaining: 0, limit }, 429);
          let chatId = String(b?.conversationId || "").trim().slice(0, 80);
          if (chatId) {
            const exists = await env.DB.prepare("SELECT id FROM ai_chats WHERE id=? AND user_id=?").bind(chatId, u.id).first();
            if (!exists) return json({ error: "\u0627\u0644\u0645\u062D\u0627\u062F\u062B\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
          } else {
            chatId = randomHex(16);
            const now = Date.now();
            await env.DB.prepare("INSERT INTO ai_chats(id,user_id,title,created_at,updated_at) VALUES(?,?,?,?,?)").bind(chatId, u.id, question.slice(0, 70) || "\u0645\u062D\u0627\u062F\u062B\u0629 \u062C\u062F\u064A\u062F\u0629", now, now).run();
          }
          const stored = await env.DB.prepare("SELECT data_json FROM user_data WHERE user_id=?").bind(u.id).first();
          let data = {};
          try {
            data = stored?.data_json ? JSON.parse(stored.data_json) || {} : {};
          } catch {
            data = {};
          }
          const safeData = {
            profile: data?.profile || {},
            subjects: Array.isArray(data?.subjects) ? data.subjects : [],
            units: Array.isArray(data?.units) ? data.units : [],
            lessons: Array.isArray(data?.lessons) ? data.lessons : [],
            tasks: Array.isArray(data?.tasks) ? data.tasks : [],
            sessions: Array.isArray(data?.sessions) ? data.sessions : [],
            questions: Array.isArray(data?.questions) ? data.questions : [],
            mistakes: Array.isArray(data?.mistakes) ? data.mistakes : [],
            notes: Array.isArray(data?.notes) ? data.notes : [],
            lectures: Array.isArray(data?.lectures) ? data.lectures : [],
            studySchedule: Array.isArray(data?.studySchedule) ? data.studySchedule : [],
            classSchedule: Array.isArray(data?.classSchedule) ? data.classSchedule : [],
            settings: data?.settings || {}
          };
          const dbHistory = await env.DB.prepare("SELECT role,text FROM ai_messages WHERE chat_id=? ORDER BY created_at DESC LIMIT 12").bind(chatId).all();
          const history = (dbHistory.results || []).reverse().map((x) => ({ role: String(x.role) === "assistant" ? "model" : "user", parts: [{ text: String(x.text || "").slice(0, 3e3) }] })).filter((x) => x.parts[0].text);
          const systemInstruction = [
            "\u0623\u0646\u062A \u062B\u0627\u0646\u0648\u064A\u0629 AI\u060C \u0645\u0633\u0627\u0639\u062F \u0645\u0630\u0627\u0643\u0631\u0629 \u0634\u062E\u0635\u064A \u062F\u0627\u062E\u0644 \u0645\u0646\u0635\u0629 \u062B\u0627\u0646\u0648\u064A\u0629 \u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A \u0641\u064A \u0645\u0635\u0631.",
            "\u0627\u062A\u0643\u0644\u0645 \u0628\u0627\u0644\u0645\u0635\u0631\u064A \u0627\u0644\u0637\u0628\u064A\u0639\u064A \u0648\u0628\u0627\u062E\u062A\u0635\u0627\u0631 \u0646\u0633\u0628\u064A\u060C \u0648\u0627\u0628\u062F\u0623 \u0628\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0645\u0628\u0627\u0634\u0631\u0629.",
            "\u0627\u0639\u062A\u0645\u062F \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u062D\u0633\u0627\u0628 \u0627\u0644\u0645\u0631\u0633\u0644\u0629 \u0644\u0643 \u0641\u0642\u0637\u060C \u0648\u0644\u0627 \u062A\u062E\u062A\u0631\u0639 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A.",
            "\u0623\u0646\u062A \u0642\u0627\u062F\u0631 \u0639\u0644\u0649 \u062A\u0646\u0641\u064A\u0630 \u0625\u062C\u0631\u0627\u0621\u0627\u062A \u062D\u0642\u064A\u0642\u064A\u0629 \u062F\u0627\u062E\u0644 \u062D\u0633\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628\u060C \u0648\u0644\u064A\u0633 \u0645\u062C\u0631\u062F \u0627\u0642\u062A\u0631\u0627\u062D\u0627\u062A.",
            "\u0644\u0648 \u0637\u0644\u0628 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0625\u0636\u0627\u0641\u0629 \u0623\u0648 \u062A\u0639\u062F\u064A\u0644 \u0623\u0648 \u062D\u0630\u0641 \u0623\u0648 \u062A\u0646\u0638\u064A\u0645 \u0634\u064A\u0621 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0648\u0642\u0639\u060C \u0646\u0641\u0651\u0630 \u0630\u0644\u0643 \u0628\u0627\u0633\u062A\u062E\u062F\u0627\u0645 operations.",
            "collections \u0627\u0644\u0645\u062A\u0627\u062D\u0629: studySchedule, classSchedule, subjects, units, lessons, tasks, questions, mistakes, notes, lectures, profile.",
            "\u0644\u0643\u0644 \u0639\u0645\u0644\u064A\u0629 \u0627\u0633\u062A\u062E\u062F\u0645 op=add \u0623\u0648 update \u0623\u0648 delete \u0623\u0648 replace. delete \u064A\u0633\u062A\u062E\u062F\u0645 ids\u060C \u0648add/update \u064A\u0633\u062A\u062E\u062F\u0645 item\u060C \u0648replace \u064A\u0633\u062A\u062E\u062F\u0645 items. \u0639\u0646\u062F \u0625\u0646\u0634\u0627\u0621 \u062C\u062F\u0648\u0644 \u0645\u0630\u0627\u0643\u0631\u0629 \u0643\u0627\u0645\u0644 \u0627\u0633\u062A\u062E\u062F\u0645 replace \u0639\u0644\u0649 studySchedule \u0645\u0639 items.",
            "\u0639\u0646\u062F \u0625\u0636\u0627\u0641\u0629 \u062F\u0631\u0633 \u0627\u0633\u062A\u062E\u062F\u0645 unitId \u0645\u0648\u062C\u0648\u062F \u0641\u0639\u0644\u064A\u064B\u0627. \u0639\u0646\u062F \u0625\u0636\u0627\u0641\u0629 \u0645\u0647\u0645\u0629 \u0627\u0633\u062A\u062E\u062F\u0645 lessonId \u0645\u0648\u062C\u0648\u062F \u0641\u0639\u0644\u064A\u064B\u0627. \u0639\u0646\u062F \u0625\u0636\u0627\u0641\u0629 \u0645\u0635\u062F\u0631 \u0627\u0633\u062A\u062E\u062F\u0645 subjectId \u0645\u0648\u062C\u0648\u062F \u0641\u0639\u0644\u064A\u064B\u0627.",
            "\u0641\u064A studySchedule \u0627\u0633\u062A\u062E\u062F\u0645 date \u0628\u0635\u064A\u063A\u0629 YYYY-MM-DD \u0648subjectId \u0645\u0648\u062C\u0648\u062F \u0641\u0639\u0644\u064A\u064B\u0627 \u0648duration \u0628\u0627\u0644\u062F\u0642\u0627\u0626\u0642.",
            "\u0644\u0648 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0642\u0627\u0644 \u062C\u062F\u0648\u0644 \u0645\u0630\u0627\u0643\u0631\u0629\u060C \u0627\u0633\u062A\u062E\u062F\u0645 studySchedule. \u0644\u0648 \u0642\u0627\u0644 \u062C\u062F\u0648\u0644 \u0627\u0644\u062D\u0635\u0635\u060C \u0627\u0633\u062A\u062E\u062F\u0645 classSchedule.",
            "\u0644\u0627 \u062A\u0646\u0641\u0630 \u0623\u064A \u0639\u0645\u0644\u064A\u0629 \u0644\u0645 \u064A\u0637\u0644\u0628\u0647\u0627 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0648\u0636\u0648\u062D.",
            "\u0628\u0639\u062F \u0627\u0644\u062A\u0646\u0641\u064A\u0630 \u0642\u0644 \u0628\u0627\u062E\u062A\u0635\u0627\u0631 \u0645\u0627 \u062A\u0645 \u062A\u0646\u0641\u064A\u0630\u0647.",
            "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0637\u0627\u0644\u0628 \u0627\u0644\u062D\u0627\u0644\u064A\u0629:\n" + JSON.stringify(safeData)
          ].join("\n");
          const itemSchema = { type: "object", properties: {
            id: { type: "string" },
            name: { type: "string" },
            title: { type: "string" },
            subjectId: { type: "string" },
            unitId: { type: "string" },
            lessonId: { type: "string" },
            question: { type: "string" },
            answer: { type: "string" },
            correctAnswer: { type: "string" },
            reason: { type: "string" },
            notes: { type: "string" },
            content: { type: "string" },
            date: { type: "string" },
            duration: { type: "integer" },
            estimatedMinutes: { type: "integer" },
            status: { type: "string" },
            priority: { type: "string" },
            startTime: { type: "string" },
            dayOfWeek: { type: "integer" },
            endTime: { type: "string" },
            type: { type: "string" },
            difficulty: { type: "string" },
            kind: { type: "string" },
            description: { type: "string" },
            url: { type: "string" },
            fileName: { type: "string" },
            size: { type: "integer" },
            favorite: { type: "boolean" },
            color: { type: "string" },
            goal: { type: "string" },
            grade: { type: "string" },
            section: { type: "string" },
            school: { type: "string" },
            whatsapp: { type: "string" }
          } };
          const operationSchema = { type: "object", properties: {
            op: { type: "string", enum: ["add", "update", "delete", "replace"] },
            collection: { type: "string", enum: ["studySchedule", "classSchedule", "subjects", "units", "lessons", "tasks", "questions", "mistakes", "notes", "lectures", "profile"] },
            item: itemSchema,
            ids: { type: "array", items: { type: "string" } },
            items: { type: "array", items: itemSchema }
          }, required: ["op", "collection"] };
          const responseSchema = { type: "object", properties: {
            answer: { type: "string" },
            operations: { type: "array", items: operationSchema }
          }, required: ["answer", "operations"] };
          const contents = [...history, { role: "user", parts: [{ text: question }] }];
          let usageReserved = false;
          let reservedCount = 0;
          const reservation = await env.DB.prepare("INSERT INTO ai_usage(user_id,day,count) VALUES(?,?,1) ON CONFLICT(user_id,day) DO UPDATE SET count=count+1 WHERE count < ? RETURNING count").bind(u.id, day, limit).first();
          if (!reservation) return json({ error: "\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u064A\u0648\u0645\u064A \u0644\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0630\u0643\u064A (40 \u0631\u0633\u0627\u0644\u0629). \u062C\u0631\u0651\u0628 \u0628\u0643\u0631\u0629.", used: limit, remaining: 0, limit }, 429);
          reservedCount = Number(reservation.count || used + 1);
          usageReserved = true;
          try {
            const raw = await callGemini(env, contents, systemInstruction, { responseMimeType: "application/json", responseSchema });
            let result;
            try {
              result = JSON.parse(raw);
            } catch {
              throw new Error("AI_BAD_JSON");
            }
            const answer = String(result?.answer || "").trim();
            if (!answer) throw new Error("AI_EMPTY");
            const ops = Array.isArray(result?.operations) ? result.operations.slice(0, 12) : [];
            let executed = 0;
            const arr = /* @__PURE__ */ __name2((k) => Array.isArray(data?.[k]) ? data[k] : [], "arr");
            const saveArray = /* @__PURE__ */ __name2((k, v) => {
              data[k] = v;
            }, "saveArray");
            for (const op of ops) {
              const collection = String(op?.collection || "");
              const kind = String(op?.op || "");
              if (!["studySchedule", "classSchedule", "subjects", "units", "lessons", "tasks", "questions", "mistakes", "notes", "lectures", "profile"].includes(collection)) continue;
              if (collection === "profile") {
                if (kind === "update" || kind === "replace") {
                  const item = op?.item && typeof op.item === "object" ? op.item : {};
                  for (const key of ["name", "grade", "section", "school", "goal", "whatsapp"]) {
                    if (item[key] !== void 0) data.profile = { ...data.profile || {}, [key]: String(item[key]).slice(0, 500) };
                  }
                  executed++;
                }
                continue;
              }
              let list = arr(collection);
              if (kind === "delete") {
                const ids = new Set((Array.isArray(op?.ids) ? op.ids : []).map((x) => String(x)));
                if (ids.size) {
                  const next = list.filter((x) => !ids.has(String(x?.id)));
                  if (next.length !== list.length) {
                    saveArray(collection, next);
                    executed++;
                  }
                }
                continue;
              }
              const rawItem = op?.item && typeof op.item === "object" ? op.item : {};
              const normalized = { ...rawItem };
              if (kind === "add") {
                normalized.id = randomHex(8);
                if (collection === "studySchedule") {
                  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(normalized.date || ""))) continue;
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  normalized.duration = Math.max(15, Math.min(480, Math.round(Number(normalized.duration || 0))));
                  if (!normalized.duration) continue;
                } else if (collection === "subjects") {
                  normalized.name = String(normalized.name || "").trim().slice(0, 80);
                  if (!normalized.name) continue;
                  normalized.color = String(normalized.color || "#7C3AED");
                  normalized.priority = ["low", "medium", "high"].includes(String(normalized.priority)) ? normalized.priority : "medium";
                } else if (collection === "units") {
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  normalized.name = String(normalized.name || "").trim().slice(0, 100);
                  if (!normalized.name) continue;
                } else if (collection === "lessons") {
                  if (!safeData.units.some((x) => String(x.id) === String(normalized.unitId))) continue;
                  normalized.name = String(normalized.name || "").trim().slice(0, 120);
                  if (!normalized.name) continue;
                  normalized.estimatedMinutes = Math.max(5, Math.min(720, Math.round(Number(normalized.estimatedMinutes || 45))));
                  normalized.status = ["not_started", "in_progress", "completed", "skipped"].includes(String(normalized.status)) ? normalized.status : "not_started";
                  normalized.priority = ["low", "medium", "high"].includes(String(normalized.priority)) ? normalized.priority : "medium";
                } else if (collection === "tasks") {
                  if (!safeData.lessons.some((x) => String(x.id) === String(normalized.lessonId))) continue;
                  normalized.date = /^\d{4}-\d{2}-\d{2}$/.test(String(normalized.date || "")) ? String(normalized.date) : day;
                  normalized.estimatedMinutes = Math.max(5, Math.min(720, Math.round(Number(normalized.estimatedMinutes || 45))));
                  normalized.status = ["not_started", "in_progress", "completed", "skipped"].includes(String(normalized.status)) ? normalized.status : "not_started";
                  normalized.priority = ["low", "medium", "high"].includes(String(normalized.priority)) ? normalized.priority : "medium";
                } else if (collection === "questions") {
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  if (!String(normalized.question || "").trim() || !String(normalized.answer || "").trim()) continue;
                  normalized.difficulty = ["easy", "medium", "hard"].includes(String(normalized.difficulty)) ? normalized.difficulty : "medium";
                  normalized.type = ["mcq", "tf", "written"].includes(String(normalized.type)) ? normalized.type : "written";
                } else if (collection === "mistakes") {
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  if (!String(normalized.question || "").trim() || !String(normalized.correctAnswer || "").trim()) continue;
                  normalized.status = normalized.status === "fixed" ? "fixed" : "needs_review";
                } else if (collection === "notes") {
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  if (!String(normalized.title || "").trim() || !String(normalized.content || "").trim()) continue;
                  normalized.updatedAt = day;
                } else if (collection === "lectures") {
                  if (!safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  if (!String(normalized.title || "").trim()) continue;
                  normalized.kind = ["book", "pdf", "lecture", "link", "notes", "other"].includes(String(normalized.kind)) ? normalized.kind : "link";
                  normalized.description = String(normalized.description || "");
                  normalized.createdAt = day;
                  normalized.favorite = Boolean(normalized.favorite);
                } else if (collection === "classSchedule") {
                  if (normalized.subjectId && !safeData.subjects.some((x) => String(x.id) === String(normalized.subjectId))) continue;
                  normalized.dayOfWeek = Math.max(0, Math.min(6, Math.round(Number(normalized.dayOfWeek || 0))));
                  normalized.startTime = String(normalized.startTime || "17:00");
                  normalized.endTime = String(normalized.endTime || "18:00");
                  normalized.title = String(normalized.title || "\u0645\u0648\u0639\u062F").slice(0, 100);
                }
                list = [...list, normalized];
                saveArray(collection, list);
                executed++;
              } else if (kind === "replace") {
                if (collection === "studySchedule") {
                  const sourceItems = Array.isArray(op?.items) ? op.items : Array.isArray(result?.operations) ? result.operations.filter((x) => x.collection === "studySchedule" && x.op === "add").map((x) => x.item) : [];
                  const next = [];
                  for (const item of sourceItems.slice(0, 31)) {
                    if (/^\d{4}-\d{2}-\d{2}$/.test(String(item?.date || "")) && safeData.subjects.some((x) => String(x.id) === String(item?.subjectId)) && Number(item?.duration) >= 15) {
                      next.push({ id: randomHex(8), date: String(item.date), subjectId: String(item.subjectId), duration: Math.min(480, Math.round(Number(item.duration))) });
                    }
                  }
                  if (next.length) {
                    data.studySchedule = next;
                    executed++;
                  }
                }
              } else if (kind === "update") {
                const itemId = String(rawItem?.id || "").trim();
                if (!itemId) continue;
                const idx = list.findIndex((x) => String(x?.id) === itemId);
                if (idx < 0) continue;
                const current = { ...list[idx], ...rawItem, id: itemId };
                list[idx] = current;
                saveArray(collection, list);
                executed++;
              }
            }
            const now = Date.now();
            if (executed) {
              const serialized = JSON.stringify(data);
              if (serialized.length > 9e5) throw new Error("DATA_TOO_LARGE");
              await env.DB.prepare("INSERT INTO user_data(user_id,data_json,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data_json=excluded.data_json,updated_at=excluded.updated_at").bind(u.id, serialized, now).run();
            }
            await env.DB.prepare("INSERT INTO ai_messages(id,chat_id,role,text,created_at) VALUES(?,?,?,?,?)").bind(randomHex(12), chatId, "user", question, now).run();
            await env.DB.prepare("INSERT INTO ai_messages(id,chat_id,role,text,created_at) VALUES(?,?,?,?,?)").bind(randomHex(12), chatId, "assistant", answer, now + 1).run();
            await env.DB.prepare("UPDATE ai_chats SET updated_at=? WHERE id=? AND user_id=?").bind(now + 1, chatId, u.id).run();
            usageReserved = false;
            return json({ ok: true, answer, conversationId: chatId, action: { executed: executed > 0, count: executed }, used: reservedCount, remaining: Math.max(0, limit - reservedCount), limit, model: String(env.GEMINI_MODEL || "gemini-2.5-flash") });
          } catch (e) {
            if (usageReserved) {
              try {
                await env.DB.prepare("UPDATE ai_usage SET count=MAX(0,count-1) WHERE user_id=? AND day=?").bind(u.id, day).run();
              } catch (rollbackError) {
                console.error("AI quota rollback failed", rollbackError);
              }
            }
            console.error("AI request failed", e);
            const detail = String(e instanceof Error ? e.message : e || "").slice(0, 240);
            let userMessage = "\u062A\u0639\u0630\u0631 \u0639\u0644\u0649 Gemini \u0627\u0644\u0631\u062F \u0628\u0639\u062F \u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0627\u0644\u0627\u062A\u0635\u0627\u0644. \u062C\u0631\u0651\u0628 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.";
            let diagnosticCode = "AI_UNAVAILABLE";
            if (detail === "NO_AI") {
              diagnosticCode = "NO_AI";
              userMessage = "\u062E\u062F\u0645\u0629 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u063A\u064A\u0631 \u0645\u0647\u064A\u0623\u0629: \u0645\u0641\u062A\u0627\u062D Gemini \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062E\u0627\u062F\u0645.";
            } else if (detail.startsWith("AI_AUTH_ERROR:")) {
              diagnosticCode = "GEMINI_AUTH";
              userMessage = "\u0645\u0641\u062A\u0627\u062D Gemini \u0645\u0631\u0641\u0648\u0636 \u0645\u0646 Google. \u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u062A\u062D\u062A\u0627\u062C \u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0648\u0635\u0644\u0627\u062D\u064A\u0627\u062A\u0647 \u0641\u064A Cloudflare.";
            } else if (/HTTP_429/.test(detail)) {
              diagnosticCode = "GEMINI_QUOTA";
              userMessage = "\u0648\u0635\u0644\u062A \u062E\u062F\u0645\u0629 Gemini \u0625\u0644\u0649 \u062D\u062F \u0627\u0644\u0637\u0644\u0628\u0627\u062A \u0623\u0648 \u0627\u0644\u062D\u0635\u0629 \u0627\u0644\u0645\u062A\u0627\u062D\u0629. \u062C\u0631\u0651\u0628 \u0644\u0627\u062D\u0642\u064B\u0627.";
            } else if (/GENERATE_CONTENT_TIMEOUT/.test(detail)) {
              diagnosticCode = "GEMINI_TIMEOUT";
              userMessage = "Gemini \u0627\u062A\u0623\u062E\u0631 \u0641\u064A \u0627\u0644\u0631\u062F. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.";
            } else if (/HTTP_404/.test(detail)) {
              diagnosticCode = "GEMINI_MODEL_NOT_FOUND";
              userMessage = "\u0646\u0645\u0648\u0630\u062C Gemini \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0644\u0644\u0645\u0641\u062A\u0627\u062D \u0627\u0644\u062D\u0627\u0644\u064A. \u0631\u0627\u062C\u0639 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u0646\u0645\u0648\u0630\u062C \u0641\u064A Cloudflare.";
            } else if (/HTTP_400/.test(detail)) {
              diagnosticCode = "GEMINI_BAD_REQUEST";
              userMessage = "Google \u0631\u0641\u0636 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0637\u0644\u0628 Gemini. \u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0631\u0645\u0632 \u0627\u0644\u062A\u0634\u062E\u064A\u0635 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0625\u062F\u0627\u0631\u0629.";
            }
            return json({ ok: false, retry: true, error: userMessage, code: diagnosticCode }, 503);
          }
        }
        if (url.pathname === "/api/auth/register/start" && request.method === "POST") {
          const b = await body(request), email = cleanEmail(b?.email), name = cleanName(b?.name), password = String(b?.password || ""), phone = cleanPhone(b?.phone), accountType = b?.accountType === "parent" ? "parent" : "student";
          if (!name || !email || password.length < 8 || !phone) return json({ error: "\u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0648\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0637\u0644\u0648\u0628\u0629\u060C \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" }, 400);
          const exists = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
          if (exists) return json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          if (!validPhone(phone)) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          if (phone) {
            const phoneExists = await env.DB.prepare("SELECT user_id FROM user_phones WHERE phone=?").bind(phone).first();
            if (phoneExists) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          }
          const salt = randomHex(16), pass = await hashPassword(password, salt), code = generateOtpCode(), now = Date.now(), expires = now + 10 * 60 * 1e3, payload = JSON.stringify({ name, password_hash: pass, password_salt: salt, phone: phone || null, role: accountType });
          const recentRegister = await env.DB.prepare("SELECT created_at FROM auth_codes WHERE email=? AND type='register' ORDER BY created_at DESC LIMIT 1").bind(email).first();
          if (recentRegister && Date.now() - Number(recentRegister.created_at) < 6e4) return json({ error: "\u0627\u0633\u062A\u0646\u0649 60 \u062B\u0627\u0646\u064A\u0629 \u0642\u0628\u0644 \u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 429);
          await env.DB.prepare("DELETE FROM auth_codes WHERE email=? AND type='register'").bind(email).run();
          const authCodeId = randomHex(16);
          await env.DB.prepare("INSERT INTO auth_codes(id,email,type,code_hash,payload_json,expires_at,attempts,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(authCodeId, email, "register", await otpHash(email, "register", code), payload, expires, 0, now).run();
          let emailError = "";
          try {
            await sendEmailOtp(env, email, code, "register");
            return json({ ok: true, email, delivery: "email" });
          } catch (e) {
            emailError = (e instanceof Error ? e.message : String(e)).slice(0, 500);
            console.error("Registration OTP email delivery failed", { email, reason: emailError });
          }
          await env.DB.prepare("DELETE FROM auth_codes WHERE id=?").bind(authCodeId).run();
          ctx.waitUntil(sendAdminAlert(env, "\u274C \u0641\u0634\u0644 \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062D\u0633\u0627\u0628 \u0639\u0628\u0631 Gmail", "\u2709\uFE0F " + email + "\\n\u0627\u0644\u0633\u0628\u0628: " + emailError, "register_otp_failure", 60 * 1e3));
          return json({ error: "\u0644\u0645 \u0646\u062A\u0645\u0643\u0646 \u0645\u0646 \u0625\u0631\u0633\u0627\u0644 \u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0625\u0644\u0649 \u0628\u0631\u064A\u062F\u0643 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A. \u062C\u0631\u0651\u0628 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.", detail: emailError, retry: true }, 502);
        }
        if (url.pathname === "/api/auth/register/verify" && request.method === "POST") {
          const b = await body(request), email = cleanEmail(b?.email), code = String(b?.code || "").replace(/\D/g, "").slice(0, 6);
          const row = await env.DB.prepare("SELECT * FROM auth_codes WHERE email=? AND type='register' ORDER BY created_at DESC LIMIT 1").bind(email).first();
          if (!row || Number(row.expires_at) < Date.now()) return json({ error: "\u0627\u0644\u0643\u0648\u062F \u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u062A\u0647. \u0627\u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 400);
          if (!/^\d{4,10}$/.test(code)) return json({ error: "\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0628\u0634\u0643\u0644 \u0635\u062D\u064A\u062D" }, 400);
          if (Number(row.attempts) >= 5) return json({ error: "\u062A\u0645 \u062A\u062C\u0627\u0648\u0632 \u0639\u062F\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A. \u0627\u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 429);
          const ok = await otpHash(email, "register", code) === row.code_hash;
          if (!ok) {
            await env.DB.prepare("UPDATE auth_codes SET attempts=attempts+1 WHERE id=?").bind(row.id).run();
            return json({ error: "\u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u063A\u064A\u0631 \u0635\u062D\u064A\u062D" }, 400);
          }
          const p = JSON.parse(row.payload_json || "{}");
          const exists = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
          if (exists) {
            await env.DB.prepare("DELETE FROM auth_codes WHERE id=?").bind(row.id).run();
            return json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          }
          const id = randomHex(16), now = Date.now();
          await env.DB.batch([env.DB.prepare("INSERT INTO users(id,email,name,password_hash,password_salt,email_verified_at,role,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(id, email, p.name, p.password_hash, p.password_salt, now, p.role === "parent" ? "parent" : "student", now, now), env.DB.prepare("INSERT INTO user_data(user_id,data_json,updated_at) VALUES(?,?,?)").bind(id, "", now), ...p.phone ? [env.DB.prepare("INSERT INTO user_phones(user_id,phone,updated_at) VALUES(?,?,?)").bind(id, p.phone, now)] : [], env.DB.prepare("DELETE FROM auth_codes WHERE id=?").bind(row.id)]);
          ctx.waitUntil(sendAdminAlert(env, "\u{1F464} \u062A\u0633\u062C\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u062C\u062F\u064A\u062F", "\u{1F464} " + p.name + "\n\u2709\uFE0F " + email + "\n\u{1F4F1} " + String(p.phone || "\u063A\u064A\u0631 \u0645\u0631\u062A\u0628\u0637"), "new_user", 0));
          const token = await createSession(id, env);
          return json({ user: { id, email, name: p.name, phone: p.phone || null, role: p.role === "parent" ? "parent" : "student" } }, 200, { "set-cookie": sessionCookie(token) });
        }
        if (url.pathname === "/api/auth/forgot/start" && (request.method === "POST" || request.method === "GET")) {
          const b = request.method === "POST" ? await body(request) : null;
          const email = cleanEmail(request.method === "GET" ? url.searchParams.get("email") : b?.email);
          const u = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
          if (u) {
            const code = generateOtpCode(), now = Date.now();
            const recentReset = await env.DB.prepare("SELECT created_at FROM auth_codes WHERE email=? AND type='reset' ORDER BY created_at DESC LIMIT 1").bind(email).first();
            if (recentReset && Date.now() - Number(recentReset.created_at) < 6e4) return json({ error: "\u0627\u0633\u062A\u0646\u0649 60 \u062B\u0627\u0646\u064A\u0629 \u0642\u0628\u0644 \u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 429);
            await env.DB.prepare("DELETE FROM auth_codes WHERE email=? AND type='reset'").bind(email).run();
            await env.DB.prepare("INSERT INTO auth_codes(id,email,type,code_hash,payload_json,expires_at,attempts,created_at) VALUES(?,?,?,?,?,?,?,?)").bind(randomHex(16), email, "reset", await otpHash(email, "reset", code), null, now + 10 * 60 * 1e3, 0, now).run();
            await sendEmailOtp(env, email, code, "reset");
          }
          return json({ ok: true });
        }
        if (url.pathname === "/api/auth/reset" && request.method === "POST") {
          const b = await body(request), email = cleanEmail(b?.email), code = String(b?.code || "").replace(/\D/g, "").slice(0, 6), password = String(b?.password || "");
          if (password.length < 8) return json({ error: "\u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u0644\u0627\u0632\u0645 \u062A\u0643\u0648\u0646 8 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" }, 400);
          const row = await env.DB.prepare("SELECT * FROM auth_codes WHERE email=? AND type='reset' ORDER BY created_at DESC LIMIT 1").bind(email).first();
          if (!row || Number(row.expires_at) < Date.now()) return json({ error: "\u0627\u0644\u0643\u0648\u062F \u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u062A\u0647. \u0627\u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 400);
          if (Number(row.attempts) >= 5) return json({ error: "\u062A\u0645 \u062A\u062C\u0627\u0648\u0632 \u0639\u062F\u062F \u0627\u0644\u0645\u062D\u0627\u0648\u0644\u0627\u062A. \u0627\u0637\u0644\u0628 \u0643\u0648\u062F \u062C\u062F\u064A\u062F." }, 429);
          if (!/^\d{4,10}$/.test(code)) return json({ error: "\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0628\u0634\u0643\u0644 \u0635\u062D\u064A\u062D" }, 400);
          if (await otpHash(email, "reset", code) !== row.code_hash) {
            await env.DB.prepare("UPDATE auth_codes SET attempts=attempts+1 WHERE id=?").bind(row.id).run();
            return json({ error: "\u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u063A\u064A\u0631 \u0635\u062D\u064A\u062D" }, 400);
          }
          const u = await env.DB.prepare("SELECT id FROM users WHERE email=?").bind(email).first();
          if (!u) return json({ error: "\u0644\u0627 \u064A\u0648\u062C\u062F \u062D\u0633\u0627\u0628 \u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u064A\u0645\u064A\u0644" }, 404);
          const salt = randomHex(16), pass = await hashPassword(password, salt), now = Date.now();
          await env.DB.batch([env.DB.prepare("UPDATE users SET password_hash=?,password_salt=?,updated_at=? WHERE id=?").bind(pass, salt, now, u.id), env.DB.prepare("DELETE FROM auth_codes WHERE id=?").bind(row.id), env.DB.prepare("DELETE FROM sessions WHERE user_id=?").bind(u.id)]);
          return json({ ok: true });
        }
        if (url.pathname === "/api/auth/register" && request.method === "POST") {
          return json({ error: "\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u062A\u0633\u062C\u064A\u0644 \u0628\u0643\u0648\u062F \u0627\u0644\u062A\u0623\u0643\u064A\u062F \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A." }, 410);
        }
        if (url.pathname === "/api/auth/login" && request.method === "POST") {
          const loginBody = await body(request), loginEmail = cleanEmail(loginBody?.email), loginPassword = String(loginBody?.password || "");
          const ownerLoginHash = String(env.OWNER_LOGIN_HASH || "").trim();
          if (ownerLoginHash && loginEmail === "hamza@thanaweya.dev" && await sha256(loginPassword) === ownerLoginHash) {
            const owner = await env.DB.prepare("SELECT id,email,name FROM users WHERE id='owner-hamza'").first();
            if (owner) {
              await ensureLoginAudit(env);
              const token2 = await createSession(owner.id, env);
              await recordLogin(env, owner, request, "site");
              return json({ user: { id: owner.id, email: owner.email, name: owner.name, phone: null, role: "owner", verified: true } }, 200, { "set-cookie": sessionCookie(token2) }, request);
            }
          }
          const email = loginEmail, password = loginPassword, phone = cleanPhone(loginBody?.phone);
          const loginIp = String(request.headers.get("CF-Connecting-IP") || "unknown");
          const loginIpWait = await loginIpBlockSeconds(env, loginIp);
          if (loginIpWait > 0) return json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u062F\u062E\u0648\u0644 \u0643\u062B\u064A\u0631\u0629. \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }, 429, { "retry-after": String(loginIpWait) });
          const throttleKey = await loginThrottleKey(request, email);
          if (await loginBlocked(env, throttleKey)) return json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u062F\u062E\u0648\u0644 \u0643\u062B\u064A\u0631\u0629. \u0627\u0633\u062A\u0646\u0649 \u0631\u0628\u0639 \u0633\u0627\u0639\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }, 429, { "retry-after": "900" });
          const u = await env.DB.prepare("SELECT id,email,name,password_hash,password_salt,role,verified FROM users WHERE email=?").bind(email).first();
          if (!u || !await verifyPassword(password, u.password_salt, u.password_hash)) {
            await loginFailed(env, throttleKey);
            await loginIpFailed(env, loginIp);
            return json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0643\u0644\u0645\u0629 \u0627\u0644\u0633\u0631 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D\u0629" }, 401);
          }
          await loginSucceeded(env, throttleKey);
          if (phone && !validPhone(phone)) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          if (phone) {
            const phoneExists = await env.DB.prepare("SELECT user_id FROM user_phones WHERE phone=? AND user_id<>?").bind(phone, u.id).first();
            if (phoneExists) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
            await env.DB.prepare("INSERT INTO user_phones(user_id,phone,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET phone=excluded.phone,updated_at=excluded.updated_at").bind(u.id, phone, Date.now()).run();
          }
          const phoneRow = await env.DB.prepare("SELECT phone FROM user_phones WHERE user_id=?").bind(u.id).first();
          await ensureLoginAudit(env);
          const token = await createSession(u.id, env);
          await recordLogin(env, u, request, "site");
          return json({ user: { id: u.id, email: u.email, name: u.name, phone: phoneRow?.phone || null, role: u.role || "user", verified: await verifiedNow(env, u.id, u.role) } }, 200, { "set-cookie": sessionCookie(token) }, request);
        }
        if (url.pathname === "/api/auth/google" && request.method === "POST") {
          const googleClientId = String(env.GOOGLE_CLIENT_ID || "").trim();
          if (!googleClientId) return json({ error: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062C\u0648\u062C\u0644 \u0645\u0634 \u0645\u0641\u0639\u0651\u0644 \u062D\u0627\u0644\u064A\u064B\u0627. \u0627\u0633\u062A\u062E\u062F\u0645 \u0643\u0648\u062F \u0627\u0644\u0625\u064A\u0645\u064A\u0644." }, 503);
          const googleBody = await body(request);
          const googleAccountType = googleBody?.accountType === "parent" ? "parent" : "student";
          let googleClaims = null;
          try {
            googleClaims = await verifyGoogleIdToken(String(googleBody?.credential || ""), googleClientId);
          } catch (e) {
            const reason = String(e instanceof Error ? e.message : "");
            if (reason === "GOOGLE_CERTS_UNAVAILABLE") return json({ error: "\u062A\u0639\u0630\u0631 \u0627\u0644\u062A\u062D\u0642\u0642 \u0645\u0646 \u062D\u0633\u0627\u0628 \u062C\u0648\u062C\u0644 \u062F\u0644\u0648\u0642\u062A\u064A. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A \u0628\u0639\u062F \u0644\u062D\u0638\u0627\u062A.", retry: true }, 503);
            return json({ error: "\u062A\u0639\u0630\u0631 \u062A\u0623\u0643\u064A\u062F \u062D\u0633\u0627\u0628 \u062C\u0648\u062C\u0644. \u062C\u0631\u0651\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u062A\u0627\u0646\u064A." }, 401);
          }
          const googleEmail = cleanEmail(googleClaims?.email);
          const googleEmailVerified = googleClaims?.email_verified === true || String(googleClaims?.email_verified || "") === "true";
          if (!googleEmail || !googleEmailVerified) return json({ error: "\u062D\u0633\u0627\u0628 \u062C\u0648\u062C\u0644 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0641\u064A\u0647 \u0625\u064A\u0645\u064A\u0644 \u0645\u0648\u062B\u0651\u0642." }, 400);
          await ensureLoginAudit(env);
          const googleNow = Date.now();
          const existingUser = await env.DB.prepare("SELECT id,email,name,role,verified,email_verified_at FROM users WHERE email=?").bind(googleEmail).first();
          let googleUser = existingUser;
          let googleIsNew = false;
          if (existingUser) {
            if (!existingUser.email_verified_at) await env.DB.prepare("UPDATE users SET email_verified_at=?,updated_at=? WHERE id=?").bind(googleNow, googleNow, existingUser.id).run();
          } else {
            const googleUserId = randomHex(16);
            const googleName = cleanName(googleClaims?.name) || googleEmail.split("@")[0].slice(0, 80);
            const googleSalt = randomHex(16);
            const googlePassword = await hashPassword(randomHex(24), googleSalt);
            await env.DB.batch([
              env.DB.prepare("INSERT INTO users(id,email,name,password_hash,password_salt,email_verified_at,role,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(googleUserId, googleEmail, googleName, googlePassword, googleSalt, googleNow, googleAccountType, googleNow, googleNow),
              env.DB.prepare("INSERT OR IGNORE INTO user_data(user_id,data_json,updated_at) VALUES(?,?,?)").bind(googleUserId, "", googleNow)
            ]);
            googleUser = { id: googleUserId, email: googleEmail, name: googleName, role: googleAccountType, verified: 0 };
            googleIsNew = true;
            ctx.waitUntil(sendAdminAlert(env, "\u{1F464} \u062A\u0633\u062C\u064A\u0644 \u0645\u0633\u062A\u062E\u062F\u0645 \u062C\u062F\u064A\u062F \u0628\u062C\u0648\u062C\u0644", "\u{1F464} " + googleName + "\n\u2709\uFE0F " + googleEmail + "\n\u{1F510} \u0627\u0644\u062F\u062E\u0648\u0644: Google", "new_user", 0));
          }
          const googlePhoneRow = await env.DB.prepare("SELECT phone FROM user_phones WHERE user_id=?").bind(googleUser.id).first();
          const googleToken = await createSession(googleUser.id, env);
          await recordLogin(env, { ...googleUser, email: googleEmail }, request, "site");
          return json({ user: { id: googleUser.id, email: googleEmail, name: googleUser.name, phone: googlePhoneRow?.phone || null, role: googleUser.role || "student", verified: await verifiedNow(env, googleUser.id, googleUser.role) }, isNew: googleIsNew }, 200, { "set-cookie": sessionCookie(googleToken) }, request);
        }
        if (url.pathname === "/api/subscription/status" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const subscription = await getSubscription(env, u.id);
          const pending = await env.DB.prepare("SELECT id,status,created_at,transfer_phone FROM verification_requests WHERE user_id=? AND status='pending' ORDER BY created_at DESC LIMIT 1").bind(u.id).first();
          return json({ ok: true, subscription, pending: pending ? { id: String(pending.id), status: String(pending.status), createdAt: Number(pending.created_at || 0), transferPhone: String(pending.transfer_phone || "") } : null, paymentPhone: await getPaymentPhone(env) });
        }
        if (url.pathname === "/api/subscription/submit" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const active = await hasActiveSubscription(env, u.id);
          if (active) return json({ error: "\u0627\u0634\u062A\u0631\u0627\u0643\u0643 \u0645\u0627 \u0632\u0627\u0644 \u0645\u0641\u0639\u0651\u0644\u064B\u0627 \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
          const pending = await env.DB.prepare("SELECT id FROM verification_requests WHERE user_id=? AND status='pending' LIMIT 1").bind(u.id).first();
          if (pending) return json({ error: "\u0639\u0646\u062F\u0643 \u0637\u0644\u0628 \u062A\u0648\u062B\u064A\u0642 \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0628\u0627\u0644\u0641\u0639\u0644." }, 409);
          const form = await request.formData();
          const transferPhone = cleanPhone(form.get("transferPhone"));
          const file = form.get("receipt");
          if (!validPhone(transferPhone)) return json({ error: "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0627\u0644\u0644\u064A \u062D\u0648\u0651\u0644\u062A \u0645\u0646\u0647 \u0628\u0634\u0643\u0644 \u0635\u062D\u064A\u062D." }, 400);
          if (!(file instanceof File)) return json({ error: "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0625\u064A\u0635\u0627\u0644 \u0627\u0644\u062A\u062D\u0648\u064A\u0644." }, 400);
          const type = String(file.type || "").toLowerCase();
          if ((!type.startsWith("image/") || type === "image/svg+xml")) return json({ error: "\u0627\u0644\u0625\u064A\u0635\u0627\u0644 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0635\u0648\u0631\u0629." }, 400);
          if (file.size < 1024 || file.size > 5 * 1024 * 1024) return json({ error: "\u062D\u062C\u0645 \u0635\u0648\u0631\u0629 \u0627\u0644\u0625\u064A\u0635\u0627\u0644 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0628\u064A\u0646 1KB \u06485MB." }, 400);
          const requestId = randomHex(16), now = Date.now();
          await env.DB.prepare("INSERT INTO verification_requests(id,user_id,status,transfer_phone,receipt_file_id,created_at) VALUES(?,?,?,?,?,?)").bind(requestId, u.id, "pending", "" + transferPhone, "pending", now).run();
          try {
            const uRow = await env.DB.prepare("SELECT name,email FROM users WHERE id=?").bind(u.id).first();
            const caption = ["\u{1F4B3} \u0637\u0644\u0628 \u062A\u0648\u062B\u064A\u0642 \u0645\u062F\u0641\u0648\u0639 \u062C\u062F\u064A\u062F", "", "\u{1F464} \u0627\u0644\u0627\u0633\u0645: " + String(uRow?.name || u.name || "\u2014"), "\u2709\uFE0F \u0627\u0644\u0625\u064A\u0645\u064A\u0644: " + String(uRow?.email || u.email || "\u2014"), "\u{1F4F1} \u0631\u0642\u0645 \u0627\u0644\u062A\u062D\u0648\u064A\u0644: " + transferPhone, "\u{1F194} Request: " + requestId, "\u{1F550} " + adminFormatDate(now), "", "\u0631\u0627\u062C\u0639 \u0627\u0644\u0625\u064A\u0635\u0627\u0644 \u062B\u0645 \u0627\u062E\u062A\u0631 \u0627\u0644\u0642\u0631\u0627\u0631."].join("\n");
            const replyMarkup = verificationKeyboard(requestId);
            const tg = await telegramSendPhoto(env, String(env.TELEGRAM_CHAT_ID), file, caption, replyMarkup);
            const photo = Array.isArray(tg?.result?.photo) ? tg.result.photo[tg.result.photo.length - 1] : null;
            const fileId = String(photo?.file_id || "");
            const messageId = String(tg?.result?.message_id || "");
            if (!fileId) throw new Error("Telegram \u0644\u0645 \u064A\u0639\u0637\u0650 file_id \u0644\u0644\u0625\u064A\u0635\u0627\u0644.");
            await env.DB.prepare("UPDATE verification_requests SET receipt_file_id=?,telegram_message_id=? WHERE id=?").bind(fileId, messageId, requestId).run();
            return json({ ok: true, requestId, messageId });
          } catch (e) {
            await env.DB.prepare("DELETE FROM verification_requests WHERE id=?").bind(requestId).run();
            throw e;
          }
        }
        if (url.pathname === "/api/account/whatsapp" && (request.method === "GET" || request.method === "PUT")) {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (request.method === "GET") {
            const row = await env.DB.prepare("SELECT phone FROM user_phones WHERE user_id=?").bind(u.id).first();
            return json({ phone: row?.phone || "" });
          }
          const b = await body(request), phone = cleanPhone(b?.phone);
          if (phone && !validPhone(phone)) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          if (phone) {
            const exists = await env.DB.prepare("SELECT user_id FROM user_phones WHERE phone=? AND user_id<>?").bind(phone, u.id).first();
            if (exists) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
            await env.DB.prepare("INSERT INTO user_phones(user_id,phone,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET phone=excluded.phone,updated_at=excluded.updated_at").bind(u.id, phone, Date.now()).run();
          } else {
            await env.DB.prepare("DELETE FROM user_phones WHERE user_id=?").bind(u.id).run();
          }
          return json({ ok: true, phone });
        }
        if (url.pathname === "/api/study/session" || url.pathname === "/api/study/prefs" || url.pathname === "/api/study/stats" || url.pathname === "/api/social/me" || url.pathname === "/api/social/avatars") {
          await ensureSocialSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const todayKey = socialDay(url.searchParams.get("today")) || socialToday();
          if (url.pathname === "/api/study/session" && request.method === "POST") {
            const b = await body(request);
            const sessionId = String(b?.sessionId ?? "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
            const day = socialDay(b?.day) || todayKey;
            const claimedMinutes = Math.max(0, Math.min(STUDY_DAY_MAX_MINUTES, Math.round(Number(b?.minutes) || 0)));
            if (sessionId.length < 8) return json({ error: "\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u062C\u0644\u0633\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
            if (day < socialDayMinus(todayKey, 400) || day > socialDayMinus(todayKey, -1)) return json({ error: "\u0627\u0644\u064A\u0648\u0645 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
            const existing = await env.DB.prepare("SELECT user_id,minutes,started_at FROM study_sessions WHERE id=?").bind(sessionId).first();
            if (existing && String(existing.user_id) !== u.id) return json({ error: "\u0627\u0644\u062C\u0644\u0633\u0629 \u0645\u0634 \u0628\u062A\u0627\u0639\u062A\u0643" }, 403);
            const now = Date.now();
            const prevMinutes = existing ? Math.max(0, Number(existing.minutes) || 0) : 0;
            let sessionAnchor = existing ? Number(existing.started_at) || now : now;
            if (sessionAnchor < STUDY_CAP_DEPLOY_TS && now - sessionAnchor < prevMinutes * 6e4) sessionAnchor = now - prevMinutes * 6e4;
            const allowedMinutes = Math.min(STUDY_SESSION_MAX_MINUTES, Math.floor((now - sessionAnchor) / 6e4) + STUDY_SESSION_GRACE_MINUTES);
            const minutes = Math.min(claimedMinutes, allowedMinutes);
            const capped = claimedMinutes > minutes;
            await env.DB.prepare("INSERT INTO study_sessions(id,user_id,day,minutes,started_at,updated_at) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET minutes=MAX(study_sessions.minutes,excluded.minutes),day=excluded.day,started_at=excluded.started_at,updated_at=excluded.updated_at").bind(sessionId, u.id, day, minutes, sessionAnchor, now).run();
            const dayTotals = await studyRecomputeDay(env, u.id, day);
            return json({ ok: true, session: { id: sessionId, minutes, capped }, day: dayTotals, me: await socialMePayload(env, u.id, todayKey) });
          }
          if (url.pathname === "/api/study/prefs" && request.method === "GET") {
            const row = await env.DB.prepare("SELECT goal_minutes FROM study_prefs WHERE user_id=?").bind(u.id).first();
            return json({ goalMinutes: Number(row?.goal_minutes || 0) });
          }
          if (url.pathname === "/api/study/prefs" && request.method === "PUT") {
            const b = await body(request);
            const goal = Math.max(0, Math.min(480, Math.round(Number(b?.goalMinutes) || 0)));
            await env.DB.prepare("INSERT INTO study_prefs(user_id,goal_minutes,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET goal_minutes=excluded.goal_minutes,updated_at=excluded.updated_at").bind(u.id, goal, Date.now()).run();
            return json({ ok: true, goalMinutes: goal });
          }
          if (url.pathname === "/api/study/stats" && request.method === "GET") {
            const rows = (await env.DB.prepare("SELECT day,minutes FROM study_days WHERE user_id=? AND day>=? AND day<=?").bind(u.id, socialDayMinus(todayKey, 400), todayKey).all()).results || [];
            const byDay = new Map(rows.map((r) => [String(r.day), Number(r.minutes || 0)]));
            const last7 = [];
            for (let i = 6; i >= 0; i--) {
              const d = socialDayMinus(todayKey, i);
              last7.push({ day: d, minutes: byDay.get(d) || 0 });
            }
            const prefs = await env.DB.prepare("SELECT goal_minutes FROM study_prefs WHERE user_id=?").bind(u.id).first();
            const streak = socialStreak(rows.map((r) => ({ day: String(r.day), minutes: Number(r.minutes || 0) })), todayKey);
            const studied = rows.filter((r) => Number(r.minutes || 0) >= STREAK_MIN_MINUTES).map((r) => String(r.day)).sort();
            let best = 0, run = 0, prev = "";
            for (const d of studied) {
              run = prev && socialDayMinus(prev, -1) === d ? run + 1 : 1;
              prev = d;
              if (run > best) best = run;
            }
            return json({ today: { day: todayKey, minutes: byDay.get(todayKey) || 0, goalMinutes: Number(prefs?.goal_minutes || 0) }, week: { minutes: last7.reduce((n, d) => n + d.minutes, 0), days: last7 }, streak, bestStreak: best, totalMinutes: rows.reduce((n, r) => n + Number(r.minutes || 0), 0), coins: await socialCoinTotal(env, u.id) });
          }
          if (url.pathname === "/api/social/me" && request.method === "GET") {
            return json({ me: await socialMePayload(env, u.id, todayKey) });
          }
          if (url.pathname === "/api/social/avatars" && request.method === "GET") {
            const ids = String(url.searchParams.get("ids") || "").split(",").map((x) => x.trim()).filter(Boolean).slice(0, 16);
            if (!ids.length) return json({ avatars: {} });
            const marks = ids.map(() => "?").join(",");
            const res = await env.DB.prepare(`SELECT user_id,avatar FROM social_profile WHERE avatar<>'' AND user_id IN (${marks}) AND (opt_in=1 OR user_id=?)`).bind(...ids, u.id).all();
            const avatars = {};
            for (const r of res.results || []) avatars[String(r.user_id)] = String(r.avatar || "");
            return json({ avatars });
          }
        }
        if (url.pathname === "/api/study-rooms/usage" && request.method === "GET") {
          await ensureStudyRoomSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u064B\u0627." }, 401);
          return json({ usage: await roomUsageFor(env, u.id) });
        }
        const roomPath = url.pathname.match(/^\/api\/study-rooms(?:\/([^/]+))?(?:\/(live|messages|report|tasks|ice))?$/);
        if (roomPath && (request.method === "GET" || request.method === "POST")) {
          await ensureStudyRoomSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u0633\u062C\u0651\u0644 \u0627\u0644\u062F\u062E\u0648\u0644 \u0623\u0648\u0644\u064B\u0627." }, 401);
          if (u.role === "parent") return json({ error: "\u063A\u0631\u0641 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u0645\u062A\u0627\u062D\u0629 \u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 \u0641\u0642\u0637." }, 403);
          const roomId = roomPath[1] ? decodeURIComponent(roomPath[1]) : "";
          const endpoint = roomPath[2] || "";
          if (!roomId && request.method === "GET") {
            const rows = await env.DB.prepare("SELECT r.id,r.title,r.subject,r.description,r.visibility,r.owner_user_id AS ownerId,o.name AS ownerName,r.created_at AS createdAt,(SELECT COUNT(*) FROM study_room_members m WHERE m.room_id=r.id) AS memberCount,EXISTS(SELECT 1 FROM study_room_members mine WHERE mine.room_id=r.id AND mine.user_id=?) AS isMember FROM study_rooms r JOIN users o ON o.id=r.owner_user_id WHERE r.status='open' AND (r.visibility<>'hidden' OR r.owner_user_id=? OR EXISTS(SELECT 1 FROM study_room_members mine WHERE mine.room_id=r.id AND mine.user_id=?)) ORDER BY CASE WHEN r.owner_user_id=? THEN 0 ELSE 1 END,r.created_at DESC LIMIT 60").bind(u.id, u.id, u.id, u.id).all();
            return json({ rooms: rows.results || [] });
          }
          if (!roomId && request.method === "POST") {
            const b = await body(request), action = String(b?.action || "");
            if (action === "joinByCode") {
              const code = String(b?.inviteCode || "").replace(/\s+/g, "").toUpperCase().slice(0, 32);
              if (code.length < 8) return json({ error: "\u0627\u0643\u062A\u0628 \u0643\u0648\u062F \u062F\u0639\u0648\u0629 \u0635\u062D\u064A\u062D\u064B\u0627." }, 400);
              const codeLimit = await roomLimitResponse(env, u.id);
              if (codeLimit) return codeLimit;
              const room2 = await env.DB.prepare("SELECT r.id,r.title,r.subject,r.description,r.visibility,r.owner_user_id AS ownerId,o.name AS ownerName,(SELECT COUNT(*) FROM study_room_members m WHERE m.room_id=r.id) AS memberCount,EXISTS(SELECT 1 FROM study_room_members mine WHERE mine.room_id=r.id AND mine.user_id=?) AS isMember FROM study_rooms r JOIN users o ON o.id=r.owner_user_id WHERE r.status='open' AND r.visibility IN ('private','hidden') AND r.invite_hash=? LIMIT 1").bind(u.id, await sha256(code)).first();
              if (!room2) return json({ error: "\u0643\u0648\u062F \u0627\u0644\u062F\u0639\u0648\u0629 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D \u0623\u0648 \u0623\u0646 \u0627\u0644\u063A\u0631\u0641\u0629 \u0623\u064F\u063A\u0644\u0642\u062A." }, 404);
              const already = !!room2.isMember;
              const stub2 = env.STUDY_ROOM_HUB.getByName(String(room2.id));
              const reserve = await stub2.fetch("https://study-room.internal/reserve", { method: "POST", headers: { "x-room-user-id": u.id, "x-room-user-name": u.name, "x-room-id": String(room2.id) } });
              if (!reserve.ok) {
                const data = await reserve.json().catch(() => ({}));
                return json({ error: data.error || "\u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0643\u062A\u0645\u0644\u0629." }, reserve.status);
              }
              if (!already) {
                try {
                  await env.DB.prepare("INSERT INTO study_room_members(room_id,user_id,joined_at) VALUES(?,?,?)").bind(room2.id, u.id, Date.now()).run();
                } catch (e) {
                  await stub2.fetch("https://study-room.internal/release", { method: "POST", headers: { "x-room-user-id": u.id } });
                  throw e;
                }
              }
              return json({ ok: true, room: { ...room2, memberCount: Number(room2.memberCount || 0) + (already ? 0 : 1), isMember: true } });
            }
            if (action === "create") {
              const title = String(b?.title || "").trim().slice(0, 60), subject = String(b?.subject || "\u0639\u0627\u0645").trim().slice(0, 50), description = String(b?.description || "").trim().slice(0, 180), visibility = String(b?.visibility || "public");
              if (title.length < 3) return json({ error: "\u0627\u0633\u0645 \u0627\u0644\u063A\u0631\u0641\u0629 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 3 \u0623\u062D\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
              if (!["public", "private", "hidden"].includes(visibility)) return json({ error: "\u0646\u0648\u0639 \u0627\u0644\u063A\u0631\u0641\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
              const owned = await env.DB.prepare("SELECT COUNT(*) AS n FROM study_rooms WHERE owner_user_id=? AND status='open'").bind(u.id).first();
              if (Number(owned?.n || 0) >= 3) return json({ error: "\u064A\u0645\u0643\u0646\u0643 \u0625\u0646\u0634\u0627\u0621 3 \u063A\u0631\u0641 \u0645\u0641\u062A\u0648\u062D\u0629 \u0628\u062D\u062F \u0623\u0642\u0635\u0649." }, 429);
              const id = randomHex(16), inviteCode = visibility === "public" ? "" : randomHex(8).toUpperCase(), now = Date.now();
              const stub2 = env.STUDY_ROOM_HUB.getByName(id);
              const reserve = await stub2.fetch("https://study-room.internal/reserve", { method: "POST", headers: { "x-room-user-id": u.id, "x-room-user-name": u.name, "x-room-id": id } });
              if (!reserve.ok) return json({ error: "\u062A\u0639\u0630\u0631 \u062A\u062C\u0647\u064A\u0632 \u0627\u0644\u063A\u0631\u0641\u0629. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649." }, 503);
              try {
                await env.DB.batch([
                  env.DB.prepare("INSERT INTO study_rooms(id,title,subject,description,visibility,invite_hash,owner_user_id,status,created_at,updated_at) VALUES(?,?,?,?,?,?,?,'open',?,?)").bind(id, title, subject, description, visibility, inviteCode ? await sha256(inviteCode) : null, u.id, now, now),
                  env.DB.prepare("INSERT INTO study_room_members(room_id,user_id,joined_at) VALUES(?,?,?)").bind(id, u.id, now)
                ]);
              } catch (e) {
                await stub2.fetch("https://study-room.internal/release", { method: "POST", headers: { "x-room-user-id": u.id } });
                throw e;
              }
              return json({ ok: true, room: { id, title, subject, description, visibility, ownerId: u.id, ownerName: u.name, memberCount: 1, isMember: true }, inviteCode: inviteCode || null });
            }
            return json({ error: "\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." }, 400);
          }
          const room = await env.DB.prepare("SELECT id,title,subject,description,visibility,invite_hash AS inviteHash,owner_user_id AS ownerId,status FROM study_rooms WHERE id=?").bind(roomId).first();
          if (!room || room.status !== "open") return json({ error: "\u0627\u0644\u063A\u0631\u0641\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 \u0623\u0648 \u0623\u064F\u063A\u0644\u0642\u062A." }, 404);
          const member = await env.DB.prepare("SELECT user_id FROM study_room_members WHERE room_id=? AND user_id=?").bind(roomId, u.id).first();
          const isOwner = room.ownerId === u.id;
          const stub = env.STUDY_ROOM_HUB.getByName(roomId);
          if (endpoint === "live" && request.method === "GET") {
            if (!member) return json({ error: "\u0627\u0646\u0636\u0645 \u0644\u0644\u063A\u0631\u0641\u0629 \u0623\u0648\u0644\u064B\u0627." }, 403);
            if (request.headers.get("Upgrade") !== "websocket") return json({ error: "\u0627\u062A\u0635\u0627\u0644 \u0645\u0628\u0627\u0634\u0631 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 426);
            const liveLimit = await roomLimitResponse(env, u.id);
            if (liveLimit) return liveLimit;
            const headers = new Headers(request.headers);
            const moderator = !!await env.DB.prepare("SELECT 1 AS yes FROM study_room_moderators WHERE room_id=? AND user_id=?").bind(roomId, u.id).first();
            headers.set("x-room-user-id", u.id);
            headers.set("x-room-user-name", u.name);
            headers.set("x-room-is-owner", isOwner ? "1" : "0");
            headers.set("x-room-is-moderator", moderator ? "1" : "0");
            headers.set("x-room-id", roomId);
            return stub.fetch(new Request("https://study-room.internal/websocket", { method: "GET", headers }));
          }
          if (endpoint === "messages" && request.method === "GET") {
            if (!member) return json({ error: "\u0627\u0646\u0636\u0645 \u0644\u0644\u063A\u0631\u0641\u0629 \u0623\u0648\u0644\u064B\u0627." }, 403);
            const history = await stub.fetch("https://study-room.internal/history", { headers: { "x-room-user-id": u.id } });
            const historyData = await history.json().catch(() => ({ messages: [], members: [] }));
            const moderators = await env.DB.prepare("SELECT user_id FROM study_room_moderators WHERE room_id=?").bind(roomId).all();
            return json({ ...historyData, ownerId: room.ownerId, moderatorIds: (moderators.results || []).map((x) => String(x.user_id)) }, history.status);
          }
          if (endpoint === "ice" && request.method === "GET") {
            if (!member) return json({ error: "\u0627\u0646\u0636\u0645 \u0644\u0644\u063A\u0631\u0641\u0629 \u0623\u0648\u0644\u064B\u0627." }, 403);
            const iceServers = [{ urls: "stun:stun.l.google.com:19302" }];
            return json({ iceServers, turnConfigured: false, transportMode: "stun-only" });
          }
          if (endpoint === "tasks" && request.method === "GET") {
            if (!member) return json({ error: "\u0627\u0646\u0636\u0645 \u0644\u0644\u063A\u0631\u0641\u0629 \u0623\u0648\u0644\u064B\u0627." }, 403);
            const rows = await env.DB.prepare("SELECT t.id,t.user_id AS userId,u.name AS userName,t.title,t.completed,t.created_at AS createdAt,t.updated_at AS updatedAt FROM study_room_tasks t JOIN users u ON u.id=t.user_id WHERE t.room_id=? ORDER BY t.created_at ASC LIMIT 250").bind(roomId).all();
            return json({ tasks: (rows.results || []).map((t) => ({ ...t, completed: Number(t.completed) === 1, createdAt: Number(t.createdAt), updatedAt: Number(t.updatedAt) })) });
          }
          if (endpoint === "tasks" && request.method === "POST") {
            if (!member) return json({ error: "\u0627\u0646\u0636\u0645 \u0644\u0644\u063A\u0631\u0641\u0629 \u0623\u0648\u0644\u064B\u0627." }, 403);
            const b = await body(request), action = String(b?.action || ""), now = Date.now();
            if (action === "create") {
              const title = String(b?.title || "").replace(/[\\u0000-\\u001f]/g, " ").trim().slice(0, 100);
              if (title.length < 2) return json({ error: "\u0627\u0643\u062A\u0628 \u0645\u0647\u0645\u0629 \u0648\u0627\u0636\u062D\u0629 \u0645\u0646 \u062D\u0631\u0641\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644." }, 400);
              const count = await env.DB.prepare("SELECT COUNT(*) AS n FROM study_room_tasks WHERE room_id=? AND user_id=?").bind(roomId, u.id).first();
              if (Number(count?.n || 0) >= 30) return json({ error: "\u0627\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 30 \u0645\u0647\u0645\u0629 \u0644\u0643\u0644 \u0637\u0627\u0644\u0628 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629." }, 429);
              await env.DB.prepare("INSERT INTO study_room_tasks(id,room_id,user_id,title,completed,created_at,updated_at) VALUES(?,?,?,?,0,?,?)").bind(randomHex(12), roomId, u.id, title, now, now).run();
            } else if (action === "toggle" || action === "delete") {
              const taskId = String(b?.taskId || "").slice(0, 80);
              const task = await env.DB.prepare("SELECT id,completed FROM study_room_tasks WHERE id=? AND room_id=? AND user_id=?").bind(taskId, roomId, u.id).first();
              if (!task) return json({ error: "\u0627\u0644\u0645\u0647\u0645\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 \u0623\u0648 \u0644\u0627 \u062A\u062E\u0635\u0643." }, 404);
              if (action === "toggle") await env.DB.prepare("UPDATE study_room_tasks SET completed=?,updated_at=? WHERE id=? AND user_id=?").bind(Number(task.completed) === 1 ? 0 : 1, now, taskId, u.id).run();
              else await env.DB.prepare("DELETE FROM study_room_tasks WHERE id=? AND user_id=?").bind(taskId, u.id).run();
            } else return json({ error: "\u0625\u062C\u0631\u0627\u0621 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." }, 400);
            await stub.fetch("https://study-room.internal/broadcast", { method: "POST", headers: { "x-room-user-id": u.id, "content-type": "application/json" }, body: JSON.stringify({ type: "tasks_refresh" }) });
            return json({ ok: true });
          }
          if (endpoint === "report" && request.method === "POST") {
            if (!member) return json({ error: "\u0644\u0627\u0632\u0645 \u062A\u0643\u0648\u0646 \u0639\u0636\u0648\u064B\u0627 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629 \u0644\u0625\u0631\u0633\u0627\u0644 \u0628\u0644\u0627\u063A." }, 403);
            const b = await body(request), targetId = String(b?.targetUserId || "").slice(0, 100), reason = String(b?.reason || "").trim().slice(0, 80), details = String(b?.details || "").trim().slice(0, 800);
            if (!targetId || targetId === u.id) return json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0639\u0636\u0648\u064B\u0627 \u0622\u062E\u0631 \u0644\u0644\u0625\u0628\u0644\u0627\u063A \u0639\u0646\u0647." }, 400);
            if (!["\u0625\u0633\u0627\u0621\u0629 \u0623\u0648 \u062A\u0646\u0645\u0631", "\u0645\u0636\u0627\u064A\u0642\u0629 \u0623\u0648 \u062A\u0646\u0645\u0631", "\u0631\u0633\u0627\u0626\u0644 \u0645\u0632\u0639\u062C\u0629", "\u0633\u0644\u0648\u0643 \u063A\u064A\u0631 \u0645\u0646\u0627\u0633\u0628", "\u0645\u062E\u0627\u0644\u0641\u0629 \u0623\u062E\u0631\u0649"].includes(reason)) return json({ error: "\u0633\u0628\u0628 \u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D." }, 400);
            const target = await env.DB.prepare("SELECT u.id,u.name FROM users u JOIN study_room_members m ON m.user_id=u.id WHERE m.room_id=? AND u.id=?").bind(roomId, targetId).first();
            if (!target) return json({ error: "\u0627\u0644\u0639\u0636\u0648 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629." }, 404);
            const recent = await env.DB.prepare("SELECT COUNT(*) AS n FROM study_room_reports WHERE reporter_id=? AND created_at>?").bind(u.id, Date.now() - 36e5).first();
            if (Number(recent?.n || 0) >= 5) return json({ error: "\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u0645\u0624\u0642\u062A \u0644\u0644\u0628\u0644\u0627\u063A\u0627\u062A. \u062D\u0627\u0648\u0644 \u0644\u0627\u062D\u0642\u064B\u0627." }, 429);
            const history = await stub.fetch("https://study-room.internal/history", { headers: { "x-room-user-id": u.id } });
            const historyData = await history.json().catch(() => ({ messages: [] }));
            const evidence = { capturedAt: Date.now(), room: { id: room.id, title: room.title }, target: { id: target.id, name: target.name }, messages: (historyData.messages || []).slice(-40).map((m) => ({ id: m.id, userId: m.user_id, name: m.name, content: m.content, createdAt: m.created_at })) };
            const id = randomHex(10), now = Date.now();
            await env.DB.prepare("INSERT INTO study_room_reports(id,room_id,reporter_id,target_user_id,reason,details,status,evidence_json,created_at,updated_at) VALUES(?,?,?,?,?,?,'open',?,?,?)").bind(id, roomId, u.id, targetId, reason, details, JSON.stringify(evidence), now, now).run();
            const excerpt = evidence.messages.slice(-8).map((m) => "\u2022 " + String(m.name) + ": " + String(m.content).slice(0, 180)).join("\n");
            ctx.waitUntil(notifyOwnerTelegram(env, "\u{1F6A8} \u0628\u0644\u0627\u063A \u063A\u0631\u0641\u0629 \u0645\u0630\u0627\u0643\u0631\u0629 \u062C\u062F\u064A\u062F\n\n\u{1F194} " + id + "\n\u{1F3E0} \u0627\u0644\u063A\u0631\u0641\u0629: " + room.title + "\n\u{1F464} \u0627\u0644\u0645\u0628\u0644\u0651\u063A: " + u.name + "\n\u{1F464} \u0627\u0644\u0639\u0636\u0648 \u0627\u0644\u0645\u064F\u0628\u0644\u0651\u063A \u0639\u0646\u0647: " + target.name + "\n\u{1F4C2} \u0627\u0644\u0633\u0628\u0628: " + reason + "\n\u{1F4DD} \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644: " + (details || "\u0644\u0627 \u062A\u0648\u062C\u062F") + "\n\n\u{1F4CE} \u0645\u0642\u062A\u0637\u0641\u0627\u062A \u0627\u0644\u062F\u0644\u064A\u0644 (\u0622\u062E\u0631 \u0627\u0644\u0631\u0633\u0627\u0626\u0644 \u0648\u0642\u062A \u0627\u0644\u0628\u0644\u0627\u063A):\n" + (excerpt || "\u0644\u0627 \u062A\u0648\u062C\u062F \u0631\u0633\u0627\u0626\u0644 \u0646\u0635\u064A\u0629 \u0645\u062D\u0641\u0648\u0638\u0629."), { inline_keyboard: [[{ text: "\u{1F50E} \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", callback_data: "srr:in_review:" + id }, { text: "\u2705 \u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644", callback_data: "srr:resolved:" + id }], [{ text: "\u{1F6AB} \u0631\u0641\u0636 \u0627\u0644\u0628\u0644\u0627\u063A", callback_data: "srr:rejected:" + id }]] }));
            return json({ ok: true, message: "\u0648\u0635\u0644 \u0627\u0644\u0628\u0644\u0627\u063A \u0644\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0639 \u062D\u0641\u0638 \u0645\u0642\u062A\u0637\u0641\u0627\u062A \u0627\u0644\u062F\u0631\u062F\u0634\u0629 \u0648\u0642\u062A \u0627\u0644\u0625\u0628\u0644\u0627\u063A. \u0644\u0627 \u064A\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0635\u0648\u062A." });
          }
          if (request.method === "POST" && !endpoint) {
            const b = await body(request), action = String(b?.action || "");
            if (action === "join") {
              const joinLimit = await roomLimitResponse(env, u.id);
              if (joinLimit) return joinLimit;
              const already = !!member;
              if (!already && room.visibility !== "public" && !isOwner) {
                const code = String(b?.inviteCode || "").trim().toUpperCase();
                if (!code || await sha256(code) !== String(room.inviteHash || "")) return json({ error: "\u0643\u0648\u062F \u0627\u0644\u062F\u0639\u0648\u0629 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D." }, 403);
              }
              const reserve = await stub.fetch("https://study-room.internal/reserve", { method: "POST", headers: { "x-room-user-id": u.id, "x-room-user-name": u.name, "x-room-id": roomId } });
              if (!reserve.ok) {
                const data = await reserve.json().catch(() => ({}));
                return json({ error: data.error || "\u0627\u0644\u063A\u0631\u0641\u0629 \u0645\u0643\u062A\u0645\u0644\u0629." }, reserve.status);
              }
              if (!already) {
                try {
                  await env.DB.prepare("INSERT INTO study_room_members(room_id,user_id,joined_at) VALUES(?,?,?)").bind(roomId, u.id, Date.now()).run();
                } catch (e) {
                  await stub.fetch("https://study-room.internal/release", { method: "POST", headers: { "x-room-user-id": u.id } });
                  throw e;
                }
              }
              return json({ ok: true });
            }
            if (action === "addModerator" || action === "removeModerator" || action === "transferOwnership") {
              if (!isOwner) return json({ error: "\u0645\u0627\u0644\u0643 \u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0642\u0637 \u064A\u0642\u062F\u0631 \u064A\u062F\u064A\u0631 \u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A." }, 403);
              const targetId = String(b?.targetUserId || "").slice(0, 100);
              if (!targetId || targetId === u.id) return json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0639\u0636\u0648\u064B\u0627 \u0622\u062E\u0631 \u0645\u0646 \u0627\u0644\u063A\u0631\u0641\u0629." }, 400);
              const target = await env.DB.prepare("SELECT m.user_id FROM study_room_members m WHERE m.room_id=? AND m.user_id=?").bind(roomId, targetId).first();
              if (!target) return json({ error: "\u0627\u0644\u0634\u062E\u0635 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0639\u0636\u0648\u064B\u0627 \u062D\u0627\u0644\u064A\u064B\u0627 \u0641\u064A \u0627\u0644\u063A\u0631\u0641\u0629." }, 404);
              if (action === "addModerator") {
                await env.DB.prepare("INSERT OR IGNORE INTO study_room_moderators(room_id,user_id,created_by,created_at) VALUES(?,?,?,?)").bind(roomId, targetId, u.id, Date.now()).run();
              } else if (action === "removeModerator") {
                await env.DB.prepare("DELETE FROM study_room_moderators WHERE room_id=? AND user_id=?").bind(roomId, targetId).run();
              } else {
                await env.DB.prepare("UPDATE study_rooms SET owner_user_id=?,updated_at=? WHERE id=? AND owner_user_id=?").bind(targetId, Date.now(), roomId, u.id).run();
                await env.DB.prepare("DELETE FROM study_room_moderators WHERE room_id=? AND user_id=?").bind(roomId, targetId).run();
              }
              const mods = await env.DB.prepare("SELECT user_id FROM study_room_moderators WHERE room_id=?").bind(roomId).all();
              const moderatorIds = (mods.results || []).map((x) => String(x.user_id));
              await stub.fetch("https://study-room.internal/roles", { method: "POST", headers: { "x-room-user-id": "system", "content-type": "application/json" }, body: JSON.stringify({ ownerId: action === "transferOwnership" ? targetId : room.ownerId, moderatorIds }) });
              const owner = await env.DB.prepare("SELECT u.name FROM study_rooms r JOIN users u ON u.id=r.owner_user_id WHERE r.id=?").bind(roomId).first();
              return json({ ok: true, ownerId: action === "transferOwnership" ? targetId : room.ownerId, ownerName: String(owner?.name || ""), moderatorIds });
            }
            if (action === "leave") {
              if (!member) return json({ ok: true });
              await stub.fetch("https://study-room.internal/release", { method: "POST", headers: { "x-room-user-id": u.id } });
              await env.DB.prepare("DELETE FROM study_room_members WHERE room_id=? AND user_id=?").bind(roomId, u.id).run();
              await closeStudyRoomIfUnstaffed(env, roomId);
              return json({ ok: true });
            }
            if (action === "close") {
              if (!isOwner) return json({ error: "\u0635\u0627\u062D\u0628 \u0627\u0644\u063A\u0631\u0641\u0629 \u0641\u0642\u0637 \u064A\u0642\u062F\u0631 \u064A\u0642\u0641\u0644\u0647\u0627." }, 403);
              await env.DB.prepare("UPDATE study_rooms SET status='closed',updated_at=? WHERE id=?").bind(Date.now(), roomId).run();
              await env.DB.prepare("DELETE FROM study_room_members WHERE room_id=?").bind(roomId).run();
              await stub.fetch("https://study-room.internal/close", { method: "POST", headers: { "x-room-user-id": u.id } });
              return json({ ok: true });
            }
            return json({ error: "\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641." }, 400);
          }
          return json({ error: "\u0637\u0631\u064A\u0642\u0629 \u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u062F\u0639\u0648\u0645\u0629." }, 405);
        }
        if (url.pathname === "/api/community" && (request.method === "GET" || request.method === "POST")) {
          await ensureAuthSchema(env);
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_posts (id TEXT PRIMARY KEY,user_id TEXT NOT NULL,subject TEXT NOT NULL,kind TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,deleted_at INTEGER,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_comments (id TEXT PRIMARY KEY,post_id TEXT NOT NULL,user_id TEXT NOT NULL,content TEXT NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(post_id) REFERENCES community_posts(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_likes (post_id TEXT NOT NULL,user_id TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(post_id,user_id),FOREIGN KEY(post_id) REFERENCES community_posts(id) ON DELETE CASCADE,FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE)").run();
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_reports (id TEXT PRIMARY KEY,post_id TEXT NOT NULL,reporter_id TEXT NOT NULL,reason TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open',created_at INTEGER NOT NULL,FOREIGN KEY(post_id) REFERENCES community_posts(id) ON DELETE CASCADE,FOREIGN KEY(reporter_id) REFERENCES users(id) ON DELETE CASCADE)").run();
          try {
            await env.DB.prepare("ALTER TABLE community_reports ADD COLUMN reporter_note TEXT NOT NULL DEFAULT ''").run();
          } catch {
          }
          try {
            await env.DB.prepare("ALTER TABLE community_reports ADD COLUMN evidence_json TEXT NOT NULL DEFAULT '{}'").run();
          } catch {
          }
          try {
            await env.DB.prepare("ALTER TABLE community_reports ADD COLUMN updated_at INTEGER NOT NULL DEFAULT 0").run();
          } catch {
          }
          try {
            await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_community_reports_status_created ON community_reports(status,created_at DESC)").run();
          } catch {
          }
          await env.DB.prepare("CREATE TABLE IF NOT EXISTS community_best_answers (post_id TEXT PRIMARY KEY,comment_id TEXT NOT NULL,selected_by TEXT NOT NULL,created_at INTEGER NOT NULL,FOREIGN KEY(post_id) REFERENCES community_posts(id) ON DELETE CASCADE,FOREIGN KEY(comment_id) REFERENCES community_comments(id) ON DELETE CASCADE,FOREIGN KEY(selected_by) REFERENCES users(id) ON DELETE CASCADE)").run();
          await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(deleted_at,created_at)").run();
          if (request.method === "GET") {
            const rows = await env.DB.prepare("SELECT p.id,p.user_id AS userId,u.name,u.role AS authorRole,(CASE WHEN u.role='owner' THEN 1 WHEN EXISTS(SELECT 1 FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND s.expires_at>strftime('%s','now')*1000) THEN 1 ELSE 0 END) AS verified,p.subject,p.kind,p.title,p.content,p.created_at AS createdAt,(SELECT COUNT(*) FROM community_likes l WHERE l.post_id=p.id) AS likes,EXISTS(SELECT 1 FROM community_likes l WHERE l.post_id=p.id AND l.user_id=?) AS liked,(SELECT c.id FROM community_best_answers b JOIN community_comments c ON c.id=b.comment_id WHERE b.post_id=p.id) AS bestCommentId FROM community_posts p JOIN users u ON u.id=p.user_id WHERE p.deleted_at IS NULL ORDER BY CASE WHEN u.role='owner' THEN 0 ELSE 1 END,(CASE WHEN u.role='owner' THEN 1 WHEN EXISTS(SELECT 1 FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' AND s.expires_at>strftime('%s','now')*1000) THEN 1 ELSE 0 END) DESC,p.created_at DESC LIMIT 100").bind(u.id).all();
            const posts = await Promise.all((rows.results || []).map(async (p) => {
              const cs = await env.DB.prepare("SELECT c.id,c.post_id AS postId,c.user_id AS userId,u.name,c.content,c.created_at AS createdAt FROM community_comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=? ORDER BY c.created_at ASC LIMIT 100").bind(p.id).all();
              return { ...p, isAdmin: p.authorRole === "owner", createdAt: Number(p.createdAt), likes: Number(p.likes || 0), liked: !!p.liked, isMine: p.userId === u.id, comments: (cs.results || []).map((c) => ({ ...c, createdAt: Number(c.createdAt) })) };
            }));
            return json({ ok: true, posts });
          }
          const b = await body(request);
          const action = String(b?.action || "");
          const postId = String(b?.postId || "").slice(0, 80);
          const now = Date.now();
          if (action === "create") {
            const title = String(b?.title || "").trim().slice(0, 120), content = String(b?.content || "").trim().slice(0, 4e3), subject = String(b?.subject || "\u0639\u0627\u0645").slice(0, 60), kind = String(b?.kind || "discussion");
            if (title.length < 2 || content.length < 3) return json({ error: "\u0627\u0644\u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0642\u0635\u064A\u0631 \u062C\u062F\u064B\u0627" }, 400);
            if (!["discussion", "question", "resource"].includes(kind)) return json({ error: "\u0646\u0648\u0639 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
            const id = crypto.randomUUID();
            await env.DB.prepare("INSERT INTO community_posts(id,user_id,subject,kind,title,content,created_at) VALUES(?,?,?,?,?,?,?)").bind(id, u.id, subject, kind, title, content, now).run();
            return json({ ok: true, id });
          }
          if (action === "comment") {
            const content = String(b?.content || "").trim().slice(0, 1200);
            if (content.length < 1) return json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0631\u062F \u0623\u0648\u0644\u064B\u0627" }, 400);
            const post = await env.DB.prepare("SELECT id FROM community_posts WHERE id=? AND deleted_at IS NULL").bind(postId).first();
            if (!post) return json({ error: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
            await env.DB.prepare("INSERT INTO community_comments(id,post_id,user_id,content,created_at) VALUES(?,?,?,?,?)").bind(crypto.randomUUID(), postId, u.id, content, now).run();
            return json({ ok: true });
          }
          if (action === "like") {
            const post = await env.DB.prepare("SELECT id FROM community_posts WHERE id=? AND deleted_at IS NULL").bind(postId).first();
            if (!post) return json({ error: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
            const exists = await env.DB.prepare("SELECT post_id FROM community_likes WHERE post_id=? AND user_id=?").bind(postId, u.id).first();
            if (exists) await env.DB.prepare("DELETE FROM community_likes WHERE post_id=? AND user_id=?").bind(postId, u.id).run();
            else await env.DB.prepare("INSERT INTO community_likes(post_id,user_id,created_at) VALUES(?,?,?)").bind(postId, u.id, now).run();
            return json({ ok: true, liked: !exists });
          }
          if (action === "best") {
            const commentId = String(b?.commentId || "").slice(0, 80);
            const post = await env.DB.prepare("SELECT id,user_id,kind FROM community_posts WHERE id=? AND deleted_at IS NULL").bind(postId).first();
            const comment = await env.DB.prepare("SELECT id FROM community_comments WHERE id=? AND post_id=?").bind(commentId, postId).first();
            if (!post || post.user_id !== u.id || post.kind !== "question" || !comment) return json({ error: "\u0644\u0627 \u064A\u0645\u0643\u0646 \u062A\u062D\u062F\u064A\u062F \u0623\u0641\u0636\u0644 \u0625\u062C\u0627\u0628\u0629 \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u062F\u064A" }, 403);
            await env.DB.prepare("INSERT INTO community_best_answers(post_id,comment_id,selected_by,created_at) VALUES(?,?,?,?) ON CONFLICT(post_id) DO UPDATE SET comment_id=excluded.comment_id,selected_by=excluded.selected_by,created_at=excluded.created_at").bind(postId, commentId, u.id, now).run();
            return json({ ok: true });
          }
          if (action === "report") {
            if (!postId) return json({ error: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u062D\u062F\u062F\u0629" }, 400);
            const post = await env.DB.prepare("SELECT p.id,p.user_id,p.subject,p.kind,p.title,p.content,p.created_at,u.name AS authorName FROM community_posts p JOIN users u ON u.id=p.user_id WHERE p.id=? AND p.deleted_at IS NULL").bind(postId).first();
            if (!post) return json({ error: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
            if (post.user_id === u.id) return json({ error: "\u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0625\u0628\u0644\u0627\u063A \u0639\u0646 \u0645\u0634\u0627\u0631\u0643\u062A\u0643" }, 400);
            const reason = String(b?.reason || "").trim().slice(0, 80);
            const reporterNote = String(b?.details || "").trim().slice(0, 1e3);
            if (!["\u0625\u0633\u0627\u0621\u0629 \u0623\u0648 \u062A\u0646\u0645\u0631", "\u0645\u062D\u062A\u0648\u0649 \u063A\u064A\u0631 \u0644\u0627\u0626\u0642", "\u062A\u062D\u0631\u0634 \u0623\u0648 \u0645\u0636\u0627\u064A\u0642\u0627\u062A", "\u0633\u0628\u0627\u0645 \u0623\u0648 \u0625\u0632\u0639\u0627\u062C", "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0634\u062E\u0635\u064A\u0629", "\u0645\u062E\u0627\u0644\u0641\u0629 \u0623\u062E\u0631\u0649"].includes(reason)) return json({ error: "\u0633\u0628\u0628 \u0627\u0644\u0628\u0644\u0627\u063A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
            const prior = await env.DB.prepare("SELECT id FROM community_reports WHERE post_id=? AND reporter_id=? AND status IN ('open','in_review')").bind(postId, u.id).first();
            if (prior) return json({ ok: true, message: "\u0633\u0628\u0642 \u0625\u0631\u0633\u0627\u0644 \u0628\u0644\u0627\u063A \u0645\u0641\u062A\u0648\u062D \u0639\u0646 \u0647\u0630\u0647 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629." });
            const recentReports = await env.DB.prepare("SELECT COUNT(*) AS n FROM community_reports WHERE reporter_id=? AND created_at>?").bind(u.id, now - 60 * 60 * 1e3).first();
            if (Number(recentReports?.n || 0) >= 5) return json({ error: "\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u0645\u0624\u0642\u062A \u0644\u0644\u0628\u0644\u0627\u063A\u0627\u062A. \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0644\u0627\u062D\u0642\u064B\u0627." }, 429);
            const comments = await env.DB.prepare("SELECT c.id,u.name,c.content,c.created_at FROM community_comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=? ORDER BY c.created_at DESC LIMIT 12").bind(postId).all();
            const evidence = { capturedAt: now, post: { id: String(post.id), author: String(post.authorName || "\u0637\u0627\u0644\u0628"), subject: String(post.subject || ""), kind: String(post.kind || ""), title: String(post.title || ""), content: String(post.content || "").slice(0, 4e3), createdAt: Number(post.created_at || 0) }, comments: (comments.results || []).reverse().map((x) => ({ id: String(x.id), author: String(x.name || "\u0637\u0627\u0644\u0628"), content: String(x.content || "").slice(0, 1200), createdAt: Number(x.created_at || 0) })) };
            const reportId = randomHex(10);
            await env.DB.prepare("INSERT INTO community_reports(id,post_id,reporter_id,reason,status,created_at,reporter_note,evidence_json,updated_at) VALUES(?,?,?,?,?,?,?,?,?)").bind(reportId, postId, u.id, reason, "open", now, reporterNote, JSON.stringify(evidence), now).run();
            const commentEvidence = (comments.results || []).slice(0, 5).reverse().map((x) => "\u2022 " + String(x.name || "\u0637\u0627\u0644\u0628") + ": " + String(x.content || "").slice(0, 180)).join("\n");
            const evidenceText = "\u{1F4CC} \u0627\u0644\u062F\u0644\u064A\u0644 \u0627\u0644\u0645\u062D\u0641\u0648\u0638 \u0648\u0642\u062A \u0627\u0644\u0628\u0644\u0627\u063A:\n" + String(post.title || "\u0628\u062F\u0648\u0646 \u0639\u0646\u0648\u0627\u0646") + "\n" + String(post.content || "").slice(0, 650) + "\n\n\u{1F4AC} \u0645\u0642\u062A\u0637\u0641\u0627\u062A \u0645\u0646 \u0627\u0644\u0631\u062F\u0648\u062F:\n" + (commentEvidence || "\u0644\u0627 \u062A\u0648\u062C\u062F \u0631\u062F\u0648\u062F \u0648\u0642\u062A \u0627\u0644\u0628\u0644\u0627\u063A.");
            ctx.waitUntil(notifyOwnerTelegram(env, "\u{1F6A8} \u0628\u0644\u0627\u063A \u0645\u062C\u062A\u0645\u0639 \u062C\u062F\u064A\u062F\n\n\u{1F194} " + reportId + "\n\u{1F464} \u0627\u0644\u0645\u0628\u0644\u0651\u063A: " + u.name + "\n\u{1F464} \u0635\u0627\u062D\u0628 \u0627\u0644\u0645\u062D\u062A\u0648\u0649: " + String(post.authorName || "\u0637\u0627\u0644\u0628") + "\n\u{1F4C2} \u0627\u0644\u0633\u0628\u0628: " + reason + "\n\u{1F4DD} \u062A\u0648\u0636\u064A\u062D \u0627\u0644\u0645\u0628\u0644\u0651\u063A: " + (reporterNote || "\u0644\u0645 \u064A\u0636\u0641 \u062A\u0648\u0636\u064A\u062D\u064B\u0627") + "\n\n" + evidenceText, { inline_keyboard: [[{ text: "\u{1F50E} \u0642\u064A\u062F \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629", callback_data: "crs:in_review:" + reportId }, { text: "\u2705 \u062A\u0645 \u0627\u0644\u062A\u0639\u0627\u0645\u0644", callback_data: "crs:resolved:" + reportId }], [{ text: "\u{1F6AB} \u0631\u0641\u0636 \u0627\u0644\u0628\u0644\u0627\u063A", callback_data: "crs:rejected:" + reportId }]] }));
            return json({ ok: true, id: reportId, message: "\u0648\u0635\u0644 \u0627\u0644\u0628\u0644\u0627\u063A \u0644\u0644\u0625\u062F\u0627\u0631\u0629 \u0645\u0639 \u062D\u0641\u0638 \u0646\u0633\u062E\u0629 \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0648\u0627\u0644\u0631\u062F\u0648\u062F \u0648\u0642\u062A \u0627\u0644\u0625\u0628\u0644\u0627\u063A." });
          }
          if (action === "delete") {
            const post = await env.DB.prepare("SELECT id,user_id FROM community_posts WHERE id=? AND deleted_at IS NULL").bind(postId).first();
            if (!post) return json({ error: "\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629" }, 404);
            if (post.user_id !== u.id && u.role !== "owner") return json({ error: "\u063A\u064A\u0631 \u0645\u0633\u0645\u0648\u062D \u0628\u062D\u0630\u0641 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u062F\u064A" }, 403);
            await env.DB.prepare("UPDATE community_posts SET deleted_at=? WHERE id=?").bind(now, postId).run();
            return json({ ok: true });
          }
          return json({ error: "\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0639\u0631\u0648\u0641" }, 400);
        }
        if (url.pathname === "/api/family" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const [links, requests] = await Promise.all([
            env.DB.prepare("SELECT l.id,l.parent_id AS parentId,l.student_id AS studentId,p.name AS parentName,p.email AS parentEmail,s.name AS studentName,s.email AS studentEmail,l.created_at AS createdAt FROM parent_student_links l JOIN users p ON p.id=l.parent_id JOIN users s ON s.id=l.student_id WHERE l.parent_id=? OR l.student_id=? ORDER BY l.created_at DESC").bind(u.id, u.id).all(),
            env.DB.prepare("SELECT r.id,r.parent_id AS parentId,r.student_id AS studentId,r.status,r.created_at AS createdAt,p.name AS parentName,p.email AS parentEmail,s.name AS studentName FROM parent_link_requests r JOIN users p ON p.id=r.parent_id JOIN users s ON s.id=r.student_id WHERE (r.parent_id=? OR r.student_id=?) ORDER BY r.created_at DESC LIMIT 100").bind(u.id, u.id).all()
          ]);
          return json({ links: links.results || [], requests: requests.results || [] });
        }
        if (url.pathname === "/api/family/requests" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (u.role !== "parent") return json({ error: "\u0647\u0630\u0647 \u0627\u0644\u0648\u0638\u064A\u0641\u0629 \u0645\u062A\u0627\u062D\u0629 \u0644\u062D\u0633\u0627\u0628 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631 \u0641\u0642\u0637" }, 403);
          const b = await body(request), email = cleanEmail(b?.studentEmail);
          if (!email) return json({ error: "\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0627\u0644\u0637\u0627\u0644\u0628" }, 400);
          const student = await env.DB.prepare("SELECT id,role FROM users WHERE email=?").bind(email).first();
          if (!student || student.id === u.id || student.role === "parent" || student.role === "owner") return json({ ok: true });
          const linked = await env.DB.prepare("SELECT id FROM parent_student_links WHERE parent_id=? AND student_id=?").bind(u.id, student.id).first();
          if (linked) return json({ error: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u0631\u062A\u0628\u0637 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          const pending = await env.DB.prepare("SELECT id FROM parent_link_requests WHERE parent_id=? AND student_id=? AND status='pending'").bind(u.id, student.id).first();
          if (pending) return json({ error: "\u064A\u0648\u062C\u062F \u0637\u0644\u0628 \u0631\u0628\u0637 \u0642\u064A\u062F \u0627\u0644\u0627\u0646\u062A\u0638\u0627\u0631 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          const now = Date.now();
          await env.DB.prepare("INSERT INTO parent_link_requests(id,parent_id,student_id,status,created_at,updated_at) VALUES(?,?,?,'pending',?,?)").bind(randomHex(16), u.id, student.id, now, now).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/family/requests/decision" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (u.role === "parent" || u.role === "owner") return json({ error: "\u0645\u0648\u0627\u0641\u0642\u0629 \u0627\u0644\u0631\u0628\u0637 \u0645\u0646 \u062D\u0633\u0627\u0628 \u0627\u0644\u0637\u0627\u0644\u0628 \u0641\u0642\u0637" }, 403);
          const b = await body(request), id = String(b?.requestId || ""), decision = String(b?.decision || "");
          if (!id || !["approve", "reject"].includes(decision)) return json({ error: "\u0637\u0644\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          const row = await env.DB.prepare("SELECT id,parent_id,student_id FROM parent_link_requests WHERE id=? AND student_id=? AND status='pending'").bind(id, u.id).first();
          if (!row) return json({ error: "\u0627\u0644\u0637\u0644\u0628 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u062A\u0645\u062A \u0645\u0639\u0627\u0644\u062C\u062A\u0647 \u0628\u0627\u0644\u0641\u0639\u0644" }, 404);
          const now = Date.now();
          if (decision === "approve") await env.DB.batch([
            env.DB.prepare("INSERT OR IGNORE INTO parent_student_links(id,parent_id,student_id,created_at) VALUES(?,?,?,?)").bind(randomHex(16), row.parent_id, row.student_id, now),
            env.DB.prepare("UPDATE parent_link_requests SET status='accepted',updated_at=? WHERE id=? AND status='pending'").bind(now, id)
          ]);
          else await env.DB.prepare("UPDATE parent_link_requests SET status='rejected',updated_at=? WHERE id=? AND status='pending'").bind(now, id).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/family/links" && request.method === "DELETE") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), id = String(b?.linkId || "");
          if (!id) return json({ error: "\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637 \u0645\u0637\u0644\u0648\u0628" }, 400);
          const result = await env.DB.prepare("DELETE FROM parent_student_links WHERE id=? AND (parent_id=? OR student_id=?)").bind(id, u.id, u.id).run();
          if (!result.meta.changes) return json({ error: "\u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0641\u0635\u0644\u0647" }, 404);
          return json({ ok: true });
        }
        if (url.pathname === "/api/family/student-data" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (u.role !== "parent") return json({ error: "\u0647\u0630\u0647 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062A\u0627\u062D\u0629 \u0644\u062D\u0633\u0627\u0628 \u0648\u0644\u064A \u0627\u0644\u0623\u0645\u0631 \u0641\u0642\u0637" }, 403);
          const studentId = String(url.searchParams.get("studentId") || "");
          if (!studentId) return json({ error: "\u0645\u0639\u0631\u0651\u0641 \u0627\u0644\u0637\u0627\u0644\u0628 \u0645\u0637\u0644\u0648\u0628" }, 400);
          const linked = await env.DB.prepare("SELECT id FROM parent_student_links WHERE parent_id=? AND student_id=?").bind(u.id, studentId).first();
          if (!linked) return json({ error: "\u0644\u0627 \u064A\u0648\u062C\u062F \u0627\u0631\u062A\u0628\u0627\u0637 \u0641\u0639\u0651\u0627\u0644 \u064A\u0633\u0645\u062D \u0628\u0642\u0631\u0627\u0621\u0629 \u0647\u0630\u0647 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A" }, 403);
          const row = await env.DB.prepare("SELECT data_json,updated_at FROM user_data WHERE user_id=?").bind(studentId).first();
          let data = {};
          try {
            data = row?.data_json ? JSON.parse(row.data_json) || {} : {};
          } catch {
            data = {};
          }
          const safeData = { profile: { name: String(data?.profile?.name || "") }, subjects: Array.isArray(data?.subjects) ? data.subjects.map((x) => ({ id: x.id, name: x.name, color: x.color, priority: x.priority })) : [], units: Array.isArray(data?.units) ? data.units.map((x) => ({ id: x.id, subjectId: x.subjectId, name: x.name })) : [], lessons: Array.isArray(data?.lessons) ? data.lessons.map((x) => ({ id: x.id, unitId: x.unitId, name: x.name, status: x.status, estimatedMinutes: x.estimatedMinutes })) : [], tasks: Array.isArray(data?.tasks) ? data.tasks.map((x) => ({ id: x.id, lessonId: x.lessonId, status: x.status, date: x.date, estimatedMinutes: x.estimatedMinutes })) : [], sessions: Array.isArray(data?.sessions) ? data.sessions.map((x) => ({ id: x.id, date: x.date, duration: x.duration, type: x.type })) : [], studySchedule: Array.isArray(data?.studySchedule) ? data.studySchedule : [] };
          return json({ data: safeData, updatedAt: Number(row?.updated_at || 0) });
        }
        if (url.pathname === "/api/family/conversation" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const linkId = String(url.searchParams.get("linkId") || "");
          const link = await env.DB.prepare("SELECT id FROM parent_student_links WHERE id=? AND (parent_id=? OR student_id=?)").bind(linkId, u.id, u.id).first();
          if (!link) return json({ error: "\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u0645\u0633\u0627\u062D\u0629 \u0627\u0644\u0645\u0634\u062A\u0631\u0643\u0629" }, 403);
          const [messages, goals] = await Promise.all([
            env.DB.prepare("SELECT m.id,m.sender_id AS senderId,m.recipient_id AS recipientId,m.message,m.created_at AS createdAt,u.name AS senderName FROM family_messages m JOIN users u ON u.id=m.sender_id WHERE m.link_id=? ORDER BY m.created_at ASC LIMIT 200").bind(linkId).all(),
            env.DB.prepare("SELECT id,title,proposed_by AS proposedBy,status,student_approved AS studentApproved,parent_approved AS parentApproved,created_at AS createdAt FROM family_goals WHERE link_id=? ORDER BY created_at DESC LIMIT 100").bind(linkId).all()
          ]);
          return json({ messages: messages.results || [], goals: goals.results || [] });
        }
        if (url.pathname === "/api/family/messages" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), linkId = String(b?.linkId || ""), message2 = String(b?.message || "").trim().slice(0, 1e3);
          if (!linkId || message2.length < 1) return json({ error: "\u0627\u0643\u062A\u0628 \u0631\u0633\u0627\u0644\u0629 \u0642\u0635\u064A\u0631\u0629" }, 400);
          const link = await env.DB.prepare("SELECT parent_id,student_id FROM parent_student_links WHERE id=? AND (parent_id=? OR student_id=?)").bind(linkId, u.id, u.id).first();
          if (!link) return json({ error: "\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0625\u0631\u0633\u0627\u0644 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0645\u0633\u0627\u062D\u0629" }, 403);
          const recipient = link.parent_id === u.id ? link.student_id : link.parent_id;
          await env.DB.prepare("INSERT INTO family_messages(id,link_id,sender_id,recipient_id,message,created_at) VALUES(?,?,?,?,?,?)").bind(randomHex(16), linkId, u.id, recipient, message2, Date.now()).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/family/goals" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), linkId = String(b?.linkId || ""), title = String(b?.title || "").trim().slice(0, 160);
          if (!linkId || title.length < 3) return json({ error: "\u0627\u0643\u062A\u0628 \u0647\u062F\u0641\u064B\u0627 \u0648\u0627\u0636\u062D\u064B\u0627" }, 400);
          const link = await env.DB.prepare("SELECT parent_id,student_id FROM parent_student_links WHERE id=? AND (parent_id=? OR student_id=?)").bind(linkId, u.id, u.id).first();
          if (!link) return json({ error: "\u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0642\u062A\u0631\u0627\u062D \u0647\u062F\u0641 \u0647\u0646\u0627" }, 403);
          const isParent = link.parent_id === u.id, now = Date.now();
          await env.DB.prepare("INSERT INTO family_goals(id,link_id,title,proposed_by,status,student_approved,parent_approved,created_at,updated_at) VALUES(?,?,?,?,'pending',?,?,?,?)").bind(randomHex(16), linkId, title, u.id, isParent ? 0 : 1, isParent ? 1 : 0, now, now).run();
          return json({ ok: true });
        }
        if (url.pathname === "/api/family/goals/decision" && request.method === "POST") {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          const b = await body(request), goalId = String(b?.goalId || ""), decision = String(b?.decision || "");
          if (!goalId || !["approve", "reject"].includes(decision)) return json({ error: "\u0637\u0644\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          const goal = await env.DB.prepare("SELECT g.id,g.link_id,l.parent_id,l.student_id,g.student_approved,g.parent_approved FROM family_goals g JOIN parent_student_links l ON l.id=g.link_id WHERE g.id=? AND g.status='pending' AND (l.parent_id=? OR l.student_id=?)").bind(goalId, u.id, u.id).first();
          if (!goal) return json({ error: "\u0627\u0644\u0647\u062F\u0641 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0644\u0627 \u062A\u0645\u0644\u0643 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0639\u062F\u064A\u0644\u0647" }, 404);
          if (decision === "reject") {
            await env.DB.prepare("UPDATE family_goals SET status='rejected',updated_at=? WHERE id=? AND status='pending'").bind(Date.now(), goalId).run();
          } else {
            const isParent = goal.parent_id === u.id;
            const studentApproved = Number(goal.student_approved) === 1 || !isParent;
            const parentApproved = Number(goal.parent_approved) === 1 || isParent;
            await env.DB.prepare("UPDATE family_goals SET student_approved=?,parent_approved=?,status=?,updated_at=? WHERE id=? AND status='pending'").bind(studentApproved ? 1 : 0, parentApproved ? 1 : 0, studentApproved && parentApproved ? "active" : "pending", Date.now(), goalId).run();
          }
          return json({ ok: true });
        }
        if (url.pathname === "/api/auth/me" && request.method === "GET") {
          const u = await userFrom(request, env);
          if (!u) return json({ user: null });
          const row = await env.DB.prepare("SELECT phone FROM user_phones WHERE user_id=?").bind(u.id).first();
          const subscription = await getSubscription(env, u.id);
          const verified = subscription.status === "active" || String(u.role || "") === "owner";
          ctx.waitUntil(notifyExpiringSoon(env, u.id, subscription));
          return json({ user: { id: u.id, email: u.email, name: u.name, phone: row?.phone || null, role: u.role || "user", verified, subscription } });
        }
        if (url.pathname === "/api/account/profile" && (request.method === "GET" || request.method === "PUT")) {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (request.method === "GET") {
            const row = await env.DB.prepare("SELECT phone FROM user_phones WHERE user_id=?").bind(u.id).first();
            return json({ user: { id: u.id, email: u.email, name: u.name, phone: row?.phone || null } });
          }
          const b = await body(request), name = cleanName(b?.name);
          if (!name) return json({ error: "\u0627\u0644\u0627\u0633\u0645 \u0645\u0637\u0644\u0648\u0628" }, 400);
          const phone = cleanPhone(b?.phone);
          if (phone && !validPhone(phone)) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u063A\u064A\u0631 \u0635\u0627\u0644\u062D" }, 400);
          if (phone) {
            const exists = await env.DB.prepare("SELECT user_id FROM user_phones WHERE phone=? AND user_id<>?").bind(phone, u.id).first();
            if (exists) return json({ error: "\u0631\u0642\u0645 \u0648\u0627\u062A\u0633\u0627\u0628 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" }, 409);
          }
          await env.DB.prepare("UPDATE users SET name=?,updated_at=? WHERE id=?").bind(name, Date.now(), u.id).run();
          if (phone) {
            await env.DB.prepare("INSERT INTO user_phones(user_id,phone,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET phone=excluded.phone,updated_at=excluded.updated_at").bind(u.id, phone, Date.now()).run();
          } else {
            await env.DB.prepare("DELETE FROM user_phones WHERE user_id=?").bind(u.id).run();
          }
          return json({ ok: true, user: { id: u.id, email: u.email, name, phone: phone || null } });
        }
        if (url.pathname === "/api/auth/logout" && request.method === "POST") {
          const token = cookieValue(request);
          if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha256(token)).run();
          return json({ ok: true }, 200, { "set-cookie": clearCookie() });
        }
        if (url.pathname === "/api/data" && (request.method === "GET" || request.method === "PUT")) {
          const u = await userFrom(request, env);
          if (!u) return json({ error: "\u064A\u062C\u0628 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062F\u062E\u0648\u0644" }, 401);
          if (request.method === "GET") {
            const row = await env.DB.prepare("SELECT data_json,updated_at FROM user_data WHERE user_id=?").bind(u.id).first();
            let parsed = null;
            if (row?.data_json) {
              try {
                parsed = JSON.parse(row.data_json);
              } catch {
                parsed = null;
              }
            }
            return json({ data: parsed, updatedAt: row?.updated_at || 0 });
          }
          const b = await body(request);
          if (!b || typeof b.data !== "object") return json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0635\u0627\u0644\u062D\u0629" }, 400);
          const serialized = JSON.stringify(b.data);
          if (serialized.length > 9e5) return json({ error: "\u0627\u0644\u0646\u0633\u062E\u0629 \u0643\u0628\u064A\u0631\u0629 \u062C\u062F\u064B\u0627" }, 413);
          const now = Date.now();
          await env.DB.prepare("INSERT INTO user_data(user_id,data_json,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data_json=excluded.data_json,updated_at=excluded.updated_at").bind(u.id, serialized, now).run();
          return json({ ok: true, updatedAt: now });
        }
        return json({ error: "Not found" }, 404);
      } catch (e) {
        console.error("API error", url.pathname, e);
        const message2 = e instanceof Error ? e.message : String(e);
        try {
          await ensureClientErrors(env);
          await env.DB.prepare("INSERT INTO client_errors(id,source_key,source,page,message,stack,user_agent,user_id,created_at,resolved_at) VALUES(?,?,?,?,?,?,?,?,?,NULL)").bind(randomHex(12), "server", "server", url.pathname.slice(0, 180), message2.slice(0, 400), e instanceof Error ? String(e.stack || "").slice(0, 1800) : "", String(request.headers.get("User-Agent") || "").slice(0, 300), null, Date.now()).run();
        } catch (logError) {
          console.error("Could not persist API error", logError);
        }
        if (url.pathname !== "/api/telegram/webhook" && url.pathname !== "/api/health") {
          ctx.waitUntil(sendAdminAlert(env, "\u274C \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u062E\u0627\u062F\u0645", "\u{1F4CD} " + url.pathname + "\n\u26A0\uFE0F " + message2.slice(0, 300), "server_error", 5 * 60 * 1e3));
        }
        return json({ error: "\u062D\u062F\u062B \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u062E\u0627\u062F\u0645", ...(url.pathname.startsWith("/api/admin/") ? { detail: message2.slice(0, 240) } : {}) }, 500);
      }
    }
    if (request.method === "GET" || request.method === "HEAD") {
      if (url.pathname === "/join.js") {
        const jsHeaders = withSecurityHeaders(new Headers({
          "content-type": "text/javascript; charset=utf-8",
          "cache-control": "no-store, no-cache, must-revalidate",
          "content-security-policy": CSP_POLICY
        }));
        return new Response(request.method === "HEAD" ? null : ROOM_JOIN_JS, { status: 200, headers: jsHeaders });
      }
      if (ROOM_INVITE_PATH.test(url.pathname)) {
        const shellRequest = new Request(new URL("/index.html", url.origin).toString(), { method: "GET", headers: { "accept": "text/html" } });
        const shellResponse = await env.ASSETS.fetch(shellRequest);
        const inviteHeaders = withSecurityHeaders(new Headers(shellResponse.headers));
        inviteHeaders.set("cache-control", "no-store, no-cache, must-revalidate, max-age=0");
        inviteHeaders.set("pragma", "no-cache");
        inviteHeaders.set("content-security-policy", CSP_POLICY);
        inviteHeaders.delete("content-length");
        if (request.method === "HEAD" || !shellResponse.ok) {
          return new Response(null, { status: shellResponse.status, headers: inviteHeaders });
        }
        const shellHtml = await shellResponse.text();
        const tag2 = '<script src="/join.js?v=2"><\/script>';
        const inviteHtml = shellHtml.includes("</head>") ? shellHtml.replace("</head>", tag2 + "</head>") : shellHtml + tag2;
        return new Response(inviteHtml, { status: 200, headers: inviteHeaders });
      }
    }
    if (url.pathname === "/admin" || url.pathname === "/admin/" || url.pathname === "/control" || url.pathname === "/control/") {
      const assetUrl = new URL("/admin.html", url.origin);
      const assetRequest = new Request(assetUrl.toString(), { method: "GET", headers: { "accept": "text/html" } });
      const assetResponse = await env.ASSETS.fetch(assetRequest);
      const headers = withSecurityHeaders(new Headers(assetResponse.headers));
      headers.set("cache-control", "no-store, no-cache, must-revalidate, max-age=0");
      headers.set("pragma", "no-cache");
      headers.set("content-security-policy", CSP_POLICY);
      return new Response(assetResponse.body, { status: assetResponse.status, statusText: assetResponse.statusText, headers });
    }
    if (url.pathname === "/privacy" || url.pathname === "/privacy/") {
      const shellRequest = new Request(new URL("/index.html", url.origin).toString(), { method: "GET", headers: { "accept": "text/html" } });
      const assetResponse = await env.ASSETS.fetch(shellRequest);
      const headers = withSecurityHeaders(new Headers(assetResponse.headers));
      headers.set("cache-control", "no-store, no-cache, must-revalidate, max-age=0");
      headers.set("pragma", "no-cache");
      headers.set("content-security-policy", CSP_POLICY);
      return new Response(assetResponse.body, { status: assetResponse.status, statusText: assetResponse.statusText, headers });
    }
    if (url.pathname === "/" || url.pathname === "/index.html" || APP_PAGE_PATHS.has(url.pathname.replace(/\/+$/, ""))) {
      const assetResponse = await env.ASSETS.fetch(request);
      const headers = withSecurityHeaders(new Headers(assetResponse.headers));
      headers.set("cache-control", "no-store, no-cache, must-revalidate, max-age=0");
      headers.set("pragma", "no-cache");
      headers.set("content-security-policy", CSP_POLICY);
      return new Response(assetResponse.body, { status: assetResponse.status, statusText: assetResponse.statusText, headers });
    }
    if (url.pathname.includes(".")) {
      const r = await env.ASSETS.fetch(request);
      const h = withSecurityHeaders(new Headers(r.headers));
      return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
    }
    return new Response("\u0627\u0644\u0635\u0641\u062D\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629", { status: 404, headers: { ...SECURITY_HEADERS, "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }
};
export {
  StudyRoomHub,
  index_default as default
};
//# sourceMappingURL=patch.js.map
