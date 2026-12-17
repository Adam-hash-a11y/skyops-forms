import { describe, expect, it } from "vitest";
import i18n from "../../src/i18n/i18n";
import {
  isValidUserEmail,
  isValidUserPassword,
} from "../../src/validators/user.validator";

describe("user validator", () => {
  describe("isValidUserEmail", () => {
    it("should return an empty string when the email is valid", () => {
      //ARRANGE
      const email = "name@example.com";

      //ACT
      const result = isValidUserEmail(email);

      //ASSERT
      expect(result).toBe("");
    });

    it("should return the email error when the email has no @", () => {
      //ARRANGE
      const email = "nameexample.com";

      //ACT
      const result = isValidUserEmail(email);

      //ASSERT
      expect(result).toBe(i18n.t("validation.user.email"));
    });

    it("should return the email error when the email has no domain", () => {
      //ARRANGE
      const email = "name@";

      //ACT
      const result = isValidUserEmail(email);

      //ASSERT
      expect(result).toBe(i18n.t("validation.user.email"));
    });

    it("should return the email error when the email is empty", () => {
      //ARRANGE
      const email = "";

      //ACT
      const result = isValidUserEmail(email);

      //ASSERT
      expect(result).toBe(i18n.t("validation.user.email"));
    });
  });

  describe("isValidUserPassword", () => {
    it("should return an empty string when the password has 8 characters", () => {
      //ARRANGE
      const password = "12345678";

      //ACT
      const result = isValidUserPassword(password);

      //ASSERT
      expect(result).toBe("");
    });

    it("should return an empty string when the password has more than 8 characters", () => {
      //ARRANGE
      const password = "password123";

      //ACT
      const result = isValidUserPassword(password);

      //ASSERT
      expect(result).toBe("");
    });

    it("should return the password error when the password has 7 characters", () => {
      //ARRANGE
      const password = "1234567";

      //ACT
      const result = isValidUserPassword(password);

      //ASSERT
      expect(result).toBe(i18n.t("validation.user.password"));
    });

    it("should return the password error when the password is empty", () => {
      //ARRANGE
      const password = "";

      //ACT
      const result = isValidUserPassword(password);

      //ASSERT
      expect(result).toBe(i18n.t("validation.user.password"));
    });
  });
});
