import { describe, expect, it } from "vitest";
import zapier, { type PollingTriggerPerform } from "zapier-platform-core";

import App from "../../src/index.js";

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe("triggers.media", () => {
  it("T001: should successfully list media with all expected properties", async () => {
    const bundle = {
      inputData: {},
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = (App.triggers["media"].operation as any).perform as PollingTriggerPerform;
    const results = await appTester(perform, bundle);

    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    // Verify the response has expected properties based on the sample data
    if (Array.isArray(results) && results.length > 0) {
      const firstResult = results[0];
      expect(firstResult).toHaveProperty("id");
      expect(firstResult).toHaveProperty("hashed_id");
      expect(firstResult).toHaveProperty("name");
      expect(firstResult).toHaveProperty("type");
      expect(firstResult).toHaveProperty("created");
      expect(firstResult).toHaveProperty("updated");
    }
  });

  it("should list media with no filters", async () => {
    const bundle = {
      inputData: {},
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = (App.triggers["media"].operation as any).perform as PollingTriggerPerform;
    const results = await appTester(perform, bundle);

    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
    // If results exist, verify they have expected properties based on the sample data
    if (Array.isArray(results) && results.length > 0) {
      const firstResult = results[0];
      expect(firstResult).toHaveProperty("id");
      expect(firstResult).toHaveProperty("hashed_id");
      expect(firstResult).toHaveProperty("name");
    }
  });

  it("should list media filtered by hashedId", async () => {
    const bundle = {
      inputData: {
        hashedId: "axnel0grmf",
      },
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = (App.triggers["media"].operation as any).perform as PollingTriggerPerform;
    const results = await appTester(perform, bundle);

    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });

  it("should list media with sortDirection", async () => {
    const bundle = {
      inputData: {
        sortDirection: 1,
      },
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = (App.triggers["media"].operation as any).perform as PollingTriggerPerform;
    const results = await appTester(perform, bundle);

    expect(results).toBeDefined();
    expect(Array.isArray(results)).toBe(true);
  });
});
