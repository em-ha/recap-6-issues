import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import sonarjs from "eslint-plugin-sonarjs";
import tseslint from "typescript-eslint";

export default defineConfig(
  // build and coverage output, and the course's repository setup script
  globalIgnores(["dist/", "coverage/", ".github/scripts/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  sonarjs.configs.recommended
);
