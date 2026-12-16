import assert from "node:assert/strict";
import test from "node:test";
import { catalogTemplate, listCatalog, validateTemplatePayload } from "../src/registry.ts";

test("catalog entries are copied and contain a Changes payload", () => {
  const [template] = listCatalog();
  assert.equal(template?.id, "nginx-web");
  template!.name = "changed";
  assert.equal(catalogTemplate("nginx-web").name, "Nginx web service");
  assert.deepEqual(validateTemplatePayload(catalogTemplate("nginx-web").payload), {
    resources: [],
    services: [{ name: "web", kind: "web", image: "nginx:1.27-alpine", port: 80 }],
    actions: [],
  });
});

test("the image source is defined once in catalog metadata", () => {
  const template = catalogTemplate("nginx-web");
  const service = template.payload.services as Array<Record<string, unknown>>;
  assert.equal(service[0]?.image, template.source.image);
});

test("template payloads never accept literal variables", () => {
  assert.throws(() => validateTemplatePayload({ services: [{ variables: { TOKEN: "secret" } }] }), /variables or secrets/);
  assert.deepEqual(validateTemplatePayload({ services: [] }), { services: [] });
});
