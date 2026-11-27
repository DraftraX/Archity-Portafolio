import assert from "node:assert/strict";
import test from "node:test";
import { onRequest } from "../functions/api/chat.js";

const url = "https://archity.pe/api/chat";
const headers = { Origin: "https://archity.pe", "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.10" };
const body = { messages: [{ role: "user", text: "¿Qué incluye AltoPlanta?" }] };
const makeRequest = (value = body, extra = {}) => new Request(url, {
  method: "POST",
  headers: { ...headers, ...extra },
  body: JSON.stringify(value),
});

test("rechaza métodos y orígenes ajenos", async () => {
  assert.equal((await onRequest({ request: new Request(url, { method: "DELETE" }), env: {} })).status, 405);
  const response = await onRequest({ request: makeRequest(body, { Origin: "https://otra.example" }), env: {} });
  assert.equal(response.status, 403);
});

test("valida el tamaño, contenido e historial", async () => {
  assert.equal((await onRequest({ request: makeRequest({ messages: [] }), env: {} })).status, 400);
  assert.equal((await onRequest({ request: makeRequest({ messages: [{ role: "system", text: "hola" }] }), env: {} })).status, 400);
  assert.equal((await onRequest({ request: makeRequest({ messages: [{ role: "user", text: "x".repeat(13_000) }] }), env: {} })).status, 413);
});

test("responde con alternativa si falta la clave", async () => {
  const health = await onRequest({ request: new Request(url), env: {} });
  assert.equal((await health.json()).available, false);
  const response = await onRequest({ request: makeRequest(), env: {} });
  assert.equal(response.status, 503);
  assert.equal((await response.json()).code, "not_configured");
});

test("envía el contexto de Archity a Gemini y devuelve únicamente la respuesta", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (endpoint, options) => {
    assert.match(endpoint, /gemini-3\.1-flash-lite:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], "test-key");
    const sent = JSON.parse(options.body);
    assert.match(sent.systemInstruction.parts[0].text, /Vinkula CRM/);
    assert.equal(sent.contents[0].parts[0].text, body.messages[0].text);
    return Response.json({ candidates: [{ content: { parts: [{ text: "AltoPlanta conecta mapas, ventas y cuotas." }] } }] });
  };
  try {
    const response = await onRequest({ request: makeRequest(), env: { GEMINI_API_KEY: "test-key" } });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).message, "AltoPlanta conecta mapas, ventas y cuotas.");
    assert.equal(response.headers.get("Cache-Control"), "no-store");
  } finally {
    globalThis.fetch = original;
  }
});

test("no expone errores ni claves del proveedor", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => new Response("detalle privado del proveedor", { status: 500 });
  try {
    const response = await onRequest({ request: makeRequest(body, { "CF-Connecting-IP": "192.0.2.11" }), env: { GEMINI_API_KEY: "test-key" } });
    const text = await response.text();
    assert.equal(response.status, 502);
    assert.doesNotMatch(text, /detalle privado|test-key/);
  } finally {
    globalThis.fetch = original;
  }
});

test("limita las solicitudes repetidas de una misma IP", async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async () => Response.json({ candidates: [{ content: { parts: [{ text: "Hola" }] } }] });
  try {
    for (let i = 0; i < 10; i += 1) {
      const response = await onRequest({ request: makeRequest(body, { "CF-Connecting-IP": "192.0.2.12" }), env: { GEMINI_API_KEY: "test-key" } });
      assert.equal(response.status, 200);
    }
    const limited = await onRequest({ request: makeRequest(body, { "CF-Connecting-IP": "192.0.2.12" }), env: { GEMINI_API_KEY: "test-key" } });
    assert.equal(limited.status, 429);
  } finally {
    globalThis.fetch = original;
  }
});
