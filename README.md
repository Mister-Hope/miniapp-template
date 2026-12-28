# miniapp template

微信小程序，模板，使用 TypeScript 和 Sass。

## 构建代码

小程序使用 gulp 进行构建，请在克隆本项目后通过 pnpm 安装依赖。

- 使用 `pnpm build` 编译小程序输出

- 使用 `pnpm dev` 在开发过程中监听小程序更改

- 使用 `pnpm lint` 格式化小程序代码

## 依赖升级

依赖升级通过 `ncu` 和 Renovate 检查：`ncu` 配置在 `.ncurc.js`，Renovate 配置在 `.github/renovate.json`。TypeScript 固定在 6.0.3：当前 gulp 构建使用的 `gulp-typescript@6.0.0-alpha.1` 依赖 `typescript.convertCompilerOptionsFromJson`，该 API 在 TypeScript 7 中已被移除，升级到 TypeScript 7 会直接导致构建失败。因此 `.ncurc.js` 的 `filter` 排除了 `typescript`，Renovate 的 `packageRules` 对 `typescript` 设置了 `enabled: false`；在 gulp 构建流程迁移完成前，请保持 TypeScript 6.0.3，不要自动升级 TypeScript。

## 提交

模板使用 `husky` 配合 `nano-staged` 保证代码在提交时通过校验。你需要使用 `pnpm commit` 命令进行提交。

## 配置

小程序的配置文件在 `app/config.ts` 下，你可以修改该文件配置小程序的基础信息。

## 云开发

小程序后端使用云开发。为了让小程序正常工作，你需要:

1. 创建云开发环境

1. 在构建小程序后，将 `dist/cloud` 下的文件夹依次上传至云开发 (在文件夹上右键选择 `上传并部署: 云端安装依赖`)
