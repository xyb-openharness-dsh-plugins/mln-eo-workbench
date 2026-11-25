/* 伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤（MLN-TK · 小嗜宝 EosiPal · NCCN #32）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/照护者视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * MLN-TK 数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期类、评分分级类、线序类、疗效类或入选资格类列名；
 *   B. TK 基因融合（FIP1L1::PDGFRA、PDGFRB、FGFR1 8p11、JAK2、FLT3、ETV6::ABL1）、骨髓形态学、FISH/RT-PCR/NGS 与靶器官受累清单仅在 mln_fusion_genetics 原文照录，严禁系统推算；
 *   C. AEC、FUSION_MRD_PCT、HS_CTNI、NT_PROBNP、SERUM_PHOS、SPLEEN_BELOW_RIB、PLT 与靶器官症状自评仅存客观数值与检验单自带参考区间，不作自动判定；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 FIP1L1::PDGFRA 融合阳性 · 伊马替尼+护心随访 / FGFR1 8p11 重排 · 佩米替尼桥接移植）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 基因融合确诊或靶向启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「FISH 检出 FIP1L1::PDGFRA 融合与伊马替尼+泼尼松护心启治」「FGFR1 8p11 检出与佩米替尼启治」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- fusion_eos / cardiac_organ / tki_safety / hematology_symptom
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（数值平滑曲线） / discrete_node（分类自评只画节点不连线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct（检验类百分比） / abs（血磷/脾脏与症状绝对差值）
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE v5.0 条目（如 高磷血症 / 眼部浆液性视网膜病变 / 血小板减少 / 呼吸困难），无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

/* 化验与靶器官监测时序：可比组 = care_phase + method + org + unit，不做跨组合并 */
CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 初诊基线 / 伊马替尼+泼尼松护心期 / 佩米替尼靶向桥接期 / 维持随访期
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本，与 value 可并存或二选一
  unit          TEXT,
  ref_low       REAL,            -- 本张检验单自带参考下限
  ref_high      REAL,            -- 本张检验单自带参考上限
  method        TEXT,            -- 血细胞分析仪 / 实时荧光定量RT-PCR / 高敏化学发光法 / 钼酸铵比色法 / 腹部超声 / 自评记录
  org           TEXT,            -- 检验机构或「本人自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、MLN-TK 专属临床实体（7） ---------- */

/* 1. TK 基因融合 FISH/RT-PCR/NGS 与骨髓病理原话 */
CREATE TABLE IF NOT EXISTS mln_fusion_genetics (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date             TEXT,            -- 骨髓/外周血分子检测报告日期
  specimen_site             TEXT NOT NULL,   -- 如 骨髓穿刺液+活检 / 外周血有核细胞
  morphology_text           TEXT NOT NULL,   -- 骨髓形态学与嗜酸粒细胞增生原话
  who_icc_entity_text       TEXT,            -- 病历原话分型（如 伴 FIP1L1::PDGFRA 融合的髓系/淋巴系肿瘤 / 伴 FGFR1 重排 MLN-TK）
  fusion_gene_text          TEXT,            -- 核心融合基因原话（如 FIP1L1::PDGFRA 4q12 CHIC2 缺失 / ZMYM2::FGFR1 t(8;13)(p11;q12)）
  fusion_partner_text       TEXT,            -- 伴侣基因与检测方法（FISH / RT-PCR / RNA-seq）
  karyotype_fish_text       TEXT,            -- 染色体核型与 FISH 原话
  additional_mutations_text TEXT,            -- 伴随髓系基因突变（如 RUNX1 / ASXL1 / 未检出）
  organ_involvement_text    TEXT,            -- 病历原话照录靶器官受累（心内膜心肌/肺/脾/皮肤/中枢等，工作台绝不推算）
  pathology_org             TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. 心内膜心肌超声/心脏 MRI 与肺脾器官随访评估记录 */
CREATE TABLE IF NOT EXISTS organ_cardiac_assessments (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key            TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on            TEXT NOT NULL,
  timepoint_label        TEXT NOT NULL,   -- baseline / week_4 / month_3 / month_6 / followup
  aec_val                REAL,            -- 同期外周血 AEC（×10⁹/L）
  fusion_pct_val         REAL,            -- 同期融合转录本定量（%）
  lvef_pct               REAL,            -- 超声心动图 LVEF（%）
  cardiac_mri_echo_text  TEXT,            -- 心脏超声/心脏 MRI 原话（心尖部心内膜增厚/附壁血栓/瓣膜反流等）
  spleen_lung_skin_text  TEXT,            -- 脾脏超声、胸部 CT 肺浸润与皮肤受累原话
  doctor_note_verbatim   TEXT,            -- 血液科/心内科病历原话照录（不自动判定深度）
  scan_org               TEXT,
  note                   TEXT,
  is_private             INTEGER NOT NULL DEFAULT 0,
  ver                    INTEGER NOT NULL DEFAULT 1,
  superseded_by          INTEGER,
  created_on             TEXT
);

/* 3. 伊马替尼、泼尼松护心预处理、佩米替尼与异基因移植桥接治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- imatinib / steroid_cardioprotect / pemigatinib / jak_flt3_tki / allo_hsct / cytoreduction / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道，如 伊马替尼 100mg qd / 泼尼松护心 2周 / 佩米替尼靶向）
  regimen_text     TEXT,              -- 完整方案原话（如 甲磺酸伊马替尼 100mg qd 口服；启治前 2 周联用泼尼松 1mg/kg/d 护心）
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  cycle_count      INTEGER,           -- 周期/疗程数
  cumulative_note  TEXT,              -- 减量/停药或给药要点备注（如 血磷升高加用司维拉姆、间歇 14d 停 7d）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 长期维持中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 心内膜心肌与肺脾靶器官保护随访日志 */
CREATE TABLE IF NOT EXISTS cardiac_organ_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  hs_ctni_val           REAL,            -- 高敏心肌肌钙蛋白 I（ng/L）
  nt_probnp_val         REAL,            -- NT-proBNP（pg/mL）
  lvef_pct              REAL,            -- LVEF（%）
  dyspnea_chest_flag    INTEGER DEFAULT 0, -- 活动后气短、胸闷或端坐呼吸（0 否 / 1 是）
  lower_limb_edema_flag INTEGER DEFAULT 0, -- 双下肢水肿或体重骤增（0 否 / 1 是）
  rash_pruritus_flag    INTEGER DEFAULT 0, -- 顽固瘙痒、荨麻疹或血管神经性水肿（0 否 / 1 是）
  steroid_cover_text    TEXT,            -- 护心糖皮质激素联用与减停原话
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. FGFR1 佩米替尼高磷血症与眼底 OCT 安全随访日志 */
CREATE TABLE IF NOT EXISTS fgfr_phos_eye_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  regimen_drug_text     TEXT,            -- 佩米替尼 Pemigatinib 13.5mg qd 等
  serum_phos_val        REAL,            -- 血清磷（mmol/L）
  low_phos_diet_flag    INTEGER DEFAULT 0, -- 是否执行低磷饮食管理（0 否 / 1 是）
  phos_binder_text      TEXT,            -- 降磷药（如 司维拉姆 800mg tid 随餐）
  oct_eye_text          TEXT,            -- 眼科裂隙灯与黄斑 OCT 检查原话（视网膜色素上皮脱离 RPED 筛查）
  ocular_symptom_flag   INTEGER DEFAULT 0, -- 视物模糊、干眼、闪光感或中心暗点（0 否 / 1 是）
  nail_stomatitis_flag  INTEGER DEFAULT 0, -- 指甲改变、口腔黏膜炎或脱发/皮肤干燥（0 否 / 1 是）
  dose_adjust_note      TEXT,            -- 减量、停药洗脱与眼科复查原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 脾脏肋下变化、外周血象与症状自评随访日志 */
CREATE TABLE IF NOT EXISTS spleen_blood_logs (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key             TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on               TEXT NOT NULL,
  organ_symptom_level     INTEGER,         -- 心肺皮疹脾区症状自评（0–4 离散节点）
  symptom_site_text       TEXT,            -- 困扰部位（如 左上腹饱胀、夜间瘙痒、活动胸闷）
  aec_val                 REAL,            -- 同期外周血 AEC（×10⁹/L）
  plt_val                 REAL,            -- 同期血小板计数（×10⁹/L）
  spleen_cm_val           REAL,            -- 肋下脾脏长度（cm）
  night_sweat_weight_flag INTEGER DEFAULT 0, -- 盗汗、低热或体重减轻（0 否 / 1 是）
  imaging_note            TEXT,            -- 腹部超声脾门静脉与肝脾大小原话
  note                    TEXT,
  is_private              INTEGER NOT NULL DEFAULT 0,
  ver                     INTEGER NOT NULL DEFAULT 1,
  superseded_by           INTEGER
);

/* 7. 异基因造血干细胞移植（allo-HSCT）配型与桥接随访日志 */
CREATE TABLE IF NOT EXISTS hsct_bridge_logs (
  id                           INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key                  TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on                    TEXT NOT NULL,
  donor_hla_text               TEXT,            -- HLA 配型与供者来源原话（同胞全相合 / 半相合 / 中华骨髓库检索）
  conditioning_plan_text       TEXT,            -- 移植前预处理方案讨论原话
  organ_clearance_text         TEXT,            -- 心肺肝肾功能与感染灶清查原话
  tki_bridge_text              TEXT,            -- 桥接 TKI（如佩米替尼）停药窗口与衔接原话
  infection_prophylaxis_flag   INTEGER DEFAULT 0, -- 是否已启动或计划感染预防（0 否 / 1 是）
  note                         TEXT,
  is_private                   INTEGER NOT NULL DEFAULT 0,
  ver                          INTEGER NOT NULL DEFAULT 1,
  superseded_by                INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

/* 私密与心理感受日志（缺省 is_private=1，强隔离） */
CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / cardiac_worry / phos_eye / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 罕见融合确诊焦虑 / 心肌受累担心 / 低磷饮食与眼底复查负担 / 移植决策压力
  body          TEXT NOT NULL,
  author        TEXT,            -- 本人 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* 复诊准备条目与问题清单 */
CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 AEC 与融合定量趋势 / hs-cTnI 与泼尼松减停 / 血磷与眼科 OCT 复查）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

/* 临床试验匹配线索与本地收藏（pct 只在展示层计算） */
CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,          -- JSON 数组：逐条判据三态证据链
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

/* 患者/照护者看法（恒不为结论） */
CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（8） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 基因融合FISH与RT-PCR / 骨髓形态与免疫分型 / 心脏超声与MRI / 眼科OCT与血磷 / 移植配型评估
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0, -- 核对采用才置 1；未采用不进事实层
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_mln_fusion_profile ON mln_fusion_genetics(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_organ_cardiac_profile ON organ_cardiac_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_cardiac_organ_logs_profile ON cardiac_organ_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_fgfr_phos_eye_profile ON fgfr_phos_eye_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_spleen_blood_profile ON spleen_blood_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_hsct_bridge_profile ON hsct_bridge_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
