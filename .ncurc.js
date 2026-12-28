export default {
  workspaces: true,
  upgrade: true,
  timeout: 360000,
  filter: (name) => {
    // gulp-typescript 6.0.0-alpha.1 calls typescript.convertCompilerOptionsFromJson,
    // which TypeScript 7 removed; keep 6.0.3 until the gulp build is migrated.
    if (name === "typescript") return false;

    return true;
  },
  target: (name) => {
    if (name === "@types/node") return "minor";

    return "latest";
  },
};
