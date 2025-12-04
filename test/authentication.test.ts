import { describe, expect, it } from "vitest";
import zapier from "zapier-platform-core";

import App from "../src/index.js";
const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe("authentication", () => {
  it("can test authentication with API token", async () => {
    const bundle = {
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    expect(App.authentication).toBeDefined();
    expect(App.authentication?.test).toBeDefined();

    const response = await appTester(App.authentication!.test as any, bundle);
    expect(response).toBeDefined();
    expect(typeof response).toBe("object");
  });
});
