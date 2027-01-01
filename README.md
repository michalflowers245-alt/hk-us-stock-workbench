# 港美股日终研究工作台

[打开在线演示](https://michalflowers245-alt.github.io/workbench/?project=hk-us-stock-workbench) · [全部工作台](https://michalflowers245-alt.github.io/workbench/) · [个人主页](https://michalflowers245-alt.github.io/)

**模拟行情**　选择时间段，比较模拟标的的起点、终点与区间变化。这里没有实时行情或交易功能。 公开网页只演示这一环节，使用虚构材料。完整工作台的运行方法见下文。

本机单用户、只读研究。包含港股/美股 DEMO 日终研究，以及一个独立的富途实时行情接入页：恒生指数、恒生科技、恒生中国企业指数、腾讯、阿里、小米、美团。真实报价与合成回放分开存储和标记。

> 机会池、日K、信号和历史回放仍是 DEMO 合成数据，不代表真实行情或真实收益。实时行情页可通过富途 OAuth 单独连接官方报价 API，只申请 `quote:read`；不接入交易、不接受订单、不公开监听。尚未完成本人授权前，实时页不会显示真实报价。

## macOS 快速开始

前置条件：Python 3.12、Node.js 20.19+ 或 22.12+、npm、uv。首次双击 **设置环境.command** 安装锁定依赖并构建。之后双击 **启动港美股工作台.command**，浏览器会打开 `http://127.0.0.1:8740`，同时将工作台加入当前 macOS 用户的登录自启，并在接电时通过 `caffeinate -s` 阻止闲置睡眠。launchd 每分钟检查并在服务退出后重新拉起。双击 **停止港美股工作台.command** 会停止工作台并移除自启与防闲置睡眠任务。Mac 关机、合盖睡眠、断网或用户退出登录时仍无法采集；这是本机免费方案的运行边界。

也可在终端手动运行：

```bash
uv sync --python 3.12
npm ci
npm run build
.venv/bin/python ops/local_runtime.py start
```

打开 [http://127.0.0.1:8740](http://127.0.0.1:8740)。停止：

```bash
.venv/bin/python ops/local_runtime.py stop
```

macOS 登录自启与电源状态：

```bash
.venv/bin/python ops/macos_autostart.py install
.venv/bin/python ops/macos_autostart.py status
.venv/bin/python ops/macos_autostart.py stop
```

## Windows

安装 Python 3.12、Node.js 20.19+ 或 22.12+、npm 和 uv。使用 PowerShell 在项目根目录运行：

```powershell
uv sync --python 3.12
npm ci
npm run build
uv run uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8740
```

打开 `http://127.0.0.1:8740`；按 `Ctrl+C` 停止服务。仅监听回环地址，不要改为 `0.0.0.0`。

## 页面与数据

- **市场全景：** 港美两市分别显示最近完整交易日、预期交易日、计算时间、数据覆盖和规则观察。
- **机会池：** 按市场切换，可搜索、排序、筛选和打开个股；支持导出带 DEMO 来源和规则版本的 CSV；白名单是 30 个合成样本。
- **个股分析：** 最多 500 根合成日K、成交量、MA5/13/21/34/55、规则标记与逐条理由；日期回放截止后不会读取未来K线。支持深浅主题及主题记忆。
- **我的自选：** 添加、移除、备注和本机持久化。
- **历史回放：** 单一标的逐日模拟，列出规则信号、下一日开盘执行、费用/滑点假设、资金曲线和最大回撤。
- **实时行情：** 经富途 OAuth 只读授权后，使用 WebSocket 接收报价、REST 补齐当前快照；显示数据源时间与本机接收时间，每个港股交易分钟存一条独立历史快照并可导出 CSV。尚未授权时显示“等待只读授权”。

行情和模拟响应会附上 `data_mode=DEMO`、来源、交易日、计算时间、规则版本、输入指纹、数据修订和数据警告。成交额使用“收盘价×成交量”的合成估算值。涨跌颜色默认港股红涨绿跌、美股绿涨红跌，顶栏可切换。重复刷新在输入未变化时沿用同一快照，不制造重复记录。

交易日历来自 `exchange_calendars` 的 `XHKG` / `XNYS` 会话表，处理各自时区、休市日和半日市，并在 API 返回当地开收盘时间。准确性核对入口见 [`docs/data-sources.md`](docs/data-sources.md)。

策略参数由 [`config/strategy.json`](config/strategy.json) 提供；规则定义、边界与费用假设见 [`docs/strategy.md`](docs/strategy.md)。

## 真实行情授权与运行边界

在实时行情页选择“连接富途行情”，浏览器会转到富途官方授权页面。请只批准 `quote:read`；授权码在本机回调处理，访问/刷新令牌放 macOS 钥匙串，不进入前端、日志或 Git。OAuth 默认刷新令牌期限为 14 天，到期后需要本人重新授权。富途账户实际拿到的市场与指数行情权限，需要连接后逐项验证。

本机版没有云服务器。Mac 保持运行且不睡眠时，服务才会采集；Mac 睡眠或关机时行情会中断，恢复后自动重连并显示历史缺口。此方案不能满足“Mac 关机后全天在线”。行情权限、费用、来源和限制见 [`docs/data-sources.md`](docs/data-sources.md)。

实时行情与 `HKUS_DATA_MODE=DEMO` 下的研究/回放数据相互隔离；不会把真实报价混进合成历史或策略结果。

## 配置与本机数据

- 默认地址：`127.0.0.1:8740`。现有港股工作台使用 `8738`，两者独立。
- 可复制 `.env.example` 为 `.env` 并修改本机端口；监听地址必须保持 `127.0.0.1`，不能设置为 `0.0.0.0`。
- SQLite：`data/market.sqlite3`。运行日志：`data/logs/web.log`。本地 OAuth 客户端/临时 PKCE 状态也已排除在 Git 外；授权令牌由系统钥匙串管理。
- 备份：先停止服务，再复制 `data/market.sqlite3`；恢复时停止服务后替换数据库文件。
- 清空本机数据：停止服务后删除 `data/market.sqlite3` 与 `data/market.sqlite3-wal`、`data/market.sqlite3-shm`，下次启动会重新生成合成库。此操作也会删除已采集的行情历史，执行前先备份。

## 开发和验收

```bash
uv run pytest
npm run build
npm run test:e2e
```

pytest 覆盖指标/信号边界、下一日成交与待执行、未来数据不改写过去、日历半日市、前导零代码、自选去重、快照幂等、CSV 演示标识、跨源写入拦截和公司行动阻断。Playwright 覆盖主题记忆、机会池 CSV 导出、搜索与个股、自选、回放、筛选排序和窄屏溢出。

E2E 会自行启动仅供测试的 DEMO 后端和前端：使用 `127.0.0.1:18740`、`127.0.0.1:5173`，数据库放在系统临时目录，钥匙串使用空后端，退出时删除临时目录；不会复用已运行的工作台。如果 API 测试端口冲突，可运行 `HKUS_E2E_API_PORT=18741 npm run test:e2e`；5173 被占用时测试会直接失败，不会连接现有服务。

本轮具体验收结果与运行边界见 [`docs/验收记录.md`](docs/验收记录.md)。

Windows 首次运行浏览器验收前，执行 `npx playwright install chromium`。

## 状态、反馈与维护

- **项目状态：** 本机单用户研究工作台；港美日终研究与历史回放使用合成 DEMO 数据。Futu 只读连接器已集成，但真实账户授权、每个代码的行情权限和实时接收尚未在本次变更中验收。不要把 DEMO 图表或策略回放当作真实行情或投资表现。
- **隐私：** 本机行情历史和数据库不会随源码发布。报告问题时不要附 `.env`、OAuth 客户端文件、钥匙串内容、数据库或个人财务信息。
- **反馈：** 在 [GitHub Issues](https://github.com/michalflowers245-alt/hk-us-stock-workbench/issues) 提交可复现步骤、应用版本、数据模式及脱敏后的错误信息。
- **贡献：** 开始前请读 [`CONTRIBUTING.md`](CONTRIBUTING.md)，并确认修改不混合 DEMO 与真实报价、不包含凭据或用户数据。
- **维护记录：** 本次差异与验证见 [`CHANGELOG.md`](CHANGELOG.md)；行情权限和数据来源边界见 [`docs/data-sources.md`](docs/data-sources.md)。
- **设计参考：** 同类图表与回测项目及本项目采用的具体借鉴点见 [`DESIGN_REFERENCES.md`](DESIGN_REFERENCES.md)。

项目源码适用 MIT；第三方库按各自许可使用。数据供应商条款和 Lightweight Charts 署名范围见 [`LICENSE-SCOPE.md`](LICENSE-SCOPE.md)。
