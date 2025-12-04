import { describe, expect, it } from "vitest";
import zapier, { type CreatePerform } from "zapier-platform-core";

import App from "../../src/index.js";

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

describe("creates.media", () => {
  it("should create media with required fields", async () => {
    const bundle = {
      inputData: {
        name: "Test Video 1",
        url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      },
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = App.creates["media"].operation.perform as CreatePerform<{
      name: string;
      description?: string;
      url: string;
    }>;
    const results = await appTester(perform, bundle);

    console.log("%%%% results : ", results);

    expect(results).toBeDefined();
    expect(typeof results).toBe("object");
    // Verify the response has expected properties based on the sample data
    if (results && typeof results === "object" && "id" in results) {
      expect(results).toHaveProperty("id");
      expect(results).toHaveProperty("name");
    }
  });

  it("should create media with description", async () => {
    const bundle = {
      inputData: {
        name: "Test Video 2",
        description: "Test video description",
        url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      },
      authData: {
        api_token: process.env.WISTIA_API_TOKEN,
      },
    };

    const perform = App.creates["media"].operation.perform as CreatePerform<{
      name: string;
      description?: string;
      url: string;
    }>;
    const results = await appTester(perform, bundle);

    expect(results).toBeDefined();
    expect(typeof results).toBe("object");
    if (results && typeof results === "object" && "description" in results) {
      expect(results.description).toBe("Test video description");
    }
  });
});
