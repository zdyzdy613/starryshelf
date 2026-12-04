import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // 忽略构建产物、打包产物与部署平台缓存目录
  globalIgnores([
    // eslint-config-next 默认忽略
    ".next/**",
    "out/**",
    "build/**",
    "dist/**",
    "next-env.d.ts",
    // 本项目额外忽略
    ".netlify/**",
    ".vercel/**",
    "release/**",
    "coverage/**",
    "prisma/seeds/**",
  ]),
  {
    // Electron 主进程 / 本地启动脚本是 CommonJS，允许 require()
    files: ["electron/**/*.js", "server.js"],
    rules: {
      "@typescript-eslint/no-require-imports": "off",
    },
  },
]);

export default eslintConfig;
