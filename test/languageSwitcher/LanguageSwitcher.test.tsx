import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import i18n from "../../src/i18n/i18n";
import { LanguageSwitcher } from "../../src/components/languageSwitcher/LanguageSwitcher";

describe("LanguageSwitcher", () => {
  beforeEach(async () => {
    await i18n.changeLanguage("en");
  });

  afterEach(async () => {
    await i18n.changeLanguage("en");
  });

  describe("rendering", () => {
    it("should show the current language and a closed dropdown", () => {
      //ARRANGE

      //ACT
      render(<LanguageSwitcher />);

      //ASSERT
      expect(screen.getByTestId("language-switcher-button")).toHaveTextContent(
        "EN",
      );
      expect(
        screen.queryByTestId("language-switcher-dropdown"),
      ).not.toBeInTheDocument();
    });
  });

  describe("dropdown", () => {
    it("should open the dropdown with EN, FR and DE when the user clicks the button", async () => {
      //ARRANGE
      const user = userEvent.setup();
      render(<LanguageSwitcher />);

      //ACT
      await user.click(screen.getByTestId("language-switcher-button"));

      //ASSERT
      const options = screen.getAllByTestId("language-switcher-option");
      expect(options).toHaveLength(3);
      expect(options[0]).toHaveTextContent("EN");
      expect(options[1]).toHaveTextContent("FR");
      expect(options[2]).toHaveTextContent("DE");
    });

    it("should mark the current language as active", async () => {
      //ARRANGE
      const user = userEvent.setup();
      render(<LanguageSwitcher />);

      //ACT
      await user.click(screen.getByTestId("language-switcher-button"));

      //ASSERT
      const options = screen.getAllByTestId("language-switcher-option");
      expect(options[0]).toHaveClass("active");
      expect(options[1]).not.toHaveClass("active");
    });

    it("should switch to French, show FR on the button and close the dropdown when the user chooses FR", async () => {
      //ARRANGE
      const user = userEvent.setup();
      render(<LanguageSwitcher />);
      await user.click(screen.getByTestId("language-switcher-button"));

      //ACT
      await user.click(screen.getAllByTestId("language-switcher-option")[1]);

      //ASSERT
      expect(i18n.language).toBe("fr");
      expect(screen.getByTestId("language-switcher-button")).toHaveTextContent(
        "FR",
      );
      expect(
        screen.queryByTestId("language-switcher-dropdown"),
      ).not.toBeInTheDocument();
    });

    it("should switch to German when the user chooses DE", async () => {
      //ARRANGE
      const user = userEvent.setup();
      render(<LanguageSwitcher />);
      await user.click(screen.getByTestId("language-switcher-button"));

      //ACT
      await user.click(screen.getAllByTestId("language-switcher-option")[2]);

      //ASSERT
      expect(i18n.language).toBe("de");
      expect(screen.getByTestId("language-switcher-button")).toHaveTextContent(
        "DE",
      );
    });
  });
});
