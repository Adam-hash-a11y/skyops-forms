import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
import { toast } from "react-toastify";
import i18n from "../../src/i18n/i18n";
import { LoginPage } from "../../src/components/loginPage/LoginPage";
import { loginUser } from "../../src/service/authService";
import { getToken } from "../../src/service/tokenStorage";

vi.mock("../../src/service/authService");
vi.mock("react-toastify", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

const renderLoginPage = () => {
  render(
    <MemoryRouter initialEntries={["/login"]}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/flights"
          element={<div data-testid="flights-page">Flights</div>}
        />
        <Route
          path="/register"
          element={<div data-testid="register-page">Register</div>}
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

describe("LoginPage", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("rendering", () => {
    it("should show the login title, the subtitle and a disabled login button", () => {
      //ARRANGE

      //ACT
      renderLoginPage();

      //ASSERT
      expect(screen.getByTestId("auth-form-title")).toHaveTextContent(
        i18n.t("auth.loginTitle"),
      );
      expect(screen.getByTestId("auth-form-subtitle")).toHaveTextContent(
        i18n.t("auth.loginSubtitle"),
      );
      expect(screen.getByTestId("button")).toHaveTextContent(
        i18n.t("auth.loginButton"),
      );
      expect(screen.getByTestId("button")).toBeDisabled();
    });

    it("should show a register link that points to the register page", () => {
      //ARRANGE

      //ACT
      renderLoginPage();

      //ASSERT
      expect(screen.getByTestId("login-register-link")).toHaveAttribute(
        "href",
        "/register",
      );
    });
  });

  describe("validation", () => {
    it("should enable the login button when the email and the password are valid", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderLoginPage();

      //ACT
      await fillForm(user, "name@example.com", "password123");

      //ASSERT
      expect(screen.getByTestId("button")).toBeEnabled();
    });

    it("should keep the login button disabled when the password is too short", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderLoginPage();

      //ACT
      await fillForm(user, "name@example.com", "1234567");

      //ASSERT
      expect(screen.getByTestId("button")).toBeDisabled();
    });
  });

  describe("login", () => {
    it("should call loginUser, save the token and open the flights page when the login works", async () => {
      //ARRANGE
      const user = userEvent.setup();
      vi.mocked(loginUser).mockResolvedValue("abc123");
      renderLoginPage();
      await fillForm(user, "name@example.com", "password123");

      //ACT
      await user.click(screen.getByTestId("button"));

      //ASSERT
      expect(await screen.findByTestId("flights-page")).toBeInTheDocument();
      expect(loginUser).toHaveBeenCalledTimes(1);
      expect(loginUser).toHaveBeenCalledWith("name@example.com", "password123");
      expect(getToken()).toBe("abc123");
    });

    it("should show the backend message and stay on the login page when the login fails", async () => {
      //ARRANGE
      const user = userEvent.setup();
      vi.mocked(loginUser).mockRejectedValue(new Error("Invalid credentials"));
      renderLoginPage();
      await fillForm(user, "name@example.com", "password123");

      //ACT
      await user.click(screen.getByTestId("button"));

      //ASSERT
      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith("Invalid credentials");
      });
      expect(screen.getByTestId("auth-form")).toBeInTheDocument();
      expect(screen.queryByTestId("flights-page")).not.toBeInTheDocument();
      expect(getToken()).toBeNull();
    });
  });

  describe("navigation", () => {
    it("should open the register page when the user clicks the register link", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderLoginPage();

      //ACT
      await user.click(screen.getByTestId("login-register-link"));

      //ASSERT
      expect(await screen.findByTestId("register-page")).toBeInTheDocument();
    });
  });
});
