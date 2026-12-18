import reducer, { signIn, signOut, updateProfile } from "./authSlice";

describe("authSlice", () => {
  it("has no signed-in user initially", () => {
    const state = reducer(undefined, { type: "@@INIT" });
    expect(state.user).toBeNull();
  });

  it("signs a user in with name and email", () => {
    const state = reducer({ user: null }, signIn({ name: "Jane Doe", email: "jane@example.com" }));
    expect(state.user).toMatchObject({ name: "Jane Doe", email: "jane@example.com" });
    expect(state.user?.avatarColor).toMatch(/^#/);
  });

  it("signs the user out", () => {
    const signedIn = reducer(
      { user: null },
      signIn({ name: "Jane Doe", email: "jane@example.com" })
    );
    const signedOut = reducer(signedIn, signOut());
    expect(signedOut.user).toBeNull();
  });

  it("updates the display name without affecting email", () => {
    const signedIn = reducer(
      { user: null },
      signIn({ name: "Jane Doe", email: "jane@example.com" })
    );
    const updated = reducer(signedIn, updateProfile({ name: "J. Doe" }));
    expect(updated.user?.name).toBe("J. Doe");
    expect(updated.user?.email).toBe("jane@example.com");
  });

  it("is a no-op when updating profile while signed out", () => {
    const state = reducer({ user: null }, updateProfile({ name: "Nobody" }));
    expect(state.user).toBeNull();
  });
});
