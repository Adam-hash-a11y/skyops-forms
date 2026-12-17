import { beforeEach, describe, expect, it } from "vitest";
import {
  getToken,
  removeToken,
  saveToken,
} from "../../src/service/tokenStorage";

describe("tokenStorage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("saveToken", () => {
    it("should save the token in the local storage under the key token", () => {
      //ARRANGE
      const token = "abc123";

      //ACT
      saveToken(token);

      //ASSERT
      expect(localStorage.getItem("token")).toBe("abc123");
    });
  });

  describe("getToken", () => {
    it("should return the saved token", () => {
      //ARRANGE
      saveToken("abc123");

      //ACT
      const token = getToken();

      //ASSERT
      expect(token).toBe("abc123");
    });

    it("should return null when no token is saved", () => {
      //ARRANGE

      //ACT
      const token = getToken();

      //ASSERT
      expect(token).toBeNull();
    });
  });

  describe("removeToken", () => {
    it("should remove the saved token", () => {
      //ARRANGE
      saveToken("abc123");

      //ACT
      removeToken();

      //ASSERT
      expect(getToken()).toBeNull();
    });
  });
});
