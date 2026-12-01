# 森间小筑 2.0 账号适配

source/ 内的 11 个 JavaScript 文件、原始 HTML/CSS/README 和第三方声明为逐字节原样保留；哈希见 source-manifest.json。原始项目保持不变。

构建：node tools/cottage-v2-build.cjs --source E:/game/mosslight-cottage。使用该项目已经安装的 esbuild 与 Three.js，无需额外安装。构建仅在内存适配 src/main.js 与 src/house-ui.js。

主站先提供 window.DollCottage 再加载 build-manifest.json 中的指纹脚本。账号初始设计、异步自动保存、同步账号收藏位置与私有相册均由主站桥接实现；编辑器不读取或写入跨账号共享的浏览器 localStorage。

保留原来的 74 类家具、八套起点、六种建筑风格、五种屋顶、四层布局、楼梯与奶糖猫咪语义。去除 ?test 写入接口，只保留只读 window.__cottage 调试观察。楼层和账号收藏名称在插入 HTML 时转义。

整栋房屋现在是小镇原来的家的主场景；house-walk.js / world-house-physics.js / house-actors.js 负责角色行走、楼梯与同一布局装修。新日式预设的蕨类移到右侧，给一楼楼梯留出通道。原始源码不变。

生成器不启动浏览器或服务器。WebGL 和浏览器交互检查由主站集成后进行。游戏源中的模型、自然音和场景均在本地打包，运行时不请求 CDN。

桥接协议细节和最终文件名见 build-manifest.json。第三方许可证见 THIRD_PARTY_NOTICES.txt。
