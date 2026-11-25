/* 36 号 · 疾病概要（伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤 MLN-TK · 小嗜宝 EosiPal · NCCN #32）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤（MLN-TK · ICD-10: D47.5 / C96.9）',
  name: '伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤（MLN-TK）',
  en: 'Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions',
  brand: '小嗜宝 EosiPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '伴嗜酸粒细胞增多和酪氨酸激酶（TK）基因融合的髓系/淋巴系肿瘤（MLN-TK）是一组由特定受体或非受体酪氨酸激酶基因重排驱动的罕见克隆性血液肿瘤。常见融合基因包括 PDGFRA（以 4q12 隐匿性缺失所致的 FIP1L1::PDGFRA 最常见）、PDGFRB（5q32）、FGFR1（8p11）、JAK2（9p24，如 PCM1::JAK2）、FLT3（13q12）及 ETV6::ABL1。',
      points: [
        '分子诊断与常规核型的盲区：FIP1L1::PDGFRA 由 4q12 微小缺失引起，常规染色体核型往往显示正常，需通过 FISH（CHIC2 缺失探针）或 RT-PCR / RNA-seq 检出；FGFR1 8p11 重排常累及多条伴侣基因（如 ZMYM2、BCR、CNTRL）并可表现为髓系、T/B 淋巴母细胞或混合表型。',
        '嗜酸粒细胞介导的靶器官损害：持续外周血嗜酸粒细胞绝对计数（AEC ≥1.5×10⁹/L）及脱颗粒可累及心脏（嗜酸性心内膜心肌炎、心尖附壁血栓、限制性心肌病）、肺部、脾脏、皮肤及神经系统；心脏受累是影响长期预后的关键维度之一。',
        '原话照录原则：本工作台仅照录骨髓形态学、FISH/RT-PCR/NGS 融合基因报告及主诊医生对 WHO/ICC 分型与靶器官受累的原话描述，不作自动诊断、不分期推算、不推荐用药。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions (NCCN #32)',
          version: '公开指南条目',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1498',
          note: '官方入口（需注册访问原件）'
        },
        {
          org: 'WHO Classification / ICC 2022',
          doc: 'Myeloid/Lymphoid Neoplasms with Eosinophilia and Tyrosine Kinase Gene Fusions',
          version: '国际分类口径',
          original: false,
          secondaryUrl: 'https://pubmed.ncbi.nlm.nih.gov/35767897/',
          note: 'PubMed 国际髓系肿瘤分类共识索引'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有数值解读与治疗决策均归主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Myeloid/Lymphoid Neoplasms with Eosinophilia and TK Gene Fusions (#32)', '公开条目', { url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1498', kind: 'hub', text: '官方入口（需自行注册）', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐 PDGFRA/PDGFRB/FGFR1/JAK2/FLT3/ETV6::ABL1 融合分型、护心预处理与靶向/移植路径'],
          ['WHO / ICC', 'International Consensus Classification of Myeloid Neoplasms', '2022 共识', { url: 'https://pubmed.ncbi.nlm.nih.gov/35767897/', kind: 'hub', text: 'PubMed 文献索引', note: '对齐 MLN-TK 分子实体命名与与 CEL-NOS、反应性高嗜酸的区分口径' }, '规范分子融合与骨髓病理原文照录字段，绝不由系统推算分型'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件' }, '高磷血症、眼底视网膜色素上皮脱离（RPED）、心肌损伤、血小板减少及呼吸困难对照'],
          ['ClinicalTrials.gov', 'API v2 离线快照（17 条）', '2026-11-25', { url: 'https://clinicaltrials.gov/search?cond=Hypereosinophilic%20Syndrome', kind: 'hub', text: '官方检索入口', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'MLN-TK Guidelines (#32)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1498',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'CTCAE v5.0 Quick Reference',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗版图与核心监测维度',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1498',
        rationale: '严格按照 NCCN #32 基因融合驱动分类，依次呈现 PDGFRA/PDGFRB 靶向与护心预处理、FGFR1 靶向与移植桥接及其他融合靶向路径，不作个体排序推荐。'
      },
      intro: 'MLN-TK 的核心临床原则是“先明确酪氨酸激酶融合基因，再选择对应靶向路径”，同时在启治早期高度重视嗜酸性心肌坏死的预防与 FGFR 抑制剂相关高磷/眼底安全监测。',
      points: [
        'PDGFRA / PDGFRB 重排路径：FIP1L1::PDGFRA 与 PDGFRB 融合对低剂量甲磺酸伊马替尼（如 100mg qd 或 400mg qd）高度敏感，多数患者可迅速获得血液学与分子学缓解。若基线存在心肌肌钙蛋白升高或心脏受累证据，指南常强调在启用伊马替尼前 1–2 周联用糖皮质激素（如泼尼松）以降低嗜酸粒细胞快速裂解诱发急性左心衰的风险。',
        'FGFR1（8p11）重排路径：传统化疗缓解深度有限，FGFR 抑制剂佩米替尼（Pemigatinib）已被批准用于复发难治或特定阶段 FGFR1 重排 MLN-TK，临床常作为桥接异基因造血干细胞移植（allo-HSCT）的重要手段。服药期间需规律监测血磷（配合低磷饮食/降磷药）及眼科裂隙灯与黄斑 OCT（筛查视网膜色素上皮脱离）。',
        '4 组 8 项核心监测：嗜酸与分子负荷（AEC、FUSION_MRD_PCT）、心肌与靶器官保护（HS_CTNI、NT_PROBNP）、靶向安全与脾脏（SERUM_PHOS、SPLEEN_BELOW_RIB）及血象与症状自评（PLT、MLN_ORGAN_SYMPTOM 离散节点）。',
        '以上仅为公开指南中的常见治疗路径与监测框架，不代表任何一项适合你；具体用药、减停与移植时机需要问你的医生。'
      ],
      sources: [
        {
          org: 'NCCN Guidelines',
          doc: 'MLN-TK Treatment Pathways & Monitoring Overview',
          version: 'NCCN #32',
          entry: true,
          url: 'https://www.nccn.org/guidelines/guidelines-detail?category=1&id=1498',
          note: '按融合亚型分层的靶向治疗与心脏/高磷/眼底监测框架'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 临床研究趋势与长期随访照护',
      intro: '近年 MLN-TK 与高嗜酸粒细胞相关临床研究聚焦新一代高选择性 FGFR1/多靶点 TKI（如奥雷巴替尼等）、抗 IL-5/IL-5R 生物制剂（本瑞利珠单抗、Depemokimab）、IL-5 CAR-T 探索以及分子学深度缓解后的停药监测研究。',
      points: [
        '精准靶向与桥接移植优化：随着佩米替尼及新型多激酶抑制剂进入临床，FGFR1 8p11 与 JAK2/FLT3 重排患者在桥接 allo-HSCT 前获得更深分子缓解的机会显著提升。',
        '多学科长期慢病化照护：涉及血液科、心内科（心脏超声/心脏 MRI/肌钙蛋白追踪）、眼科（黄斑 OCT）、临床营养（低磷饮食）与移植随访团队的协作，可显著降低靶器官不可逆损伤。',
        '本台临床试验检索采用「研究目的 / 给药方式 / 用药方案与关键入排」三要素展示，并严格执行健康人群/预防性疫苗红线排除（直接判定「硬性条件不满足」pct: 0）。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'MLN-TK / CEL / HES Studies Snapshot (17 Studies)',
          version: 'API v2',
          entry: true,
          url: 'https://clinicaltrials.gov/search?cond=Hypereosinophilic%20Syndrome',
          note: '公开试验检索入口，具体入组资格以研究中心现场核实为准'
        }
      ]
    }
  ]
}
