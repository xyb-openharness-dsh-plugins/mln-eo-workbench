# 临床参考数据与试验快照说明（CLINICAL-DATA）

- **项目**：小嗜宝 EosiPal · 伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤工作台（MLN-TK / CEL / HES · NCCN #32）
- **快照日期**：`2026-11-25`
- **研究与临床核实声明**：**0 患者访谈 / 0 临床审核**。本文档记录的指南索引、临床指标口径与临床试验快照均来自公开渠道，尚未经血液科/心内科/眼科/移植科临床医师审校，所有数据均为「未核实」静态参考，一切以主治医生及官方登记页为准。

---

## 1. 权威医学规范与指南参考索引（公开目录）

| 机构 | 文件名称 | 版本 / 年份 | 原件获取状态 | 本台用途 |
|---|---|---|---|---|
| NCCN | NCCN Clinical Practice Guidelines in Oncology: Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions | 公开目录条目（#32，涵盖 `PDGFRA`/`PDGFRB`/`FGFR1`/`JAK2`/`ABL1`/`FLT3` 融合及 CEL/HES，具体最新版页码待核） | 未取得完整原件（据公开框架整理） | 融合基因分型范围、靶器官受累评估结构、TKI 靶向与异基因移植类别清单 |
| WHO | WHO Classification of Tumours of Haematopoietic and Lymphoid Tissues（第 5 版：Myeloid/lymphoid neoplasms with eosinophilia and defining gene rearrangement 章节） | 2022 / 2024 第 5 版框架 | 未取得原件（据公开目录整理） | 现行标准分子亚型命名（`PDGFRA`、`PDGFRB`、`FGFR1`、`JAK2`、`FLT3`、`ETV6::ABL1` 及 CEL） |
| ICC | International Consensus Classification (ICC) of Myeloid Neoplasms and Acute Leukemias | 2022 公开共识文献（Blood 发表） | 据公开文献摘要整理 | 4q12 `CHIC2` FISH、8p11 `FGFR1` 重排及母细胞期/慢性期鉴别字段结构 |
| 中华医学会血液学分会 | 中国嗜酸粒细胞增多症诊断与治疗专家共识 | 公开临床文献与诊疗规范 | 公开可查 | 国内血液科联合心内科（嗜酸性心肌受累泼尼松护心）、眼科（FGFR 抑制剂 OCT 随访）与移植科路径背景说明 |

> 说明：未取得原件的指南仅用于字段结构设计与术语命名对齐，不在工作台内引用具体条文、剂量或推荐等级。

---

## 2. 4 组 8 项核心指标临床数据口径

| 分组 | 字段键 | 显示名称 | 常见单位 | 数据来源 | 边界说明 |
|---|---|---|---|---|---|
| 嗜酸细胞与分子微小残留 | `AEC` | 外周血嗜酸粒细胞绝对值 | ×10⁹/L | 血常规五分类检验单 | 原样记录嗜酸粒细胞绝对计数，不自动判定缓解或复发 |
| 嗜酸细胞与分子微小残留 | `FUSION_MRD_PCT` | TK 融合基因定量 (RT-qPCR) | % | 骨髓/外周血融合基因定量报告 | 记录 `FIP1L1::PDGFRA`、`FGFR1` 等转录本定量比例，不自动推导停药时机 |
| 嗜酸性心肌受累与护心 | `HS_CTNI` | 高敏心肌肌钙蛋白 I (hs-cTnI) | ng/L | 心肌损伤标志物检验单 | 监测嗜酸性心肌炎与 TKI 启动初期心肌反应，异常时仅提醒联系医生 |
| 嗜酸性心肌受累与护心 | `NT_PROBNP` | N 末端 B 型利钠肽原 (NT-proBNP) | pg/mL | 心功能生化检验单 | 记录心室负荷客观数值与实验室参考上限 |
| 靶向代谢与髓外造血 | `SERUM_PHOS` | 血清无机磷 | mmol/L | 血清电解质生化检验单 | 佩米替尼（Pemigatinib）等 FGFR1 抑制剂期间高磷血症必查项，不做调药建议 |
| 靶向代谢与髓外造血 | `SPLEEN_BELOW_RIB` | 肋下脾脏径线 | cm | 腹部超声或门诊查体记录 | 记录肋缘下脾脏延伸厘米数，辅助回顾髓外造血负荷变化 |
| 靶向代谢与髓外造血 | `PLT` | 血小板计数 (PLT) | ×10⁹/L | 血常规检验单 | 常规骨髓造血功能与 TKI 血液学安全性随访项 |
| 器官症状与生活质量自评 | `MLN_ORGAN_SYMPTOM` | 器官受累与靶向症状综合自评 | 0–10 分（离散节点） | 患者每日/每次自评 | 胸闷心悸、皮疹瘙痒、盗汗乏力与视物模糊综合自评（一图秀离散节点呈现） |

---

## 3. 临床试验快照实测报告（M4 · 2026-11-25）

### 3.1 抓取方法与产出物
- **抓取脚本**：[fetch-mln-eo-trials-2026.mjs](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/scripts/fetch-mln-eo-trials-2026.mjs)
- **数据源**：ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）
- **快照日期**：`2026-11-25`
- **活动状态过滤**：`RECRUITING`、`NOT_YET_RECRUITING`、`ACTIVE_NOT_RECRUITING`、`ENROLLING_BY_INVITATION`
- **排除规则**：排除健康受试者专收、预防性疫苗、非本病种核心适应症及单纯局部过敏性哮喘/鼻息肉研究。
- **产出文件**：
  - [manifest.json](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/research/mln-eo/manifest.json)（SHA-256 校验清单与统计元数据）
  - [trials.jsonl](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/research/mln-eo/trials.jsonl)（17 条标准化 JSONL 记录）
  - [trials.sqlite](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/research/mln-eo/trials.sqlite)（`trials` 表 17 行 + `source_statuses` 表 5 行，已通过 `node scripts/check-trial-snapshot.mjs .` 校验）
  - [SUMMARY.md](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/research/mln-eo/SUMMARY.md)（统计汇总）
  - [trials-snapshot.json](file:///Users/qinxiaoqiang/Downloads/mln-eo-workbench/research/trials-snapshot.json)（前端/后端直接读取的离线聚合包）

### 3.2 实测统计数据（共 17 条活动研究）
- **检索式召回**：
  - `Myeloid/Lymphoid Neoplasms with Eosinophilia`：4 条
  - `Hypereosinophilic Syndrome`：35 条
  - `Chronic Eosinophilic Leukemia`：10 条
  - `FIP1L1-PDGFRA`：1 条
  - `FGFR1 Rearrangement`：3 条
  - 合并去重后活动研究 46 条 → 过滤排除 29 条 → **有效入库 17 条**。
- **招募状态**：`RECRUITING` 10 条 / `ACTIVE_NOT_RECRUITING` 6 条 / `NOT_YET_RECRUITING` 1 条。
- **研究类型**：干预性（`INTERVENTIONAL`）10 条 / 观察性（`OBSERVATIONAL`）7 条。
- **临床分期（可跨多期）**：`NA` 8 条 / `PHASE2` 5 条 / `PHASE3` 3 条 / `PHASE1` 2 条。
- **亚型覆盖（关键词粗标）**：HES(高嗜酸粒细胞综合征) 11 条 / CEL(慢性嗜酸粒细胞白血病) 4 条 / `PDGFRA` 融合 3 条 / `PDGFRB` 重排 2 条 / `FGFR1` 重排(8p11) 2 条 / MLN-TK 2 条 / `JAK2/ABL1/FLT3` 融合 1 条。
- **通路/靶点标签（关键词粗标）**：`PDGFRA/PDGFRB与TKI(伊马替尼/奥雷巴替尼等)` 5 条 / `抗IL-5/IL-5R单抗(美泊利珠/本瑞利珠等)` 5 条 / `JAK2抑制剂(芦可替尼等)` 2 条 / `异基因造血干细胞移植(allo-HSCT)` 2 条 / `FGFR1抑制剂(佩米替尼等)` 2 条。
- **中国/港澳台研究中心**：**4 条**：
  1. `NCT05521204`（RECRUITING · Phase 2）：奥雷巴替尼（Olverembatinib）治疗 `FGFR1` 重排肿瘤（苏州大学附属第一医院）；
  2. `NCT07257640`（RECRUITING · Phase 1）：靶向 IL-5 的 CAR-T 细胞治疗复发/难治性嗜酸粒细胞白血病（浙江大学医学院附属第一医院）；
  3. `NCT04191304`（ACTIVE_NOT_RECRUITING · Phase 3）：本瑞利珠单抗（Benralizumab）治疗高嗜酸粒细胞综合征（HES）III 期研究（上海、天津、成都等研究中心）；
  4. `NCT05334368`（ACTIVE_NOT_RECRUITING · Phase 3）：超长效抗 IL-5 单抗德培莫单抗（Depemokimab）治疗 HES 的 III 期研究（北京、广州、长沙等研究中心）。

### 3.3 刷新与核实策略
- 本快照为离线静态快照，前端与设置页固定显示 `快照日期：2026-11-25 · 未核实`。
- 如需更新，可再次运行 `node scripts/fetch-mln-eo-trials-2026.mjs` 并执行 `node scripts/check-trial-snapshot.mjs .` 校验一致性；拉取成功不等于医学核实，所有入排条件与招募状态仍须以官方登记页及研究医生确认为准。
