import { beforeEach, describe, expect, it } from "vitest";
import { useAccountStore } from "./useAccountStore";

describe("useAccountStore", () => {
  beforeEach(() => {
    useAccountStore.getState().clearSelectedAccount();
  });

  it("starts with no selected account", () => {
    expect(useAccountStore.getState().selectedAccountId).toBeNull();
  });

  it("allows selecting an account", () => {
    useAccountStore.getState().setSelectedAccountId("account-123");

    expect(useAccountStore.getState().selectedAccountId).toBe(
      "account-123"
    );
  });

  it("allows clearing the selected account", () => {
    useAccountStore.getState().setSelectedAccountId("account-123");
    useAccountStore.getState().clearSelectedAccount();

    expect(useAccountStore.getState().selectedAccountId).toBeNull();
  });
});