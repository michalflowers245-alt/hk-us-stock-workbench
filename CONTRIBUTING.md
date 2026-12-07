# 贡献指南

本仓库是本机单用户、只读研究工作台。改动必须维持 DEMO 历史研究与 Futu 实时报价隔离，并清楚显示数据来源、模式与验证范围。

## 开始前

1. 阅读 [`README.md`](README.md)、[`docs/strategy.md`](docs/strategy.md)、[`docs/data-sources.md`](docs/data-sources.md) 和 [`LICENSE-SCOPE.md`](LICENSE-SCOPE.md)。
2. 不提交 `.env`、OAuth 客户端/PKCE 文件、令牌、钥匙串数据、SQLite、缓存、日志或个人账户资料。
3. 新增测试使用临时 SQLite 数据库和合成样例，不对真实账户、真实订单或用户数据库发起写入。

## 本地检查

```bash
uv sync --python 3.12
npm ci
uv run pytest
npm run build
```

Playwright 端到端测试应连接一次性测试实例，不要直接操作个人常驻工作台或其数据库。修改行情连接器时，使用模拟响应测试授权、权限拒绝、断线重连与时间戳；没有真实账户授权时不要宣称实时行情已验收。

## 提交与反馈

提交信息说明变更目的和影响范围。缺陷报告请附复现步骤、数据模式、版本和脱敏日志；不要上传凭据、数据库或财务记录。通过 [GitHub Issues](https://github.com/michalflowers245-alt/hk-us-stock-workbench/issues) 反馈。
