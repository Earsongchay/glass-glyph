import nx from "@nx/eslint-plugin";
import tseslint from "typescript-eslint";

const dependencies = {
  assets: [],
  core: ["assets"],
  react: ["core", "assets"],
  angular: ["core", "assets"],
  cli: ["core", "assets"],
  catalog: ["react", "core"],
  "react-playground": ["react"],
  "angular-playground": ["angular"],
};

export default [
  { ignores: ["**/dist/**", "**/.angular/**", "**/.nx/**"] },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.ts", "**/*.tsx"],
    plugins: { "@nx": nx },
    rules: {
      "@nx/enforce-module-boundaries": [
        "error",
        {
          enforceBuildableLibDependency: true,
          depConstraints: Object.entries(dependencies).map(
            ([source, targets]) => ({
              sourceTag: `scope:${source}`,
              onlyDependOnLibsWithTags: targets.map(
                (target) => `scope:${target}`,
              ),
              bannedExternalImports: [
                ...(["angular", "angular-playground"].includes(source)
                  ? []
                  : ["@angular/*"]),
                ...(["react", "catalog", "react-playground"].includes(source)
                  ? []
                  : ["react", "react/*", "react-dom", "react-dom/*"]),
                ...(source === "cli" ? [] : ["node:*"]),
              ],
            }),
          ),
        },
      ],
    },
  },
  ...Object.entries(dependencies).map(([source, targets]) => ({
    files: [`{apps,packages}/${source}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: Object.keys(dependencies)
                .filter(
                  (project) => project !== source && !targets.includes(project),
                )
                .flatMap((project) => [
                  `@glassglyph/${project}`,
                  `@glassglyph/${project}/**`,
                ]),
              message:
                "This GlassGlyph project dependency is outside the allowed boundary.",
            },
          ],
        },
      ],
    },
  })),
];
