import { defineStore } from "pinia";

export const useGeneralStore = defineStore("general", {
  state: () => ({
    sidebarOpened: false,
  }),

  actions: {
    toggleSidebar(value) {
      this.sidebarOpened = value;
    },
  },
});
