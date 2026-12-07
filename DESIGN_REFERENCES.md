# 设计参考

核查日期：2026-12-08。Star 数来自 GitHub 页面/API 当日显示，会随时间变化。这里只记录界面、文档和维护实践；本仓库没有复制下列项目的代码、图片或示例数据。

| 项目 | Stars | GitHub 许可 | 最近推送（UTC） | 本项目参考点 |
| --- | ---: | --- | --- | --- |
| [TradingView Lightweight Charts](https://github.com/tradingview/lightweight-charts) | 18,160 | Apache-2.0 | 2026-12-07 | 高密度金融图表上的交互控制与图表说明；本仓库继续使用已声明的 npm 依赖并保留署名，不复制其实现。 |
| [backtesting.py](https://github.com/kernc/backtesting.py) | 9,372 | AGPL-3.0 | 2026-08-05 | 通过专门文档、变更日志、贡献指南和 Issues 解释回测假设与边界。本仓库只借鉴说明方式，不复用代码；AGPL 许可不适用于本项目源码。 |

## 已落实

- 页面明确区分 DEMO 合成数据和 Futu 实时连接；缺少数据时显示原因，不把回放写成真实交易结果。
- README 提供安装、页面用途、实时授权、数据隔离、备份和测试入口；策略与行情来源拆成可独立核对的文档。
- 本轮新增按实际改动维护的 `CHANGELOG.md` 和贡献检查步骤，并用临时数据库做 API/规则测试。
