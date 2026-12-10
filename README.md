# 脚印APP · jiaoyin.app

记录去过的城市：手绘中国足迹地图、时光轴、想去清单。纯静态单页，无后端、无外部依赖，打开 `index.html` 即可使用。

## 目录

```
.
├── index.html              # 构建产物，直接部署这个文件即可
├── server.js               # 本地预览服务器（零依赖）
├── package.json
├── netlify.toml
├── vercel.json
├── source/                 # 可编辑源码
│   ├── part1.html          # 头部 + 基础样式 + 首页/工具栏/地图样式
│   ├── part2.html          # 其余样式 + 页面结构 + 弹窗
│   ├── part3.html          # 数据、地图绘制、列表渲染
│   ├── part4.html          # 交互逻辑与初始化
│   ├── geo.js              # 省级边界数据（DataV.GeoAtlas）
│   ├── wenkai-sub.woff2    # 手写标题字体子集（霞鹜文楷，OFL-1.1）
│   └── build.js            # 把源码合成单文件 index.html
└── README.md
```

## 本地修改与预览

需要 Node.js 18+。

```bash
npm run dev      # http://localhost:4173
npm run build    # 修改 source/ 后，重新生成 index.html
```

- 改配色：`source/part1.html` 顶部的 `:root` 变量。
- 改文案/结构：`source/part2.html`；逻辑在 `part3/part4.html`。
- 改地图数据：替换 `source/geo.js`（格式 `const GEO=[{n,c,r}]`）。
- 字体已内嵌进 `index.html`，部署时不需要额外字体文件。

## 部署（任选一种）

### 方案 A：Netlify Drop（最快，30 秒）

1. 打开 https://app.netlify.com/drop
2. 把整个项目文件夹（或本目录压缩包）拖进去。
3. 得到 `https://xxx.netlify.app` 网址；登录/认领站点后可永久保留。
4. 以后改完，重新拖一次即可更新；也可在 Netlify 里绑定 Git 仓库自动部署。

`netlify.toml` 已写好：构建命令 `npm run build`，发布目录为根目录。

### 方案 B：GitHub Pages（免费、永久、适合持续改）

1. 新建一个 public 仓库（例如 `jiaoyin-app`），把本目录全部文件推上去。
2. 仓库 Settings → Pages → Build and deployment → Source 选 **GitHub Actions**。
3. 仓库已带 `.github/workflows/pages.yml`：每次 push 会自动 `npm run build` 并发布。
4. 网址：`https://<你的用户名>.github.io/jiaoyin-app/`。

> 也可以 Source 选 `Deploy from a branch`、分支 `main`、目录 `/ (root)`；
> 这种方式直接发布仓库里的 `index.html`，不会自动构建，改完源码需先本地 `npm run build` 再提交。

### 方案 C：Vercel / Cloudflare Pages

- Vercel：导入 Git 仓库即可，构建命令 `npm run build`，输出目录留空/根目录。
- Cloudflare Pages：构建命令 `npm run build`，输出目录 `/`。
- 也可用 CLI：`npx vercel --prod`。

## 绑定 jiaoyin.app 域名

在托管平台的 Domain 设置里添加 `jiaoyin.app`，按提示配置 DNS：

- 根域名：平台给的 A 记录 / ALIAS 记录
- `www`：CNAME 到平台分配的域名
- 平台会自动签发 HTTPS 证书

GitHub Pages 会在仓库里生成 `CNAME` 文件，无需手动创建。

## 数据说明

- 记录保存在浏览器 `localStorage`，键名 `jiaoyin.app.v1`，不上传服务器。
- 换域名 / 换设备 / 清缓存后数据不会自动迁移，重要记录建议截图留存。
- 首次打开可点「载入示例旅程」快速体验。

## 许可与来源

- 地图边界：DataV.GeoAtlas（阿里云），仅用于轮廓展示。
- 标题字体：霞鹜文楷 LXGW WenKai，SIL Open Font License 1.1，已子集内嵌。
- 应用代码可自由修改使用。
