import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
import { toast } from "react-toastify";
import i18n from "../../src/i18n/i18n";
import { RegisterPage } from "../../src/components/registerPage/RegisterPage";
import { registerUser } from "../../src/service/authService";

vi.mock("../../src/service/authService");
vi.mock("react-toastify", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const renderRegisterPage = () => {
  render(
    <MemoryRouter initialEntries={["/register"]}>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/login"
          element={<div data-testid="login-page">Login</div>}
        />
      </Routes>
    </MemoryRouter>,
  );
};

const fillForm = async (
  user: ReturnType<typeof userEvent.setup>,
  email: string,
  password: string,
) => {
  const inputs = screen.getAllByTestId("form-input-input");
  await user.type(inputs[0], email);
  await user.type(inputs[1], password);
};

describe("RegisterPage", () => {
  describe("rendering", () => {
    it("should show the register title, the subtitle and a disabled register button", () => {
      //ARRANGE

      //ACT
      renderRegisterPage();

      //ASSERT
      expect(screen.getByTestId("auth-form-title")).toHaveTextContent(
        i18n.t("auth.registerTitle"),
      );
      expect(screen.getByTestId("auth-form-subtitle")).toHaveTextContent(
        i18n.t("auth.registerSubtitle"),
      );
      expect(screen.getByTestId("button")).toHaveTextContent(
        i18n.t("auth.registerButton"),
      );
      expect(screen.getByTestId("button")).toBeDisabled();
    });

    it("should show a login link that points to the login page", () => {
      //ARRANGE

      //ACT
      renderRegisterPage();

      //ASSERT
      expect(screen.getByTestId("register-login-link")).toHaveAttribute(
        "href",
        "/login",
      );
    });
  });

  describe("validation", () => {
    it("should enable the register button when the email and the password are valid", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderRegisterPage();

      //ACT
      await fillForm(user, "name@example.com", "password123");

      //ASSERT
      expect(screen.getByTestId("button")).toBeEnabled();
    });

    it("should keep the register button disabled when the email is not valid", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderRegisterPage();

      //ACT
      await fillForm(user, "nameexample.com", "password123");

      //ASSERT
      expect(screen.getByTestId("button")).toBeDisabled();
    });
  });

  describe("register", () => {
    it("should call registerUser, show a success toast and open the login page when the register works", async () => {
      //ARRANGE
      const user = userEvent.setup();
      vi.mocked(registerUser).mockResolvedValue(undefined);
      renderRegisterPage();
      await fillForm(user, "name@example.com", "password123");

      //ACT
      await user.click(screen.getByTestId("button"));

      //ASSERT
      expect(await screen.findByTestId("login-page")).toBeInTheDocument();
      expect(registerUser).toHaveBeenCalledTimes(1);
      expect(registerUser).toHaveBeenCalledWith(
        "name@example.com",
        "password123",
      );
      expect(toast.success).toHaveBeenCalledWith(i18n.t("toast.registered"));
    });

    it("should show the backend message and stay on the register page when the register fails", async () => {
      //ARRANGE
      const user = userEvent.setup();
      vi.mocked(registerUser).mockRejectedValue(
        new Error("User already exists"),
      );
      renderRegisterPage();
      await fillForm(user, "name@example.com", "password123");

      //ACT
      await user.click(screen.getByTestId("button"));

      //ASSERT
      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith("User already exists");
      });
      expect(screen.getByTestId("auth-form")).toBeInTheDocument();
      expect(screen.queryByTestId("login-page")).not.toBeInTheDocument();
      expect(toast.success).not.toHaveBeenCalled();
    });
  });

  describe("navigation", () => {
    it("should open the login page when the user clicks the login link", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderRegisterPage();

      //ACT
      await user.click(screen.getByTestId("register-login-link"));

      //ASSERT
      expect(await screen.findByTestId("login-page")).toBeInTheDocument();
    });
  });
});
