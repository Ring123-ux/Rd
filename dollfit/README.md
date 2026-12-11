# 娃衣小筑 · 完整 Render 部署版

这是从本机工作台整理的完整前后端，包含网页、Python后台、无体重输入的13项尺寸神经网络、自动照片分割、四视图换装、服装参考图、可选画质的3D生成、同页旋转浏览，以及可选邀请码注册和账号隔离。微信云托管的构建准备及当前迁移状态见 [CLOUDBASE-DEPLOY.md](../CLOUDBASE-DEPLOY.md)。

本目录和原本 `E:\Research\For\bodym-measurement-estimation`、本机8520工作台相互独立。此包不包含API密钥、私人档案、训练原始数据或Python虚拟环境。

## 1. 上传 GitHub

将上传包中的 `dollfit` 文件夹和根目录两个 Render YAML 文件上传到仓库根目录。最终路径应是：

```text
Rd/
  README.md
  render.yaml
  render.production.yaml
  dollfit/
    index.html
    workbench.html
    workbench.js
    auth.js
    requirements.txt
    runtime/
    deployment/
    models/
    bundled/
    assets/
```

请替换仓库中同名文件。不要变成 `Rd/DollFit-Render-Upload/dollfit/`，也不要变成 `Rd/dollfit/dollfit/`。

**必须上传 `bundled` 文件夹。** 尺寸预测模型已拆成20MB以内的分片，构建时会自动合并并校验SHA-256，无需自行下载模型，也无需Git LFS。整个文件夹上传失败时，先上传网页和源码，再到 `dollfit/bundled` 分批上传分片。不要把整个ZIP直接上传成仓库中的一个ZIP文件。

GitHub网页上传可能不包含以点开头的文件。Python启动脚本会默认使用3.12兼容代码；在Render同时设置 `PYTHON_VERSION=3.12.12`，可避免遗漏 `.python-version` 的影响。`.env.example` 只是变量说明，不需要上传实际 `.env`。

## 2. Render 手动创建 Web Service

| Render项目 | 填写内容 |
| --- | --- |
| Source Code | Git Provider，连接GitHub，选择自己的 `Rd` 仓库 |
| Branch | `main` |
| Name | 自定义，例如 `dollfit`，平台提示重名时换一个 |
| Root Directory | **`dollfit`** |
| Language / Runtime | **Python 3** |
| Region | 可先选择Singapore（若当前账户可选），上线后实测国内访问速度和API连通性 |
| Build Command | `pip install -r requirements.txt && python -m deployment.assets restore` |
| Start Command | `python -m deployment.start` |
| Health Check Path（Advanced） | `/healthz` |

截图中的 Free 为0.1CPU/512MB，仅适合小规模试用；它会在15分钟没有入站流量后休眠，休眠、重启、重新部署会丢失新增本地文件。浏览器会显示临时存储提示。

**正式保存用户档案，建议至少选择1CPU/2GB实例，并挂载持久磁盘到 `/var/data`。** 原图、尺寸、账号、任务编号、生成图和GLB都写入 `DATA_DIR`；只有该目录在持久磁盘下才会长期保存。选择付费计算实例本身不会自动获得持久磁盘。

目前使用单实例、单生成队列；不要开多个副本或多个Uvicorn worker。扩容至多实例之前，需要改用共享数据库、对象存储和外部任务队列。

## 3. Environment Variables：现在可以填写这些变量

| KEY | VALUE怎么填 | 是否必需 |
| --- | --- | --- |
| `APP_SECRET` | 点击Generate，确保至少32字符；后续保持不变 | 必需 |
| `INVITE_CODE` | 留空即可直接注册；仅需邀请注册时设置至少8字符的邀请码 | 可选，默认不需要邀请码 |
| `ADMIN_USERNAME` | `owner`，或3～32位英文/数字/下划线用户名 | 可选，默认owner |
| `ADMIN_PASSWORD` | 新设置的管理员密码为6–10个字符；已有旧密码保持可用 | 建议 |
| `HEJU_API_KEY` | 合聚AI的生图密钥原文，通常以sk-开头，不加Bearer、不加引号 | 生成衣服必需 |
| `TRIPO_API_KEY` | 你购买的卖家服务Authorization令牌原文，不加Bearer，不填tcli用户ID | 生成新3D必需 |
| `TRIPO_PROVIDER` | `seller` | 可选，默认seller |
| `TRIPO_IMAGE_SOURCE` | `auto`：Render自动使用短期HTTPS图片链接；本地没有公开网址时上传图片。也可明确填 `upload` 或 `signed` | 可选，默认auto |
| `APP_URL` | 网站的HTTPS根地址，不带路径，例如 `https://你的服务名.onrender.com`；Render会自动提供网址，通常留空即可 | 非Render平台使用短期链接时必需 |
| `PYTHON_VERSION` | `3.12.12` | 建议 |
| `DATA_DIR` | 免费测试填 `/tmp/dollfit-data`；正式挂盘后填 `/var/data/dollfit` | 建议明确设置 |
| `DATA_EPHEMERAL` | 免费测试填 `true`；确认已挂持久盘后填 `false` | 建议 |
| `USER_DAILY_DESIGNS` | `2`，每个账户每天最多发起2次服装设计/重试 | 可选，默认2 |
| `USER_DAILY_3D` | `2`，每个账户每天最多预留2次3D生成 | 可选，默认2 |
| `GLOBAL_DAILY_DESIGNS` | `10`，全站每日服装设计/重试上限 | 可选，默认10 |
| `GLOBAL_DAILY_3D` | `10`，全站每日3D生成上限 | 可选，默认10 |

额度是网站内部按北京时间日期统计的**提交/预留上限**。一套设计最多调用4次生图API；失败或结果不确定的请求也占用内部额度。重试可能另产生供应商费用，页面会先提示核对记录。将上限设为0可以暂停对应新生成；浏览已有模型和恢复已有任务查询仍可进行。

卖家接口固定为用户提供并实测可用的 `http://47.120.44.134`，Authorization使用原始令牌；上传是 `/upload`，生成是 `/tripo3d/generate`，查询是 `/tripo3d/query/{id}`。不使用官方Tripo的Bearer协议混接。生图固定为 `https://www.hejuapi.com/v1` 的 `gpt-image-2`。

令牌有效期和用量由供应商决定。管理员登录后可在“接口设置”测试3D连接：查询有效期和用量，并上传一张测试图片检查文件通道；不会发起新的付费模型生成。真实密钥在Render后台填写，网页不回显、不保存、不允许访客更改。接口设置只展示状态。

`APP_SECRET`、管理员密码及邀请码请自行保管；API密钥缺失时，网站仍可浏览，但对应新生成功能会提示未配置。

## 4. 部署成功后的操作

1. 打开Render给出的 `https://你的服务名.onrender.com`。
2. 首页点“开始设计”在弹窗里打开衣柜，或点“新建娃娃档案”打开新档案表单。也可直接访问 `/workbench.html`。衣柜的“我的档案”可以切换娃娃、编辑档案和查看尺寸。选择或保存后返回衣柜。
3. 在“我的档案”里分开查看基本信息和原始照片。可手填13项实测尺寸，并在定制备注写下六分体、特殊体或其他裁衣要求。保存后点“下载给商家的档案”导出身高、已填尺寸及备注。
4. 用环境变量中的管理员账号登录。朋友选择“注册账号”，设置用户名和6–10个字符的密码；仅在配置了 `INVITE_CODE` 时需要邀请码。未登录也能先选择照片；点击“登录后保存娃娃档案”会打开登录框，登录后保留照片并继续保存。切换为其他账户时会清除前一账户的草稿。
5. 正面、左侧面必需；生成四视图3D还需背面和右侧面。输入身高和模型性别分类，不需要体重。
6. 保存档案后可单独查看 AI 估测或预测原始娃体的13项尺寸。商家档案使用手填的实测数据。服装描述与最多3张服装参考图用于换装；尺寸始终从原始娃体照片预测。
7. 在衣柜点“开始设计”，选择快速、均衡或精细，默认精细。三档分别发送 `low`、`medium`、`high`，均为 `1024x1536`。每个角度以对应原照为准，提示词统一约束手脚、身体比例、姿势和衣料遮挡。
8. 提交试穿后弹窗关闭，任务立即收进当前娃娃的衣柜，试穿图完成后自动更新。点服装卡片查看各角度。卖家服务的3D画质支持快速（50万面）、均衡（100万面）和精细（150万面，默认）。选好画质后点 **“用这4张试穿图生成3D”**，完成后在同一套衣服里旋转浏览或下载GLB。
9. 已经保存到手机的试穿图可以通过 **“导入已有四视图”** 放回工作台，分别对应正、左、背、右；导入本身不调用生图或3D生成接口。导入后再手动点击生成3D。免费服务重新部署前，请先下载要保留的图片和已有模型。

账号之间的档案、原图、生成图、模型和源档案复用均检查归属。浏览器只保存当前档案ID，登录凭据使用HttpOnly Cookie。测量和付费生成使用单队列，避免小实例同时加载多个神经网络。

3D任务编号和已生成图片逐步保存。服务器重启后只恢复已有3D编号的查询/下载，不自动重复付费提交。上传失败可以继续上传，无需填写不存在的任务编号；提交已发出却未收到回复时，需要先核对供应商记录并恢复编号。已有编号的恢复只查询和下载，不重新生成。生图中断后需先检查供应商记录，再手动重试未完成角度。

Render默认让卖家服务通过短期HTTPS链接读取本次四张试穿图，减少跨服务器上传大图的步骤。每条链接只授权一条设计的一个角度，两小时后失效；原始娃体照片仍需登录。不要将带签名的链接发布或分享给无关人员。若卖家无法拉取该网站图片，可将 `TRIPO_IMAGE_SOURCE` 改为 `upload` 使用文件上传通道。文件上传连接中断最多重试3次，付费生成POST不会自动重试。

## 5. 存储、性能与验证范围

模型是原来本机训练模型的**FP32 ONNX导出，没有重新训练、没有量化压缩**。8组输入、104项输出与PyTorch小数点后两位一致；详细报告见 `models/export_verification.json`。仍采用真人参考身高预测后按娃娃身高换算，BJD精度未验证，不能直接作为裁衣依据。

Windows本机实测神经网络子进程约294MB峰值RSS，网页服务器内存另计；这不是Render/Linux的资源保证。Free的0.1CPU会明显更慢，复杂背景、多人大图上传时可能超过512MB。正式用建议至少2GB内存，并在实际平台压测后调整。无需为远程生图和3D购买GPU。

浏览组件及压缩解码器从本站加载。网站静态图片采用浏览器缓存。原始娃照、试穿图、封面和 GLB 保留在服务器档案中，浏览器在权限和文件版本校验后复用本地缓存。预览失败时，“重试预览”会分段读取已有 GLB。若服务器文件缺失但已有服务商任务编号，可以从衣柜恢复原任务的查询和下载。

有持久磁盘时建议保留磁盘快照，并定期导出私人备份。免费版不具备持久性：账号也可能随休眠丢失，重新创建后旧数据不会自动回来。不要将真实用户资料提交到GitHub。

本包已验证本地HTTP、真实ONNX推理与供应商适配器的模拟任务链；没有替你登录Render、创建付费资源或进行新的付费生图/建模。首次Render构建仍需检查日志与 `/healthz`，再实测API连通性。公开大规模注册、收款、售卖与相应备案/供应商授权需按实际运营方式另行准备。

## 6. 常见问题

- **Build提示找不到requirements.txt**：Root Directory应填 `dollfit`；检查是否多嵌套了一层文件夹。
- **找不到bundled/manifest.json或分片**：完整上传 `dollfit/bundled`，不要只传网页和ZIP。
- **No open ports detected**：Start Command必须为 `python -m deployment.start`；已自动监听 `0.0.0.0:$PORT`。
- **提示APP_SECRET缺失**：添加环境变量，至少32字符，重新部署。
- **管理员密码不能登录**：用户名默认 `owner`；密码来自ADMIN_PASSWORD。免费服务重启后账号会重建。
- **生图401/403或3D令牌过期**：检查Render变量、供应商额度与期限；不能用合聚密钥替代卖家令牌。
- **Out of memory /进程被杀**：512MB不足时升级内存，不要增加workers。
- **照片或账号消失**：Free临时盘限制；正式使用需额外挂持久盘并设置DATA_DIR。
- **页面空白或第一次访问慢**：免费实例唤醒约需一分钟；可先检查healthz与Logs。

## 7. 开发验证

```text
pip install -r requirements.txt
pip install pytest httpx
python -m deployment.assets restore
python -m pytest tests -q
```

前端登录与保存流程还可用Node.js 24运行：在 `tests` 目录执行 `npm install` 后执行 `npm test`。这些DOM流程检查覆盖未登录保存、登录后保留照片、会话过期恢复、账号切换和旧WebView兼容。

手动3D流程另覆盖四张试穿图绑定、最高质量、上传中断恢复、未知提交防重复、导入不发起付费生成，以及短期图片链接的角度和过期校验。

测试使用临时目录与模拟API，不提交真实付费生成。原模型来源与组件说明见 `THIRD_PARTY.md`。

平台参考：[Render Web Services](https://render.com/docs/web-services)、[免费限制](https://render.com/docs/free)、[持久磁盘](https://render.com/docs/disks)、[环境变量](https://render.com/docs/configure-environment-variables)、[GitHub大文件限制](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)。

## 娃友社区和微信小程序

首页及工作台的「娃友社区」打开 community.html。社区支持图文动态、点赞、评论、好友申请、私聊图片和表情、头像设置、50 人小群、邀请好友及退出群聊。小程序源码位于仓库根目录 mobile/wechat，可直接导入微信开发者工具。小程序与网页使用同一套账号和数据，聊天打开时采用 3 秒增量轮询。

启动时自动创建或迁移社区表。社区图文、聊天图片和消息写入 DATA_DIR/accounts.sqlite3，持久磁盘和数据库备份需要覆盖这个文件。新群成员从本次加入后的消息开始查看。群外账号和退群账号均无法获取群消息与图片。

网站和社区验证运行 python -m pytest tests/test_cloud.py tests/test_community.py -q，测试使用临时数据库。


## 娃友灵感馆与手作定制（2026-11-27）

网站首页、社区、工作台都可打开「灵感与定制」；小程序首页新增同名入口，页面为 pages/discover/index。网页使用 atelier.html，沿用奶油、浅粉与鼠尾草绿配色。填写窗口每步最多四项，长详情分页阅读。

- 娃娃名片关联自己的私有档案，填写品牌、准确型号、版本、风格与故事，另选一张公开封面。公开名片不带出原始四视图或私有尺寸；可编辑或关闭公开。同娃体匹配以品牌、型号、版本相同为依据，也提供风格匹配和关注。
- 穿搭卡区分实物与 AI 设计稿，支持型号、品牌、风格、内容类型筛选、关注流、收藏、衣服作者与穿脱/实穿反馈。只有作者主动开放参考时，其他玩家才能把照片作为自己娃娃的服装参考。实际生成仍走现有额度与接口。衣柜内可直接分享生成结果。
- 手作工作室填写介绍、风格、熟悉娃体、价格区间、档期、接单/排期/暂休状态，选择自己的动态组成作品集，展示完成需求后的四项评价。
- 衣柜内「找作者做这套衣服」携带设计记录进入作者选择。定制需求保存提交时的实测尺寸、档案备注、补充头围/领围/手围/足长、特殊体说明、预算、期望日期、面料、穿脱、必须保留与可调整细节；设计图片复制到该需求。更新娃娃档案不会覆盖这份快照。
- 需求卡会出现在双方私聊。作者填写报价、材料、尺寸与松量、工期、修改约定；玩家确认当前版本后，按打版→选布→缝制→寄出→玩家确认完成跟进，支持照片和文字记录。完成后可评合身、做工、沟通和交付。平台目前提供咨询与履约记录，报价确认不触发扣款。
- 活动支持主题晒娃、配色投票、同城娃聚、手作交流；可报名、改票、上传作品/进度、结束活动。小群活动仅群成员可读写，退群后无法再打开其活动图片。

后端启动自动迁移 SQLite 表，不需要新的密钥或数据库服务。公开照片、穿搭、定制图、报价、活动和群消息都保存在 DATA_DIR/accounts.sqlite3；私有娃娃档案与原设计仍在 DATA_DIR。正式保存需覆盖整个 DATA_DIR 的持久存储和备份。Render 免费实例的临时目录不会因这次改动变成永久存储。

部署 GitHub main 最新提交后再编译上传小程序。完整验证命令：python -m pytest tests/test_cloud.py tests/test_community.py tests/test_studio.py -q；Node.js 测试为 node --test tests/test_workbench.cjs tests/test_studio.cjs，以及仓库根目录的 node --test mobile/tests/pages.cjs。小程序服务层另有 mobile/tests/social_contract.cjs，可对一次性本地服务做双账号实际 HTTP 联调。
