import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AxiosError } from "axios";
import "@testing-library/jest-dom/vitest";

import { api } from "../../src/service/axios";
import { getToken, saveToken } from "../../src/service/tokenStorage";

describe("axios", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("request interceptor", () => {
    it("should send the saved token as a Bearer header", async () => {
      //ARRANGE
      saveToken("abc123");
      const adapter = vi.fn(async (config) => ({
        data: { ok: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      }));
      api.defaults.adapter = adapter;

      //ACT
      await api.get("/flights");

      //ASSERT
      expect(adapter.mock.calls[0][0].headers.get("Authorization")).toBe(
        "Bearer abc123",
      );
    });

    it("should send no Authorization header when there is no token", async () => {
      //ARRANGE
      const adapter = vi.fn(async (config) => ({
        data: { ok: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      }));
      api.defaults.adapter = adapter;

      //ACT
      await api.get("/flights");

      //ASSERT
      expect(adapter.mock.calls[0][0].headers.get("Authorization")).toBeFalsy();
    });
  });

  describe("response interceptor", () => {
    it("should pass a successful response through unchanged", async () => {
      //ARRANGE
      api.defaults.adapter = async (config) => ({
        data: { ok: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config,
      });

      //ACT
      const response = await api.get("/flights");

      //ASSERT
      expect(response.status).toBe(200);
      expect(response.data).toEqual({ ok: true });
    });

    it("should replace the error message with the message sent by the backend", async () => {
      //ARRANGE
      api.defaults.adapter = async (config) => {
        throw new AxiosError(
          "Request failed",
          "ERR_BAD_REQUEST",
          config,
          null,
          {
            data: { message: "Duplicate flight number" },
            status: 409,
            statusText: "Conflict",
            headers: {},
            config,
          },
        );
      };

      //ACT
      const promise = api.get("/flights");

      //ASSERT
      await expect(promise).rejects.toThrow("Duplicate flight number");
    });

    it("should keep the original error message when the backend sends no message", async () => {
      //ARRANGE
      api.defaults.adapter = async (config) => {
        throw new AxiosError(
          "Request failed",
          "ERR_BAD_RESPONSE",
          config,
          null,
          {
            data: {},
            status: 500,
            statusText: "Internal Server Error",
            headers: {},
            config,
          },
        );
      };

      //ACT
      const promise = api.get("/flights");

      //ASSERT
      await expect(promise).rejects.toThrow("Request failed");
    });

    it("should use 'Server not reachable' when there is no response at all", async () => {
      //ARRANGE
      api.defaults.adapter = async (config) => {
        throw new AxiosError("Network Error", "ERR_NETWORK", config);
      };

      //ACT
      const promise = api.get("/flights");

      //ASSERT
      await expect(promise).rejects.toThrow("Server not reachable");
    });

    it("should remove the token and go to /login when a protected request gets 401", async () => {
      //ARRANGE
      const assign = vi.fn();
      vi.stubGlobal("location", { ...window.location, assign });
      saveToken("expired");
      api.defaults.adapter = async (config) => {
        throw new AxiosError(
          "Request failed",
          "ERR_BAD_REQUEST",
          config,
          null,
          {
            data: { message: "Unauthorized" },
            status: 401,
            statusText: "Unauthorized",
            headers: {},
            config,
          },
        );
      };

      //ACT
      const promise = api.get("/flights");

      //ASSERT
      await expect(promise).rejects.toThrow("Unauthorized");
      expect(getToken()).toBeNull();
      expect(assign).toHaveBeenCalledWith("/login");
    });

    it("should not redirect when the login request itself fails", async () => {
      //ARRANGE
      const assign = vi.fn();
      vi.stubGlobal("location", { ...window.location, assign });
      api.defaults.adapter = async (config) => {
        throw new AxiosError(
          "Request failed",
          "ERR_BAD_REQUEST",
          config,
          null,
          {
            data: { message: "Invalid credentials" },
            status: 401,
            statusText: "Unauthorized",
            headers: {},
            config,
          },
        );
      };

      //ACT
      const promise = api.post("/login", { email: "a", password: "b" });

      //ASSERT
      await expect(promise).rejects.toThrow("Invalid credentials");
      expect(assign).not.toHaveBeenCalled();
    });
  });
});
