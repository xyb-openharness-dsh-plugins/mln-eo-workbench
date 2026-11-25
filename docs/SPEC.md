# 小嗜宝 EosiPal · 伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤工作台规格说明书（SPEC v0.1）

- **项目标识**：`@xyb-community/mln-eo-workbench`
- **品牌名称**：小嗜宝 EosiPal（伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤工作台）
- **病种范围**：伴嗜酸粒细胞增多和酪氨酸激酶（TK）基因融合的髓系/淋巴系肿瘤（Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions，简称 MLN-TK；涵盖 `PDGFRA`［如 `FIP1L1::PDGFRA`］、`PDGFRB`、`FGFR1`［8p11 重排］、`JAK2`［如 `PCM1::JAK2`］、`ABL1`［如 `ETV6::ABL1`］、`FLT3` 融合/重排，以及慢性嗜酸粒细胞白血病 CEL-NOS 与特发性高嗜酸粒细胞综合征 HES；NCCN #32）
- **版本与日期**：v0.1.0 · `2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本文档中的所有临床字段、融合基因分型口径、指标分组与治疗事件结构均基于公开指南（NCCN Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions、WHO 第 5 版造血与淋巴组织肿瘤分类、ICC 2022 国际共识分类）与文献整理，尚未经过真实患者访谈与血液科/心内科/眼科/移植科临床医师审校，所有结论须标注「待核实/以主治医生为准」。

---

## 1. 问题、目标用户与最小闭环

### 1.1 目标用户
- **核心用户**：伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤（MLN-TK / CEL / HES）患者本人。
- **次要用户**：获患者授权的家属或照护者（协助记录外周血嗜酸粒细胞绝对值 `AEC`、融合基因定量 `RT-qPCR` 微小残留 `FUSION_MRD_PCT`、嗜酸性心肌炎相关的肌钙蛋白 `HS_CTNI` 与 `NT_PROBNP`、FGFR1 靶向药相关的血清磷 `SERUM_PHOS` 与眼底 OCT 复查、脾大径线 `SPLEEN_BELOW_RIB` 及跨科复诊清单）。

### 1.2 核心痛点与最小闭环
MLN-TK 是一组由特定酪氨酸激酶融合基因（`PDGFRA`、`PDGFRB`、`FGFR1`、`JAK2`、`ABL1`、`FLT3`）驱动的克隆性造血干细胞肿瘤，临床常伴显著嗜酸粒细胞增多及心内膜心肌、肺、皮肤、脾脏与胃肠道等靶器官浸润。不同融合亚型的治疗策略截然不同（如 `FIP1L1::PDGFRA` 对低剂量伊马替尼极度敏感，而 `FGFR1` 8p11 重排常呈侵袭性病程，需使用佩米替尼 Pemigatinib 等 FGFR 抑制剂并尽快桥接异基因造血干细胞移植），患者在血液科、心内科、眼科与移植科跨科随访时面临：
1. **血液学计数与分子融合残留分散**：外周血嗜酸粒细胞绝对值（`AEC`）往往在启动靶向药或激素后数天内迅速下降，但骨髓/外周血融合基因定量（`FUSION_MRD_PCT`，如 `FIP1L1::PDGFRA` 或 `FGFR1` 转录本水平）与脾脏回缩（`SPLEEN_BELOW_RIB`）、血小板（`PLT`）变化跨越数月至数年，分散在不同报告单中难以同图对照；
2. **嗜酸性心肌损伤与前两周泼尼松护心关键窗缺乏结构化记录**：伴心肌受累（Loeffler 心内膜炎/嗜酸性心肌炎）患者在首次启动伊马替尼等 TKI 时，需密切监测高敏肌钙蛋白 I（`HS_CTNI`）、`NT_PROBNP` 与左室射血分数，并记录前两周预防性联合糖皮质激素（泼尼松）护心过程；
3. **FGFR1 抑制剂高磷血症与眼底毒性管理繁琐**：接受佩米替尼（Pemigatinib）等 FGFR1 抑制剂患者需定期监测血清磷（`SERUM_PHOS`）、低磷饮食/降磷药依从性及眼科 OCT（防范浆液性视网膜脱离），同时统筹 HLA 配型与异基因造血干细胞移植（allo-HSCT）桥接节点。

**最小闭环**：
`选择本地资料目录 → 录入/核对医生确认的 TK 融合基因亚型（FIP1L1::PDGFRA / PDGFRB / FGFR1 / PCM1::JAK2 / ETV6::ABL1 / FLT3 / CEL-NOS）、FISH/RT-PCR/NGS 报告与靶器官受累原话 → 登记 4 组 8 项核心指标并生成多指标归一化一图秀 → 记录 TKI 靶向（伊马替尼/佩米替尼/芦可替尼/奥雷巴替尼/吉瑞替尼）、前两周泼尼松护心、抗 IL-5 单抗及异基因移植桥接历程 → 基于已确认档案字段检索 17 条活动临床试验（三态+粗筛符合度） → 导出多学科复诊问题清单（严格隔离私密感受）`

---

## 2. 明确不做（边界清单）

1. **不做诊断与病期/急变期自动判定**：工作台只原样保存医生给出的融合基因分型（`FIP1L1::PDGFRA`、`PDGFRB`、`FGFR1`、`PCM1::JAK2`、`ETV6::ABL1`、`FLT3`）、骨髓原始细胞比例、病期（慢性期/髓系或淋系母细胞期）及受累器官原话，不根据 `AEC` 或 `FUSION_MRD_PCT` 自动推导分型或提示「急变/复发」。
2. **不做预后预测与疗效推荐**：不出现「预后好/差」「恶性程度高」「推荐方案」「首选药物」「治愈率/生存期」等判读或推荐文案。
3. **不做临床试验入组资格判定**：试验匹配仅输出三态对照（`匹配` / `不匹配` / `待确认（需核）`）与展示层粗筛符合度（`pct`，可对照项 `< 2` 时为 `null`；健康人群专收或预防性疫苗硬性排除 `pct: 0`），并固定声明「不是入组资格，以官方登记页与研究医生确认为准」；严禁落库 `eligible` 列或 `match_score` 综合分。
4. **不做 TKI 减停药、泼尼松撤药或降磷药调量指导**：伊马替尼维持剂量调整、佩米替尼因高磷血症或视网膜不良反应的休药调量及糖皮质激素减量必须由血液科/心内科/眼科专科医师决定，工作台仅做客观记录。
5. **不上传私密记录**：私密感受与情绪日记严格隔离在本地私密空间，不参与 AI 对话上下文默认注入，也不进入复诊导出清单。

---

## 3. 架构方案与布局 ADR

- **宿主模式**：DSH Desktop `business-first` 布局，业务区默认占宽 `65%`（`businessWidth: 0.65`），右侧为 DSH 原生 AI 对话面板（默认 `35%`，可调范围 `25%–45%`）。
- **本机优先（Local-First）**：所有患者档案、指标时序、治疗事件、护心与降磷/眼底专护日志、收藏试验与复诊清单均存储于用户选定的本机资料目录（SQLite / JSON），离线可用。
- **随包界面与静态路由**：构建产物随包发布于 `public/`，`lib/client.js` 通过 `UI_ENTRY` 以 iframe 挂载完整工作台界面，`dsh/index.js` 注册 API 路由与 UI 静态前缀路由。
- **DSH 原生 AI 对话入口与面板**：全局顶栏提供「AI 对话 / 打开 AI 对话」入口；`src/client.js` 直接挂载原生 `conversation` 节点并支持独立隐藏/重开且不丢失当前表单、筛选或滚动状态；CustomFrame 形态下使用宿主分隔器调宽，不自制假聊天窗冒充原生 Agent。

---

## 4. 功能范围（9 大一级菜单 · 26 条叶子路由）

| 一级菜单 | 叶子路由（共 26 条） | 核心职责 |
|---|---|---|
| 1. 总览 | 首页总览、疾病概要（整页四段） | 关键指标卡片、近期事件、复诊倒计时、四段合规疾病概要 |
| 2. 档案与融合分型 | 基本档案、TK 融合基因与核型、靶器官受累与医生原话 | `FIP1L1::PDGFRA`/`PDGFRB`/`FGFR1`/`JAK2`/`ABL1`/`FLT3`、4q12 隐匿缺失 FISH、慢性期/母细胞期与心脏/肺/脾/皮肤受累原话 |
| 3. 指标与一图秀 | 4 组 8 项指标录入、一图秀趋势、骨髓与心超/OCT 报告归档 | `AEC` / `FUSION_MRD_PCT` / `HS_CTNI` / `NT_PROBNP` / `SERUM_PHOS` / `SPLEEN_BELOW_RIB` / `PLT` / `MLN_ORGAN_SYMPTOM` 归一化联动 |
| 4. 治疗历程 | TKI 与激酶靶向治疗、糖皮质激素护心与生物制剂、异基因移植桥接与支持治疗 | 伊马替尼/佩米替尼/芦可替尼/奥雷巴替尼/达沙替尼、前两周泼尼松护心、美泊利珠/本瑞利珠单抗及 allo-HSCT 评估记录 |
| 5. 护心与靶向专护 | 心肌受累与激素护心日志、高磷血症与眼底 OCT 监测、血栓防范与症状自评 | `HS_CTNI`/`NT_PROBNP` 与心超 LVEF 随访、佩米替尼期血磷/低磷饮食与眼科 OCT 记录、胸闷/皮疹/视物模糊记录 |
| 6. 临床试验 | 试验建档核对、活动试验检索与三态匹配、已收藏试验 | 对接 `research/mln-eo/` 17 条真实活动快照（2026-11-25），三态对照 + 评分方块 + 收藏 |
| 7. 复诊准备 | 复诊问题清单、病历摘要导出、私密感受（隔离区） | 按血液科/心内科/眼科与移植科多学科复诊整理问题；私密感受默认隔离不导出 |
| 8. 资料与中心 | 本地资料目录、检查报告导入、医院与多学科通讯录 | 本地目录切换与健康状态、FISH/RT-qPCR/心脏 MRI/眼底 OCT 报告结构化核对 |
| 9. 设置 | 工作台设置、临床参考包状态、数据备份与清理 | 数据目录路径、快照版本/日期展示、导出备份与 Demo 清理 |

---

## 5. 核心指标体系（4 组 8 项）

| 分组 | 指标键 / 名称 | 单位 / 范围 | 说明（仅记录客观值或自评，不做诊断） |
|---|---|---|---|
| 嗜酸细胞与分子微小残留组 | `AEC`（外周血嗜酸粒细胞绝对值） | ×10⁹/L（如 0.05–25.00） | 血常规嗜酸粒细胞绝对计数，追踪血液学缓解轨迹 |
| 嗜酸细胞与分子微小残留组 | `FUSION_MRD_PCT`（TK 融合基因定量 RT-qPCR） | %（如 0.000–100.0%） | 骨髓或外周血 `FIP1L1::PDGFRA`、`FGFR1` 等融合转录本定量百分比，评估分子学深度缓解 |
| 嗜酸性心肌受累与护心组 | `HS_CTNI`（高敏心肌肌钙蛋白 I） | ng/L | 监测嗜酸性心内膜心肌浸润及 TKI 启动初期心肌细胞溶解反应的核心指标 |
| 嗜酸性心肌受累与护心组 | `NT_PROBNP`（N 末端 B 型利钠肽原） | pg/mL | 评估心室壁张力与心功能负荷的客观生化指标 |
| 靶向代谢与髓外造血组 | `SERUM_PHOS`（血清无机磷） | mmol/L | 佩米替尼（Pemigatinib）等 FGFR1 抑制剂治疗期间监测高磷血症的必查电解质指标 |
| 靶向代谢与髓外造血组 | `SPLEEN_BELOW_RIB`（肋下脾脏径线） | cm | 腹部超声或体格检查记录的肋缘下脾脏延伸长度，反映髓外造血与脾大回缩情况 |
| 靶向代谢与髓外造血组 | `PLT`（血小板计数） | ×10⁹/L | 监测骨髓造血恢复、伴发血小板减少或 TKI 血液学毒性的常规指标 |
| 器官症状与生活质量自评组 | `MLN_ORGAN_SYMPTOM`（器官受累与靶向症状综合自评） | 0–10 分（NRS 离散节点） | 患者对胸闷心悸、皮疹瘙痒、盗汗乏力及视物模糊程度的综合自评（一图秀离散节点呈现） |

---

## 6. 外部信息与临床试验数据合同

- **临床试验快照**：`research/mln-eo/` 四件套（`manifest.json`, `trials.jsonl`, `trials.sqlite`, `SUMMARY.md`）及 `research/trials-snapshot.json`。
- **抓取来源与时点**：ClinicalTrials.gov API v2，快照日期 `2026-11-25`，检索式 5 组（`Myeloid/Lymphoid Neoplasms with Eosinophilia`、`Hypereosinophilic Syndrome`、`Chronic Eosinophilic Leukemia`、`FIP1L1-PDGFRA`、`FGFR1 Rearrangement`），仅保留活动 4 态（`RECRUITING` / `NOT_YET_RECRUITING` / `ACTIVE_NOT_RECRUITING` / `ENROLLING_BY_INVITATION`），排除健康受试者专收、预防性疫苗及单纯局部过敏性哮喘/鼻息肉研究，有效入库 **17 条**（含中国/港澳台研究中心 **4 条**）。
- **核实边界**：静态快照固定标注「未核实（静态快照 2026-11-25）」，任何字段冲突、过期或状态变更均以 ClinicalTrials.gov 官方页面及主治医生核实为准。

---

## 7. 疾病概要唯一源与固定出口句登记

- 疾病概要内容唯一源为 `prototypes/v0.1/primer-data.js` 与 `public/primer-data.js`（四段固定 ID：`definition` / `evidence` / `landscape` / `trend`，四段均附可核查 `sources`）。
- 本病种属于肿瘤病种，治疗全景（`landscape`）末条固定出口句登记采用肿瘤标准句：
  > 以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。

---

## 8. 验收与发布基线

- **自动化门禁**：`check-frontend-syntax.mjs`、`check-css-classes.mjs`（未定义类 ≤ 2）、`check-trial-snapshot.mjs`、`check-trial-chain.mjs`、`check-trial-matching.mjs`、`check-conformance.mjs`、`check-wording.mjs`、`check-derivative-leftovers.mjs`、`check-placeholder-free.mjs` 全绿。
- **浏览器探针**：`probe-mln-eo-m2.mjs`、`probe-disease-primer.mjs`、`probe-page-view.mjs` 全绿。
- **视觉截图与打包**：产出 10 张 `docs/shots/v0.1/` 截图并在 `README.md` 展示，`npm pack` 生成 `xyb-community-mln-eo-workbench-0.1.0.tgz`。
