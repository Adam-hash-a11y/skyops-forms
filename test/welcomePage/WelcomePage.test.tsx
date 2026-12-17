import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
import i18n from "../../src/i18n/i18n";
import { WelcomePage } from "../../src/components/welcomePage/WelcomePage";

const renderWelcomePage = () => {
  render(
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route
          path="/login"
          element={<div data-testid="login-page">Login</div>}
        />
        <Route
          path="/register"
          element={<div data-testid="register-page">Register</div>}
        />
      </Routes>
    </MemoryRouter>,
  );
};

describe("WelcomePage", () => {
  describe("rendering", () => {
    it("should show the welcome title and the welcome text", () => {
      //ARRANGE

      //ACT
      renderWelcomePage();

      //ASSERT
      expect(screen.getByTestId("welcome-title")).toHaveTextContent(
        i18n.t("auth.welcomeTitle"),
      );
      expect(screen.getByTestId("welcome-text")).toHaveTextContent(
        i18n.t("auth.welcomeText"),
      );
    });

    it("should show a login button and a register button", () => {
      //ARRANGE

      //ACT
      renderWelcomePage();

      //ASSERT
      const buttons = screen.getAllByTestId("button");
      expect(buttons).toHaveLength(2);
      expect(buttons[0]).toHaveTextContent(i18n.t("auth.loginButton"));
      expect(buttons[1]).toHaveTextContent(i18n.t("auth.registerButton"));
    });

    it("should show the language switcher", () => {
      //ARRANGE

      //ACT
      renderWelcomePage();

      //ASSERT
      expect(
        screen.getByTestId("language-switcher-button"),
      ).toBeInTheDocument();
    });
  });

  describe("navigation", () => {
    it("should open the login page when the user clicks the login button", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderWelcomePage();

      //ACT
      await user.click(screen.getAllByTestId("button")[0]);

      //ASSERT
      expect(await screen.findByTestId("login-page")).toBeInTheDocument();
    });

    it("should open the register page when the user clicks the register button", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderWelcomePage();

      //ACT
      await user.click(screen.getAllByTestId("button")[1]);

      //ASSERT
      expect(await screen.findByTestId("register-page")).toBeInTheDocument();
    });
  });
});
