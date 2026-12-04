// @ts-check

/** @type {import("@commitlint/types").UserConfig} */
const config = {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // Bodies often carry URLs, stack traces or command output, which can't be
    // wrapped. Subject length (header-max-length 100) is still enforced.
    "body-max-line-length": [0],
    "footer-max-line-length": [0],
  },
};

export default config;
