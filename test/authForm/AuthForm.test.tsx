import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import i18n from "../../src/i18n/i18n";
import { AuthForm } from "../../src/components/authForm/AuthForm";

const renderAuthForm = (handleSubmit = vi.fn()) => {
  render(
    <AuthForm
      title="Welcome back"
      subtitle="Log in to continue"
      submitLabel="Log in"
      handleSubmit={handleSubmit}
      footer={<span data-testid="test-footer">No account?</span>}
    />,
  );
  return handleSubmit;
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

describe("AuthForm", () => {
  describe("rendering", () => {
    it("should show the title, the subtitle, the footer and the submit label", () => {
      //ARRANGE

      //ACT
      renderAuthForm();

      //ASSERT
      expect(screen.getByTestId("auth-form-title")).toHaveTextContent(
        "Welcome back",
      );
      expect(screen.getByTestId("auth-form-subtitle")).toHaveTextContent(
        "Log in to continue",
      );
      expect(screen.getByTestId("test-footer")).toBeInTheDocument();
      expect(screen.getByTestId("button")).toHaveTextContent("Log in");
    });

    it("should show an email input, a password input and the password hint", () => {
      //ARRANGE

      //ACT
      renderAuthForm();

      //ASSERT
      const inputs = screen.getAllByTestId("form-input-input");
      expect(inputs).toHaveLength(2);
      expect(inputs[0]).toHaveAttribute("name", "email");
      expect(inputs[1]).toHaveAttribute("name", "password");
      expect(inputs[1]).toHaveAttribute("type", "password");
      expect(screen.getByTestId("form-input-hint")).toHaveTextContent(
        i18n.t("auth.passwordHint"),
      );
    });

    it("should show the language switcher", () => {
      //ARRANGE

      //ACT
      renderAuthForm();

      //ASSERT
      expect(
        screen.getByTestId("language-switcher-button"),
      ).toBeInTheDocument();
    });

    it("should start with a disabled submit button", () => {
      //ARRANGE

      //ACT
      renderAuthForm();

      //ASSERT
      expect(screen.getByTestId("button")).toBeDisabled();
    });
  });

  describe("validation", () => {
    it("should enable the submit button when the email and the password are valid", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderAuthForm();

      //ACT
      await fillForm(user, "name@example.com", "password123");

      //ASSERT
      expect(screen.getByTestId("button")).toBeEnabled();
    });

    it("should keep the submit button disabled when the email is not valid", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderAuthForm();

      //ACT
      await fillForm(user, "nameexample.com", "password123");

      //ASSERT
      expect(screen.getByTestId("button")).toBeDisabled();
    });

    it("should show the email error only after the user leaves the email field", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderAuthForm();
      await user.type(screen.getAllByTestId("form-input-input")[0], "abc");
      expect(
        screen.queryByText(i18n.t("validation.user.email")),
      ).not.toBeInTheDocument();

      //ACT
      await user.tab();

      //ASSERT
      expect(
        screen.getByText(i18n.t("validation.user.email")),
      ).toBeInTheDocument();
    });

    it("should show the password error after blur when the password is too short", async () => {
      //ARRANGE
      const user = userEvent.setup();
      renderAuthForm();
      await user.type(screen.getAllByTestId("form-input-input")[1], "123");

      //ACT
      await user.tab();

      //ASSERT
      expect(
        screen.getByText(i18n.t("validation.user.password")),
      ).toBeInTheDocument();
    });
  });

  describe("submit", () => {
    it("should call handleSubmit once with the email and the password when the user clicks the button", async () => {
      //ARRANGE
      const user = userEvent.setup();
      const handleSubmit = renderAuthForm();
      await fillForm(user, "name@example.com", "password123");

      //ACT
      await user.click(screen.getByTestId("button"));

      //ASSERT
      expect(handleSubmit).toHaveBeenCalledTimes(1);
      expect(handleSubmit).toHaveBeenCalledWith(
        "name@example.com",
        "password123",
      );
    });
  });
});
