# 老年大学互动小游戏 · oldgame_cundang

面向老年大学场景的五个轻量互动 Web 小游戏，统一托管于本仓库。每个游戏独立一条分支，便于单独开发、部署与回滚。

**仓库地址：** [github.com/falling-feather/oldgame_cundang](https://github.com/falling-feather/oldgame_cundang)

## 项目一览

| 分支 | 项目名 | 题目 | 简介 |
|------|--------|------|------|
| [`game1`](https://github.com/falling-feather/oldgame_cundang/tree/game1) | senior-color-match | 001 色彩记忆配对 | 3×4 颜色翻牌起步，逐步引入相近色与更大棋盘 |
| [`game2`](https://github.com/falling-feather/oldgame_cundang/tree/game2) | medicine-cabinet | 002 药箱管家 | 核对药名、剂量、频次与就诊批次，辅助日常用药 |
| [`game3`](https://github.com/falling-feather/oldgame_cundang/tree/game3) | truth-guard | 003 真假信息小助手 | 粘贴文案后给出风险分与来源追查步骤 |
| [`game4`](https://github.com/falling-feather/oldgame_cundang/tree/game4) | rumor-detective-quest | 003 谣言侦探闯关 | 8 题三选一情景判断，训练辨别谣言与诈骗 |
| [`game5`](https://github.com/falling-feather/oldgame_cundang/tree/game5) | garden-color-memory | 001 花色记忆园 | 生活小物 + 花色双编码，五章地图与自适应提示 |

## 技术栈

- Vite + React 19 + TypeScript
- Tailwind CSS 4
- 面向手机竖屏与微信内置浏览器
- 各分支含 GitHub Actions 构建与 Pages 部署配置

## 克隆与本地运行

按需检出对应分支（以 game1 为例）：

```bash
git clone -b game1 --single-branch https://github.com/falling-feather/oldgame_cundang.git senior-color-match
cd senior-color-match
npm install
npm run dev
```

其他分支将 `-b game1` 换为 `game2` … `game5` 即可。各分支根目录即为完整项目，无需再进入子文件夹。

## 构建与测试

```bash
npm run build          # 生产构建
npm run test           # 单元测试（game1/3/4/5 支持）
npm run lint           # 代码检查（game5）
```

GitHub Actions 部署时使用子路径环境变量，例如 `BASE_PATH=/old-game1/`。

## 设计说明

- 各项目含 `UI.pen`（Pencil 设计稿）与 `src/assets/` 页面插图。
- 设计方向：大字号、大触控区、纸质/工具化视觉，减少泛化卡片堆叠。
- 支持色弱纹样、舒适模式、无倒计时等适老交互。

## 分支结构

```
main    ← 本页：项目总览与导航
game1   ← 色彩记忆配对
game2   ← 药箱管家
game3   ← 真假信息小助手
game4   ← 谣言侦探闯关
game5   ← 花色记忆园
```

## 内容依据

防谣、防诈与用药安全内容参考权威入口：中国互联网联合辟谣平台、科普中国、国家药监局、国家医保局、公安部等公开信息，详见各分支 README。

---

*老年大学互动项目 · MIT 或各分支 LICENSE 以分支内文件为准*
