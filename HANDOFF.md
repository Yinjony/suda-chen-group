# 苏大谌宁课题组网站交接

直接打开 [site/index.html](site/index.html)。全英文静态站，共七个页面，使用相对路径，无需安装依赖。仅发布 `site/` 下的文件。`docs/` 含简历、原始照片等内部资料，保留在本地。

## 本轮完成

- 全站导航靠左，主色 `#C5171E` 取自用户提供的化学学科 110 周年图片。配色及响应式规则在 [style.css](site/assets/style.css)。
- 首页上排是轮播和 News，下排是 Welcome 和 Group Leader。参考 [MIT Jensen](https://jensenlab.mit.edu/)，每 5 秒自动切换，淡入淡出 1.2 秒。鼠标悬停暂停，系统开启减少动态效果时默认手动切换。交互见 [main.js](site/assets/main.js)。
- [Members](site/members.html) 参考[北大 Li 组](https://www.chem.pku.edu.cn/ligroup/Members/index.htm)，七个分类在同页纵向展开。每个页面都有 Members 下拉菜单，改分类时需同步七份页头和对应锚点。
- [Publications](site/publications.html) 参考[北大 Huang 组](https://www.chem.pku.edu.cn/wlhuang/publications/index.htm)，保留原题录、年份与 DOI，左侧新增示意图。

## 发布前优先处理

1. **26 篇论文的图片都是占位图。** 在 `publications.html` 搜索 `data-placeholder`。按 DOI 找到对应文章，将有权使用的图单独存入 `site/assets/images/`，例如 `devices.webp`。更新该条 `img` 的 `src` 与英文 `alt`，删除 `data-placeholder` 属性和 `<figcaption>Placeholder</figcaption>`。四张临时 SVG 由多篇共用，不能用单篇原图直接覆盖。全部完成后搜索该属性应为零处。
2. 博士后及学生名单尚未提供，保留联系入口。请核实照片授权、新闻日期、合作研究者身份。论文来源及内容更新见 [README](README.md)。
3. 改完检查首页轮播、成员锚点、论文年份和相册。更新根目录预览图与 `suda-fullerene-site.zip`，确保解压后直接出现 `index.html` 和 `assets/`。目前未部署到学校服务器。
