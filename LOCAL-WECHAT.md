# 娃衣小筑 Windows 本机联调

## 启动与数据

在仓库根目录运行以下 PowerShell 命令。已有 Python 3.12 虚拟环境时，直接用其中的 `python.exe` 执行后两行。

```powershell
py -3.12 -m venv .venv-local
.\.venv-local\Scripts\python.exe -m pip install -r dollfit/requirements.txt
.\.venv-local\Scripts\python.exe tools/local-wechat.py start
.\.venv-local\Scripts\python.exe tools/local-wechat.py status
```

`start` 会按分片校验并恢复测量模型，通过 `/healthz` 和 `/api/bootstrap` 后返回。用同一个 Python 执行 `tools/local-wechat.py stop`、`restart`、`backup` 或 `update`。数据默认放在 `E:\娃衣小筑数据`，可通过 `DOLLFIT_LOCAL_DATA_DIR` 或 `--data-dir` 指向另一个专用目录。助手本机已建好的 Python 环境位于独立联调副本的上一级 `venv\Scripts\python.exe`。

| 位置 | 内容 |
| --- | --- |
| `accounts.sqlite3` | 账号密码哈希、会话、社区、商城、小镇和家具布局 |
| `profiles\`、`reports\wardrobe\` | 娃娃档案、原始照片、试穿结果 |
| 其他业务子目录 | 小镇头像、社区媒体、商品图片等，备份时一起复制 |
| `.local-testing\` | 本机密钥、启停状态、维护与服务日志、备份 |

本机测试注册密码为 6–10 个字符，免邀请码。用「我的 → 娃娃档案」注册和登录，换账号时先退出再用第二个账号登录。本机开发者工具中的所有业务用同一个 API 地址 `http://127.0.0.1:10000/`。在微信开发者工具导入 `mobile/wechat`，使用现有 AppID，编译后在 Network 面板检查 `/api/bootstrap`。本机开发使用的域名检查设置放在开发者工具的本机项目设置。导入四视图可以验证衣柜存取。合聚确有可用密钥时，把 `HEJU_API_KEY` 写入 `.local-testing\settings.json` 中的同名字符串属性，重启后再单独验收付费生成。

## GitHub 协作与版本发布

- 团队联调分支为 `local-wechat-testing`。从该分支创建个人分支，前后端改动都提交到同一仓库，建 PR 合入 `local-wechat-testing`。前端和后端均以 Git 提交编号记录版本。同一人修改接口时，在同一个 PR 提交前后端改动。
- 后端运行电脑从 GitHub 主动更新。第一次可在干净的联调副本运行 `git fetch origin local-wechat-testing`，确认待更新提交后执行 `tools/local-wechat.py update --after-fetch`。平常执行 `tools/local-wechat.py update`，或用 Windows 任务计划定时调用同一条命令。任务的工作目录设为联调仓库根目录，程序设为这个项目现用虚拟环境的绝对 `python.exe` 路径，参数为 `tools/local-wechat.py update`。更新仅接受约定分支的快进，工作区有未提交改动会停止。先停服务并做全量数据一致性备份，再更新代码并启动，新版未通过启动检查时恢复上一提交及对应数据。检查 `.local-testing\maintenance.log` 和 `server.log`。
- 前端上传者拉取联调分支合并后的同一提交，在开发者工具打开 `mobile/wechat`，使用现有 AppID 上传开发版。上传备注记录 Git 短提交号。微信小程序后台由有版本管理权限的成员将对应开发版本选为体验版，再用体验者账号扫码确认可见。手机不能用开发电脑的 `127.0.0.1`。体验版连哪里由 `mobile/wechat/services/api-environment.js` 的 `RELEASE_API_URL` 决定。现有远程配置仍用于体验及正式版，改用学校服务器时把它切到有权访问、符合微信服务器域名要求的 HTTPS API。先完成真机访问验收再将体验版用于团队联调。
- 备份保存在数据目录的 `.local-testing\backups\`，每次实际更新完整保留一份。手动恢复时先停服务，选取带 `snapshot.json` 的备份，执行 `tools/local-wechat.py restore --snapshot <完整路径>`，再用匹配的代码版本启动。恢复前的数据会留在同一个控制目录中。备份在同一硬盘，另存异地副本才覆盖硬盘损坏。SQLite 备份使用在线备份接口复制 WAL 中已提交的数据。参考[SQLite 官方备份说明](https://sqlite.org/backup.html)及[微信官方代码上传工具](https://github.com/wechat-miniprogram/miniprogram-ci-dist)。

## 迁移到学校服务器

部署同一提交和依赖，用现有 `python -m deployment.start` 入口。停止本机写入后用一致性备份复制业务数据到服务器，将 `DATA_DIR` 指向复制后的目录。正式使用时配置服务账号密钥和 HTTPS 的 `APP_URL`，注册使用目标环境自己的邀请码配置。本机简化注册只在明确启用测试模式且绑定回环地址时有效。学校服务器或网关能否让校外手机访问，由学校的网络开放范围决定。需要让原测试会话继续可用时，通过安全渠道保持 `APP_SECRET` 一致。

## 验收入口

用测试环境的 Python 运行 `tools/check-local-wechat.py`。它会新建两个合成测试账号和图片，验证密码边界、档案、社区、商城接口、小镇互访、家具保存以及衣柜，并实际重启本机进程后检查 E 盘数据。测试图不会触发合聚生图。
