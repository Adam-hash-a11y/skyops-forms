import { describe, expect, it, vi } from "vitest";
import { api } from "../../src/service/axios";
import { loginUser, registerUser } from "../../src/service/authService";

vi.mock("../../src/service/axios", () => ({
  api: { post: vi.fn() },
}));

describe("authService", () => {
  describe("registerUser", () => {
    it("should call POST /register with the email and the password", async () => {
      //ARRANGE
      vi.mocked(api.post).mockResolvedValue({ data: {} });

      //ACT
      await registerUser("name@example.com", "password123");

      //ASSERT
      expect(api.post).toHaveBeenCalledTimes(1);
      expect(api.post).toHaveBeenCalledWith("/register", {
        email: "name@example.com",
        password: "password123",
      });
    });

    it("should pass the error through when the register request fails", async () => {
      //ARRANGE
      vi.mocked(api.post).mockRejectedValue(new Error("User already exists"));

      //ACT
      const promise = registerUser("name@example.com", "password123");

      //ASSERT
      await expect(promise).rejects.toThrow("User already exists");
    });
  });

  describe("loginUser", () => {
    it("should call POST /login with the email and the password and return the token", async () => {
      //ARRANGE
      vi.mocked(api.post).mockResolvedValue({ data: { token: "abc123" } });

      //ACT
      const token = await loginUser("name@example.com", "password123");

      //ASSERT
      expect(api.post).toHaveBeenCalledTimes(1);
      expect(api.post).toHaveBeenCalledWith("/login", {
        email: "name@example.com",
        password: "password123",
      });
      expect(token).toBe("abc123");
    });

    it("should pass the error through when the login request fails", async () => {
      //ARRANGE
      vi.mocked(api.post).mockRejectedValue(new Error("Invalid credentials"));

      //ACT
      const promise = loginUser("name@example.com", "wrong");

      //ASSERT
      await expect(promise).rejects.toThrow("Invalid credentials");
    });
  });
});
