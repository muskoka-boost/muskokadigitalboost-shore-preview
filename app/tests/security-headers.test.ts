import { expect, test } from "bun:test";
import { applySecurityHeaders } from "../src/lib/security-headers.server";

test("allows the host approval iframe and preserves the response", async () => {
  const response = applySecurityHeaders(new Response("ok", { status: 201 }));
  expect(response.status).toBe(201);
  expect(await response.text()).toBe("ok");
  const policy = response.headers.get("content-security-policy") ?? "";
  const frameSources = policy.split(";").map((directive) => directive.trim())
    .find((directive) => directive.startsWith("frame-src "))?.split(/\s+/);
  expect(frameSources).toContain("https://auth.higgsfield.app");
  expect(frameSources).toContain("https://auth.higgsfield-dev.app");
  expect(frameSources).toContain("https://www.openstreetmap.org");
  expect(policy).not.toContain("frame-ancestors");
});
