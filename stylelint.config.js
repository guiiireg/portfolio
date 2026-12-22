export default {
  extends: ["stylelint-config-standard", "stylelint-config-recess-order"],

  ignoreFiles: ["node_modules/**", "dist/**", "coverage/**", "**/*.min.css"],

  rules: {
    "color-no-invalid-hex": true,
    "declaration-no-important": true,
    "block-no-empty": true,
    "no-duplicate-selectors": true,
    "no-descending-specificity": true,
    "selector-max-id": 0,
    "selector-max-specificity": "0,4,1",

    "selector-class-pattern": [
      "^[a-z][a-z0-9]*(?:-[a-z0-9]+)*(?:__[a-z0-9]+(?:-[a-z0-9]+)*)?(?:--[a-z0-9]+(?:-[a-z0-9]+)*)?$",
      {
        message: "Use kebab-case or BEM for class names",
      },
    ],
  },
};
