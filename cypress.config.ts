import { defineConfig } from "cypress";
import { users } from "./users"; // keep only non-secret defaults

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      //config.expose.user = users.expose.user;
      config.env.user = users.env.user;
      return config;
    },
    video: true,
    viewportWidth: 1280,
    baseUrl: "https://qa.maintenance.wcinnovate.co.za/",
  },
});
