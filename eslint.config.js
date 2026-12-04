// Dogfood: devenv lints itself with its own preset.
import { createConfig } from "@wtcrowe4/eslint-config";

export default createConfig({
  tsconfigRootDir: import.meta.dirname,
  ignores: ["test/fixtures/"],
});
