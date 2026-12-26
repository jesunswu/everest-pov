# 资料与署名

## 地形与地表

本作品使用处理后的高程、遥感和光照数据。近景山脊、积雪、天气和人物动作是艺术模拟。原始卫星图像与高程栅格未随包提供。

Copernicus GLO-30 Public, 36 tiles covering 84–90° E and 25–31° N. Native resolution in local areas of the four central tiles (N27 E086, N27 E087, N28 E086 and N28 E087). 4×4 averaged overviews outside those areas. DOI 10.5270/ESA-c5d3d65. https://registry.opendata.aws/copernicus-dem/

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA. All rights reserved.

Contains modified Copernicus Sentinel data (2025). Sentinel-2C L2A B03 and B11, 12 December 2025. Tiles 45RVL, 45RVM, 45RWL and 45RWM. https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a

哥白尼计划的负责机构对数据的任何使用不承担责任。

## 纹理和模型

以下素材来自 Poly Haven，按 CC0 提供。<https://creativecommons.org/publicdomain/zero/1.0/>

- Rock Face 03, Dario Barresi & Rico Cilliers, CC0, https://polyhaven.com/a/rock_face_03
- Snow 01, CC0, https://polyhaven.com/a/snow_01
- Snow 02, Rob Tuytel, CC0, https://polyhaven.com/a/snow_02
- Dark Rock, Amal Kumar, CC0, https://polyhaven.com/a/dark_rock
- Mountainside, Dario Barresi & Rico Cilliers, CC0, https://polyhaven.com/a/mountainside
- Boulder 01, Rico Cilliers, CC0, https://polyhaven.com/a/boulder_01
- Rock Face 01, Dario Barresi, CC0, https://polyhaven.com/a/rock_face_01
- Rock 09, Jenelle van Heerden, CC0, https://polyhaven.com/a/rock_09

## 参考资料与声音

- 攀登路线参考 <https://www.alanarnette.com/everest-home/everest-south-col-route/>
- 大气散射方法参考 <https://ebruneton.github.io/precomputed_atmospheric_scattering/atmosphere/functions.glsl.html>
- 原创环境声与拟音，不含音乐。Original Sound ambience and Foley. No music.

## 依赖和字体

下列文件路径以 [完整源码包](https://github.com/jesunswu/everest-pov/releases/latest) 内的工程目录为基准。

- Three.js 0.180.0，MIT 许可。使用三维引擎及圆角几何体模块，原文见 `vendor/three/LICENSE`。
- esbuild-wasm 0.28.2，MIT 许可。使用 Node.js 构建所需的模块与 WebAssembly 编译器，原文见 `vendor/esbuild-wasm/LICENSE.md`。
- Go 运行时及 WebAssembly 加载脚本，BSD 许可，原文见 `vendor/esbuild-wasm/GO-LICENSE.txt`。
- Barlow Condensed SemiBold，SIL 开放字体许可证 1.1，原文见 `assets/barlow.txt`。Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)
- Noto Serif SC SemiBold，SIL 开放字体许可证 1.1，原文见 `assets/serif.txt`。(c) 2017-2024 Adobe (http://www.adobe.com/).
