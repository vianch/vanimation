import type { I18nextToolkitConfig } from "i18next-cli";

const config: I18nextToolkitConfig = {
  locales: ["en"],
  extract: {
    input: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
    output: "public/locales/{{language}}/{{namespace}}.json",
    defaultNS: "common",
    nsSeparator: ":",
    keySeparator: ".",
    sort: true,
    indentation: 2,
  },
  types: {
    input: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "lib/**/*.{ts,tsx}"],
    output: "types/i18next-resources.d.ts",
  },
};

export default config;
