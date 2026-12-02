# Ziran Xie's Academic Homepage (Pokémon Theme)

这是一个参考 `yuhongwei22.github.io` 学术结构、并融入宝可梦（Pokédex / Trainer Card）风格的静态个人主页，纯 HTML/CSS/JS 实现，无需 Jekyll 编译即可直接在 **GitHub Pages** 上线。

## 目录结构

```text
github-homepage/
├── index.html                   # 英文版主页（默认首页）
├── zh/
│   └── index.html               # 中文版主页
├── css/
│   └── style.css                # 宝可梦训练家卡片风格样式
├── js/
│   └── pokemon.js               # 搭档宝可梦切换小彩蛋
└── assets/
    ├── avatar-placeholder.svg   # 默认占位头像
    └── photo.jpg                # 【请放入你的个人照片】
```

## 快速上线步骤（顺便解决 ICCV 照片直链）

1. **放入你的个人照片**：把你的个人证件照/半身照命名为 `photo.jpg`，放到 `assets/` 目录下（即 `assets/photo.jpg`）。页面会自动加载它；如果暂未放入，会自动显示占位图。
2. **创建 GitHub 仓库**：在 GitHub 新建一个公开仓库，命名为 `<你的GitHub用户名>.github.io`。
3. **上传文件**：将 `github-homepage/` 里的所有文件和文件夹（`index.html`、`zh/`、`css/`、`js/`、`assets/`）上传到该仓库根目录。
4. **开启 GitHub Pages**：进入仓库 `Settings -> Pages`，将 Branch 设为 `main` / `/ (root)` 并保存。
5. **访问链接**：
   - 你的个人主页：`https://<你的GitHub用户名>.github.io/`
   - **ICCV 注册可直接填的照片直链**：`https://<你的GitHub用户名>.github.io/assets/photo.jpg`

## 建议手动补充的几处信息

- **GitHub / Google Scholar 链接**：在 `index.html` 和 `zh/index.html` 的个人链接区替换你的 GitHub 主页地址（也可取消注释加上 Google Scholar）。
- **荣誉奖项 & 学术服务**：由于 ORCID 未填写这两栏，目前页面中留好了对应板块，你可以直接按格式补充奖学金、获奖或审稿经历。
- **Scopus 第 5 篇文献**：Scopus Preview 显示你有 5 篇文献（总引用 52，h-index 4），而 ORCID 公开列表有 4 篇。如有第 5 篇（或预印本），可在 `Publications` 区域按 `#005` 卡片格式补上。
