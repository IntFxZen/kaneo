import { describe, expect, it } from "vite-plus/test";
import { normalizeServerUrl } from "./normalize-server-url";

describe("normalizeServerUrl", () => {
  it("preserves an explicitly provided HTTP scheme", () => {
    expect(normalizeServerUrl("http://kaneo.example.com:8080/api/")).toBe(
      "http://kaneo.example.com:8080",
    );
  });

  it("defaults to HTTPS when no scheme is provided", () => {
    expect(normalizeServerUrl("kaneo.example.com")).toBe(
      "https://kaneo.example.com",
    );
  });
});
