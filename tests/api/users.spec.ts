import path from "node:path";
import { expect, request, test } from "@playwright/test";
import { loadEnvFromFile } from "../../utils/loadEnv";

loadEnvFromFile(path.resolve(__dirname, "../../.env"));

test.describe("Reqres user API flow", () => {
  test("create user, fetch details, update username", async () => {
    const reqresApiKey = process.env.REQRES_API_KEY;
    test.skip(!reqresApiKey, "Set REQRES_API_KEY in environment.");
    const reqresBaseUrl = process.env.REQRES_BASE_URL ?? "https://reqres.in";
    const usersPath = process.env.REQRES_USERS_PATH ?? "/api/users";

    const apiContext = await request.newContext({
      baseURL: reqresBaseUrl,
      extraHTTPHeaders: {
        "x-api-key": reqresApiKey!
      }
    });

    const createPayload = {
      name: "morpheus",
      job: "leader"
    };

    const createResponse = await apiContext.post(usersPath, { data: createPayload });
    expect(createResponse.status(), "Create user failed. Verify REQRES_API_KEY and endpoint path.").not.toBe(401);
    expect(createResponse.status()).toBe(201);

    const createBody = await createResponse.json();
    expect(createBody.name).toBe(createPayload.name);
    expect(createBody.job).toBe(createPayload.job);
    expect(createBody.id).toBeDefined();

    const userId = String(createBody.id);

    const getResponse = await apiContext.get(`${usersPath}/${userId}`);
    const getBody = await getResponse.json();
    // Reqres does not always persist POST-created users for GET;
    // validate response shape whichever behavior is returned.
    expect([200, 404]).toContain(getResponse.status());
    if (getResponse.status() === 200) {
      expect(getBody.data).toBeDefined();
    } else {
      expect(getBody).toEqual({});
    }

    const updatedName = "neo";
    const updateResponse = await apiContext.put(`${usersPath}/${userId}`, {
      data: { name: updatedName, job: createPayload.job }
    });
    expect(updateResponse.status(), "Update user failed. Verify REQRES_API_KEY and endpoint path.").not.toBe(401);
    expect(updateResponse.status()).toBe(200);

    const updateBody = await updateResponse.json();
    expect(updateBody.name).toBe(updatedName);
    expect(updateBody.job).toBe(createPayload.job);
    expect(updateBody.updatedAt).toBeDefined();

    await apiContext.dispose();
  });
});
