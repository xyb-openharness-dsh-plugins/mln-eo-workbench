# 小嗜宝 EosiPal · 伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤工作台（MLN-TK · NCCN #32）

> 本机优先 · 仅整理不解读 · 私密三出口隔离（`is_private=1` 严禁进入看板摘要 / 复诊导出 / AI 对话上下文）
> 当前版本：`v0.1.0` · **0 患者访谈 · 0 临床审核** · 所有示例均为虚构合成资料，仅供个人随访记录与复诊沟通准备，不作诊断、不推算分期、不推荐处方用药。

## 疾病概要

### 1. 定义
伴嗜酸粒细胞增多和酪氨酸激酶（TK）基因融合的髓系/淋巴系肿瘤（MLN-TK，ICD-10: D47.5 / C96.9）是一组由特定酪氨酸激酶基因重排驱动的罕见克隆性血液系统肿瘤，涵盖 `PDGFRA`（常见 4q12 隐匿缺失所致 `FIP1L1::PDGFRA`）、`PDGFRB`（5q32）、`FGFR1`（8p11）、`JAK2`（9p24）、`FLT3`（13q12）及 `ETV6::ABL1` 等亚型。持续外周血嗜酸粒细胞升高（`AEC ≥1.5×10⁹/L`）可累及心内膜心肌、肺、脾、皮肤及中枢神经系统。

### 2. 医学资料规范和指南情况
- **NCCN Clinical Practice Guidelines in Oncology**：*Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions*（NCCN #32，官方目录入口，需自行注册阅读原件）。
- **WHO 5th / ICC 2022**：髓系/淋巴系肿瘤分子实体分类共识口径（用于规范融合基因与骨髓原话字段，工作台绝不推算分型）。
- **NCI CTCAE v5.0**：高磷血症、视网膜色素上皮脱离（RPED）、心肌损伤、血小板减少与呼吸困难等不良事件对照。
- **ClinicalTrials.gov API v2 离线快照（`2026-11-25`）**：实采去重入库 **17 条**活动研究（含中国/港澳台研究中心 **4 条**），登记状态一律标注「未核实」，不是入组资格。

### 3. 目前治疗全景概要
- **PDGFRA / PDGFRB 融合路径**：以低剂量甲磺酸伊马替尼（如 100mg qd）为核心靶向路径；若基线存在心肌肌钙蛋白升高或心内膜心肌受累，指南强调启治前 1–2 周联用糖皮质激素（如泼尼松）护心预处理。
- **FGFR1（8p11）重排路径**：佩米替尼（Pemigatinib）靶向治疗常用于降负荷并桥接异基因造血干细胞移植（allo-HSCT），随访期重点监测高磷血症（低磷饮食 + 司维拉姆等降磷药）与眼科黄斑 OCT（筛查 RPED）。
- **4 组 8 项核心指标**：`AEC`、`FUSION_MRD_PCT`、`HS_CTNI`、`NT_PROBNP`、`SERUM_PHOS`、`SPLEEN_BELOW_RIB`、`PLT`、`MLN_ORGAN_SYMPTOM`（离散节点不连线）。
- 以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体方案与调整需要问你的主诊医生。

### 4. 发展趋势
临床研究持续探索新一代多靶点 TKI（如奥雷巴替尼治疗 FGFR1 重排 `NCT05521204`）、IL-5 CAR-T（`NCT07257640`）以及抗 IL-5/IL-5R 单抗（本瑞利珠单抗、Depemokimab）在嗜酸相关血液病中的应用；多学科协作（血液科、心内科、眼科、营养与移植团队）有助于长期保护靶器官功能。

---

## 界面实渲截图墙（`docs/shots/v0.1/` · 1280×860 2x）

| 01 看板总览（档案 A · FIP1L1::PDGFRA 护心随访） | 02 4 组 8 项 194px 3D 翻转指标卡（档案 B · FGFR1） |
|---|---|
| ![01 看板总览](docs/shots/v0.1/01-dashboard-overview.png) | ![02 3D 翻转指标卡](docs/shots/v0.1/02-metrics-cards-flip.png) |

| 03 多指标病情一图秀（平滑曲线 + 泳道 + 离散节点） | 04 治疗历程与 MLN-TK 专科新增治疗弹窗 |
|---|---|
| ![03 一图秀](docs/shots/v0.1/03-timeline-chart.png) | ![04 治疗弹窗](docs/shots/v0.1/04-treatment-dialog.png) |

| 05 TK 基因融合、FISH/RT-PCR 与骨髓原话 | 06 专护：佩米替尼高磷血症与眼底 OCT 安全随访 |
|---|---|
| ![05 基因融合原话](docs/shots/v0.1/05-mln-fusion-genetics.png) | ![06 高磷与眼底 OCT](docs/shots/v0.1/06-care-fgfr-phos-eye.png) |

| 07 临床试验三要素 + 35 号评分方块（含中国中心） | 08 资料库与报告原文（整页视图 PageView） |
|---|---|
| ![07 临床试验匹配](docs/shots/v0.1/07-trials-match.png) | ![08 资料与报告](docs/shots/v0.1/08-records-docs.png) |

| 09 私密记录隔离区（三出口代码级隔离） | 10 36 号疾病概要抽屉（四段 + 权威来源） |
|---|---|
| ![09 私密记录区](docs/shots/v0.1/09-visits-private.png) | ![10 疾病概要](docs/shots/v0.1/10-disease-primer.png) |

---

## 快速命令（Node >= 22）

```bash
npm run build            # 生成 lib/version.js、lib/client.js 并定点移植 public/
npm run check            # 语法 + CSS 覆盖 + 全量静态门禁 + 17 项单测
npm run audit            # 规范一致性审计
node scripts/probe-mln-eo-m2.mjs
npm pack                 # 打包 xyb-community-mln-eo-workbench-0.1.0.tgz
```
