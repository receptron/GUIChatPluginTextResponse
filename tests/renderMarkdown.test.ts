import { test } from "node:test";
import assert from "node:assert";
import { renderComponent } from "./renderComponent";

const markdown = [
  "**bold** `code` [site](https://example.com/)",
  "[link](javascript:run())",
  '<a id="section"></a>',
  '<img src="x" onerror="run()">',
  "<script>run()</script>",
  '<iframe src="https://example.com/"></iframe>',
  "<style>body { display: none }</style>",
  '<form action="/api"><button>send</button></form>',
].join("\n\n");

const assertSafe = (rendered: DocumentFragment) => {
  assert.strictEqual(rendered.querySelector("strong")?.textContent, "bold");
  assert.strictEqual(rendered.querySelector("code")?.textContent, "code");
  assert.ok(rendered.querySelector('a[href="https://example.com/"]'));
  assert.ok(rendered.querySelector("#section"));
  assert.strictEqual(rendered.querySelectorAll("[onerror], script, iframe, style, form, a[href^='javascript:']").length, 0);
};

test("View.vue shows formatted text and drops scripts", async () => {
  const rendered = await renderComponent("/src/vue/View.vue", { selectedResult: { data: { text: markdown } } });
  assertSafe(rendered);
});

test("Preview.vue shows formatted text and drops scripts", async () => {
  const rendered = await renderComponent("/src/vue/Preview.vue", { result: { data: { text: markdown } } });
  assertSafe(rendered);
});

test("a think block keeps its style and is cleaned too", async () => {
  const text = '<think>\nplan **b**<img src="y" onerror="run()">\n</think>\n\nanswer';
  const rendered = await renderComponent("/src/vue/View.vue", { selectedResult: { data: { text } } });
  const block = rendered.querySelector(".think-block");
  assert.strictEqual(block?.querySelector("strong")?.textContent, "b");
  assert.strictEqual(rendered.querySelectorAll("[onerror]").length, 0);
});
