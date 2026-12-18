import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import { SearchBar } from "./SearchBar";

describe("SearchBar", () => {
  it("dispatches the typed query to the store", () => {
    const { store } = renderWithProviders(<SearchBar />);

    const input = screen.getByRole("searchbox", { name: /search content/i });
    fireEvent.change(input, { target: { value: "space" } });

    expect(store.getState().ui.searchQuery).toBe("space");
    expect(screen.getByDisplayValue("space")).toBeInTheDocument();
  });

  it("clears the query when the clear button is pressed", () => {
    const { store } = renderWithProviders(<SearchBar />, {
      preloadedState: { ui: { searchQuery: "existing", activeSection: "feed", sidebarOpen: true } },
    });

    fireEvent.click(screen.getByRole("button", { name: /clear search/i }));

    expect(store.getState().ui.searchQuery).toBe("");
  });
});
