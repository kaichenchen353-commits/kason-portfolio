# KASON · Interactive portfolio

React + Vite 个人作品集。当前版本采用浅色设计画布、可交互字母、Q 版人物与独立透明产品图。

## 运行

```sh
pnpm install
pnpm dev
```

本机预览：http://127.0.0.1:5173/ 。需要 Node.js 20.19+ 或 22.12+。

```sh
pnpm build
pnpm preview
```

## 当前内容

- 首页英文名统一为 KASON；字母支持点击换字体、鼠标拖动与方向键微调。
- 画布支持换色、贴纸开关、便签、Remix、Tidy 与 Undo。
- Q 版角色通过 transform 沿名字框上沿来回走动。悬停时短暂停下，点击打招呼，拖动松手后沿边框继续走。
- 首页和介绍区保留简短英文，项目说明、实习经历和能力使用中文；介绍区采用用户更新的证件照与纸飞机贴纸。
- 鼠标参考原站的四种状态：16px 圆点 + You、Drag、80px See 圆形、350px 四角方形展开。
- Remix 与联系按钮支持轻量磁吸，点击字母、人物和 Remix 会出现短促纸屑反馈。
- 按用户最新请求，在个人介绍区展示新证件照，首页继续使用卡通形象。
- 经历区包含智慧芽、腾讯、上海联环生物与几何蛙四段实习。研习部分包括苏作技艺数智化技术江苏省文化和旅游重点实验室的儿童 AR 科普项目、MIT Media Lab 海外教授课和智能驾驶情感干预研究。
- 成绩旁展示奖学金与分级获奖情况。点击黄色文件夹后按需加载 16 张精选竞赛证书，可切换、放大并用 Esc 关闭。原图作为公开静态文件发布，知道地址即可访问。
- 5 个项目都保留透明 PNG 主图，网页使用带透明通道的 WebP。前三个项目可切换正面与背面或掌心。
- [项目 05 · Axolotl](https://kaichenchen353-commits.github.io/kason-portfolio/#axolotl) 可切换斜视主图、正面和侧面。打开详情后可浏览 7 页作品板，点击任一页可查看 2880 × 1440 原图。网页封面编号已同步为 05。
- 项目详情保留原作品集页面和用户提供的多视角原图。
- 最大内容版心为 1700px；提供手机与平板的适配样式。

## 源码位置

- `src/Portfolio.jsx`：导航、介绍、经历、能力与联系方式。
- `src/components/EditorHero.jsx`：可交互的 KASON 字母与画布工具。
- `src/components/FrameWalker.jsx`：框上走动、步态、暂停与回应。
- `src/components/PlayfulMotion.jsx`：参考站鼠标状态、磁吸与点击纸屑。
- `src/components/Draggable.jsx`：可拖动元素。
- `src/components/ProjectSections.jsx`：项目卡组、叠放与滚动动画、视角切换。
- `src/components/ProjectDialog.jsx`：项目详情与原稿画廊。
- `src/awards.js`、`src/components/Awards.jsx`、`src/components/awards.css` 维护证书目录与预览。原图放在 `public/awards/`。
- `src/data.js`：项目、经历与能力文案。
- `src/canvas.css`、`src/avatar.css`、`src/motion.css`：布局、动画与响应式样式。
- `src/hero-layout.css` 负责首页名称框、尺寸标签、实习状态和技能贴纸的纵向排版。

## 生成素材

使用内置 image_gen 生成，PNG 已验证为具有真实 alpha 通道的 RGBA 图片。

- `public/assets/air-flick-product-v2.png`、`air-flick-alternate.png`
- `public/assets/bitebuddy-product-v2.png`、`bitebuddy-alternate.png`
- `public/assets/heritage-product-v2.png`、`heritage-alternate.png`
- `public/assets/huanian-product.png`
- `public/assets/axolotl-hero.png` 为 AXO-Player R2 的独立斜视图。正面和侧面取自作品集中的透明渲染图。
- `public/assets/kason-avatar-sprite.png`：站立、招手、思考三种 Q 版姿态。
- `public/assets/kason-stickers.png`：草图本、咖啡杯、纸飞机。

产品图片参照用户设计素材重渲染；前三个项目采用用户新提供的多视角图校准。人物是高度简化的卡通形象，卡通人物参考早期照片生成；个人介绍区展示用户新提供的证件照。

生成提示词保留在本地交付包中，不随公开仓库发布。

## 验证

- 生产构建通过。
- 已检查五张项目卡的排列、Axolotl 的三个视角及五个项目的详情切换。
- 已逐张核对 16 张获奖证书，关闭预览后移除原图。
- 已检查字体切换、换色与撤销、Remix、方向键移动、便签、人物回应、产品背面切换、详情打开和 Esc 关闭。
- 浏览器截图目视检查了首页、介绍区、项目卡片，控制台无 error 或 warn。
- 证书入口与预览已在 390px、1024px 宽的浏览器内嵌页面及桌面宽屏检查。
- GitHub Pages 子目录生产构建通过；静态发布包根目录直接为 index.html 与 assets 等文件。
- 最新浏览器验证覆盖中文项目说明、鼠标展开 / Drag、小人回应、字体切换、背面切换和详情弹窗；控制台无 error / warn。
- 已配置 GitHub Pages 工作流与子目录资源路径。

## 参考与依赖

布局与主要交互以 https://akshattt.com/ 为参考，使用原创 React 代码实现。

GSAP、@gsap/react、Lucide 和 Fontsource 用于动画、图标与字体。字体包括 Space Grotesk、Bagel Fat One、Archivo Black、Instrument Serif、Silkscreen、Anton、Rubik Mono One 与 Caveat。

此前安装的 Unslop、Taste 与 GSAP 官方 8 个 skills 保留在 Codex 的 skills 目录。设计过程参考 Unslop，由 Damir Sokolovsky 创作，CC BY 4.0，https://heydamir.design/unslop 。

## 新增交互参考

鼠标形态参照 https://akshattt.com/ 公开组件的 Default / Expand / See / Drag 四种状态，以原创 React / CSS 重新实现。磁吸和点击反馈参考 React Bits Magnet / ClickSpark 的交互思路，以本地轻量代码实现，没有增加远程运行时依赖。

## GitHub Pages

自动发布配置位于 `.github/workflows/deploy.yml`，发布步骤见 `DEPLOYMENT.md`。最新子目录生产预览验证通过。首次发布地址以 GitHub Pages 返回值为准。
