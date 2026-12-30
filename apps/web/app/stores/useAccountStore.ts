import { create } from "zustand";

interface AccountState {
  selectedAccountId: string | null;

  setSelectedAccountId: (accountId: string | null) => void;

  clearSelectedAccount: () => void;
}

export const useAccountStore = create<AccountState>((set) => ({
  selectedAccountId: null,

  setSelectedAccountId: (accountId) =>
    set({ selectedAccountId: accountId }),

  clearSelectedAccount: () =>
    set({ selectedAccountId: null }),
}));