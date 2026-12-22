export default {
  extends: ["@commitlint/config-conventional"],
  plugins: [
    {
      rules: {
        "no-em-dash": ({ raw }) => [
          !/\u2014|&mdash;|&#0*8212;|&#x0*2014;/i.test(raw),
          "Use commas, colons or parentheses instead of em dashes.",
        ],
      },
    },
  ],
  rules: {
    "no-em-dash": [2, "always"],
  },
};
