import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"
import jsxA11y from "eslint-plugin-jsx-a11y"

// Atomic design: imports only ever point down the list.
//   app → organisms → molecules → atoms → lib / public
const layerBoundaries = [
  {
    target: "./components/atoms",
    from: "./components",
    message: "Atoms can't import other components. If it composes atoms, it's a molecule.",
  },
  {
    target: "./components/molecules",
    from: "./components/organisms",
    message: "Molecules can't import organisms.",
  },
  {
    target: ["./components/atoms", "./components/molecules"],
    from: "./app",
    message: "Only organisms read portfolioData. Pass content to atoms and molecules as props.",
  },
  {
    target: "./components/organisms",
    from: "./app",
    except: ["./data.ts"],
    message: "Organisms may only import app/data.ts from app/.",
  },
  {
    target: ["./lib", "./public"],
    from: ["./app", "./components"],
    message: "lib/ and public/ sit below the component layers and can't import from them.",
  },
]

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,

  {
    name: "portfolio/base",
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      eqeqeq: "error",
      "no-console": ["error", { allow: ["warn", "error"] }],

      // The import and jsx-a11y plugins are registered by eslint-config-next.
      "import/no-cycle": "error",
      "import/no-duplicates": "error",
      "import/no-restricted-paths": ["error", { zones: layerBoundaries }],
      "import/order": [
        "error",
        {
          groups: ["builtin", "external", "internal", "parent", "sibling", "index"],
          pathGroups: [{ pattern: "@/**", group: "internal" }],
          "newlines-between": "never",
        },
      ],
    },
  },

  {
    name: "portfolio/typescript",
    files: ["**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/consistent-type-imports": "error",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    },
  },

  {
    name: "portfolio/react",
    files: ["**/*.tsx"],
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      "react/button-has-type": "error",
      "react/jsx-no-useless-fragment": "error",
      "react/self-closing-comp": "error",
      "no-restricted-syntax": [
        "error",
        {
          selector: "JSXOpeningElement[name.name='Image'] > JSXAttribute[name.name='unoptimized']",
          message: "`unoptimized` disables AVIF/WebP, resizing, and caching. See CLAUDE.md > Performance gotchas.",
        },
      ],
    },
  },

  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
])

export default eslintConfig
