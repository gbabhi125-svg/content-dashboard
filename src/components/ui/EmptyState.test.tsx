import { render, screen } from "@testing-library/react";
import { EmptyState } from "./EmptyState";

describe("EmptyState", () => {
  it("renders the empty variant by default", () => {
    render(<EmptyState title="Nothing here" description="Try again later" />);
    expect(screen.getByTestId("empty-state")).toBeInTheDocument();
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
    expect(screen.getByText("Try again later")).toBeInTheDocument();
  });

  it("renders the error variant with the error testid", () => {
    render(<EmptyState title="Failed to load" variant="error" />);
    expect(screen.getByTestId("error-state")).toBeInTheDocument();
  });
});
