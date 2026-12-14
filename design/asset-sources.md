# Asset Sources — ai clothes swap（06 design 草案）

状态：**[NEEDS_REVIEW]**。原则：不编造无法验证的来源；不使用竞品图、Drape 素材、上一版 `/workspace/ai-clothes-swap-new` 素材、SkinGen / minecraft-skin-maker / Writey 资产、未经授权的他人照片、成人向或换脸暗示素材。

## 1. 位图

- **没有使用任何位图、照片或插画图片。** 设计稿中没有 `<img>`，没有外部图片 URL。
- 上传区和结果区用空槽、虚线框、网格线框、线稿图标和文字标签示意。线框上标有 “Wireframe · …” 字样，明确不是照片，也不冒充生成结果。
- Examples 区块暂缓：`prd/asset-inventory.md` A1 缺失且授权未确认。

## 2. 字体（自托管）

| 文件 | 字体 | 来源 | 许可 | sha256 |
|---|---|---|---|---|
| screens/assets/fonts/BricolageGrotesque-Variable.ttf | Bricolage Grotesque（变量） | 本机已安装字体库 `/usr/share/fonts/truetype/sand-box/google/Bricolage Grotesque/`，复制进 design/ | SIL Open Font License 1.1（字体文件 name 表 ID 13 声明；版权：Copyright 2022 The Bricolage Grotesque Project Authors） | 31b91d15aae398699fae58363dbc8ca1167faffe7d2cd62e68c716dcaa7d5fdd |
| screens/assets/fonts/InstrumentSans-Variable.ttf | Instrument Sans（变量） | 同上 `.../google/Instrument Sans/` | SIL Open Font License 1.1（name 表声明；版权：Copyright 2022 The Instrument Sans Project Authors） | 55748ab364d5408ceb15fc3de300e4f643617d060fa2132b704484f11cb507c5 |
| screens/assets/fonts/IBMPlexMono-Regular.ttf | IBM Plex Mono Regular | 同上 `.../google/IBM Plex Mono/` | SIL Open Font License 1.1（name 表声明；版权：Copyright 2017 IBM Corp.） | ab08018ccd276b79fb2c636bb95b9c543598f9d50505fe92506fcb4dae7810cd |
| screens/assets/fonts/IBMPlexMono-Medium.ttf | IBM Plex Mono Medium | 同上 | SIL Open Font License 1.1 | 8ae925744d53758b67a77ea35c2fc46d7b688c7d8c04da3b579902bed0ca0e17 |

- 许可依据：逐个读取字体文件内嵌的 license 字段（“licensed under the SIL Open Font License, Version 1.1”）。本机字体目录内没有随附的 OFL.txt；上线前建议随字体附带 OFL 1.1 许可文本 [待确认]。
- OFL 允许商用与自托管；不得单独出售字体文件。

## 3. 图标与标记（自制）

| 资产 | 形式 | 来源 |
|---|---|---|
| person、hanger、check、checkcircle、info、alert、xcircle、clock、pause、download、shield、dash、image、back | 内联 SVG，24×24，描边 | 本阶段自制（手写 SVG 路径），未使用图标库 |
| 占位标记 mark | 内联 SVG，26×26 | 本阶段自制；品牌未定，仅作占位，不是品牌 Logo 决定 |
| 线框网格、裁切角标、FAQ +/− 指示、加载转圈 | CSS | 本阶段自制 |

## 4. 未交付 / 待定素材

| 编号（prd/asset-inventory.md） | 素材 | 本阶段处理 |
|---|---|---|
| A1 | 示例前后对照图 | 缺失；Examples 暂缓，不放 |
| A4 | favicon | 品牌未定；可用占位标记，待品牌确定后定稿 [待确认] |
| A5 | OG 分享图 | 未制作；不得使用竞品或 Drape 图 [待确认] |
| A6 | Photo tips 示意 | 缺失；Photo tips 只用文字列表，不配图 |

## 5. 外部依赖

- 无外部 CSS、JS、字体、图片、分析脚本。设计稿可离线打开。
- 生成服务密钥只写变量名：`IMAGE_GEN_API_KEY`（未为本站配置）。
