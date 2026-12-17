import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import "@testing-library/jest-dom/vitest";
import { ProtectedRoute } from "../../src/components/protectedRoute/ProtectedRoute";
import { saveToken } from "../../src/service/tokenStorage";

const renderProtectedRoute = () => {
  render(
    <MemoryRouter initialEntries={["/secret"]}>
      <Routes>
        <Route element={<ProtectedRoute />}>
          <Route
            path="secret"
            element={<div data-testid="secret-page">Secret</div>}
          />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
};

describe("ProtectedRoute", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("with a token", () => {
    it("should show the protected page when a token is saved", () => {
      //ARRANGE
      saveToken("abc123");

      //ACT
      renderProtectedRoute();

      //ASSERT
      expect(screen.getByTestId("secret-page")).toHaveTextContent("Secret");
      expect(screen.queryByTestId("not-found-title")).not.toBeInTheDocument();
    });
  });

  describe("without a token", () => {
    it("should show the 404 page when no token is saved", () => {
      //ARRANGE

      //ACT
      renderProtectedRoute();

      //ASSERT
      expect(screen.getByTestId("not-found-title")).toHaveTextContent(
        "404 - Page Not Found",
      );
      expect(screen.queryByTestId("secret-page")).not.toBeInTheDocument();
    });
  });
});
