import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import { LoginScreen } from "./LoginScreen";

describe("LoginScreen", () => {
  it("shows a validation error when fields are empty", () => {
    renderWithProviders(<LoginScreen />);
    fireEvent.click(screen.getByRole("button", { name: /continue/i }));
    expect(screen.getByText(/enter a name and an email/i)).toBeInTheDocument();
  });

  it("rejects an email with no @", () => {
    renderWithProviders(<LoginScreen />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "not-an-email" } });
    fireEvent.click(screen.getByRole("button", { name: /continue/i }));
    expect(screen.getByText(/doesn't look like a valid email/i)).toBeInTheDocument();
  });

  it("signs the user in with valid details", () => {
    const { store } = renderWithProviders(<LoginScreen />);
    fireEvent.change(screen.getByLabelText(/name/i), { target: { value: "Jane Doe" } });
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: "jane@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /continue/i }));

    expect(store.getState().auth.user).toMatchObject({
      name: "Jane Doe",
      email: "jane@example.com",
    });
  });
});
