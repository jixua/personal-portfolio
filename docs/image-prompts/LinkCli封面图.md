# LinkCli封面图 · 生图脚本
> 一句话:把分散的 MCP 服务画成汇入可信交通枢纽的支线，经过版本、审核与健康闸门后从一个统一入口服务 Agent，同时在旁侧沉淀可追溯的调用事实与 Query 线索。
> **控字:每个节点框只写标题 + 一句话,规则与数字放进少数旁注小框,整图多留白、克制文字,不要把规则逐条画进框里。**

## 画面主线(布局,松散手绘、避免规整分栏)
最醒目的是中央一座圆形“可信 MCP 枢纽”，像手绘铁路转盘与安全闸门的结合体，多条来自不同项目服务的弯曲支线在这里汇聚，经过版本票据、审核印章和健康信号灯后，只从一个出口连向外部 Agent。主调用路径下方伴随一条较细的影子轨道，把每次调用写入事实账本，再把同一轮的并行调用编成可回看的线团，最后散开成 Query 类别与 Skill 种子。各对象错落留白，路径像河道与铁路线一样自然分叉，粗细不一、走向各异；避免等宽泳道、网格对齐、统一图标卡那种流程图/仪表盘观感。

## 要画的节点(随手勾的小框,各一句话)
- 项目服务群:多个标准 MCP 服务沿不同支线进入平台。
- 工具发现台:自动读取服务公开的工具能力与结构。
- 版本票夹:每次变更形成一张不可覆盖的候选票据。
- 审核印章:风险变化先经过人与规则共同检查。
- 健康信号灯:只有已批准且探活成功的版本可以放行。
- 统一 MCP 出口:外部 Agent 使用一个凭据访问可用工具。
- 调用事实账本:业务调用前先留下可靠起点，完成后补齐结果。
- 轮次线团:按真实时间与并行关系还原一轮调用链。
- Query 种子园:完整轮次沉淀为类别、场景与后续 Skill 候选。

## 旁注卡(画成侧边小框,2–3 个)
- 审核通过不等于发布，首次探活成功才切换生效版本。
- 采集失败时不冒险调用，下游业务工具始终只调用一次。
- 工具执行成功不等于 Agent 回答正确，统计维度彼此分离。

## 箭头与分支(4 种语义 → 做图例)
- 青绿色粗曲线 = 已发布工具的主调用路径。
- 铅笔灰细线 = 服务发现、版本与审核准备路径。
- 蓝色虚线 = 调用事实、轮次归集与分析旁路。
- 珊瑚色折返线 = 暂停、失败、重试或死信。

## 关键标注(精选,贴节点旁)
- 1 个标准 MCP 入口。
- 2 道发布闸门:审核通过 + 首次探活成功。
- 1 次业务调用，不自动重试副作用。
- 3 层事实:单次调用、用户轮次、Query 类别。
- 90 天调用明细默认保留期。
- 5 分钟一批的离线 Query 分析节奏。

## 视觉隐喻 / 图标(只点缀关键几处)
中央枢纽使用铁路转盘、圆形闸门和单一出口组合；版本旁放不可覆盖的票根，审核处放印章，健康处放信号灯；调用事实画成沿主路同步书写的账本，轮次画成几条并行线被线圈温和束在一起，Query 类别最终长出小型 Skill 嫩芽。其余节点只用随手勾的小框与符号，不套统一图标网格。

---

<!-- UNIFIED-STYLE -->
## 统一视觉风格

```text
Professional visual thinking illustration.

Hand-drawn sketchnote style.

Visual metaphor driven.

Whiteboard storytelling aesthetic.

Minimalist editorial infographic.

Organic curved paths.

Hand-drawn arrows.

Simple symbolic icons.

Soft watercolor circles.

Pencil sketch outlines.

Large whitespace.

Human-centered design.

Complex concepts explained through visual storytelling.

Inspired by IDEO workshops, Miro boards, facilitation graphics and design thinking sketches.

Not a dashboard.
Not a flowchart.
Not a SaaS UI.

Elegant.
Creative.
Minimal.
Professional.

Behance showcase quality.
8K.
```
