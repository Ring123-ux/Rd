# 森间小筑素材来源

本目录的 `source/data.js`、`source/models.js`、`source/scene.js` 原样复制自用户提供并授权用于本项目的 `E:/game/mosslight-cottage`。模型、植物和材质在该项目 README 中标为程序化原创。本次复用不修改原项目，也不把原项目的浏览器存档或相册复制到网站。

浏览器和微信使用本地构建工具由这些模型烘焙的静态图集及房间底图，不会在每帧重新联网渲染。光照、家具、窗框窗帘和木纹来自原模型与场景方法；外部小木屋由相同的原创基础图元和材质构造。

复现：在仓库目录执行 `node tools/mosslight-export.cjs --source E:/game/mosslight-cottage --port 8874`，用浏览器打开终端显示的本地地址，点击“生成全部素材”。只绑定回环地址，所有写入限制在本素材目录。依赖由给定源项目已经安装的 Three.js 与 esbuild 提供，导出工具不自动安装软件。

导出完成后，在仓库根目录执行 `python tools/mosslight-finalize.py`，生成有效绘图边界、内容指纹并同步网页和微信共享模块。此步骤使用 Pillow，不调用 AI 服务。

第三方引擎和构建工具的 MIT 声明保留在 `THIRD_PARTY_NOTICES.txt`。`source/` 是用于可复现构建的原始程序化美术来源，不是新的联网接口，也没有密钥。
