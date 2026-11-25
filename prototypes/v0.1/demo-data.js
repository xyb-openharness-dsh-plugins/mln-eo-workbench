/* 伴嗜酸粒细胞增多和 TK 基因融合的髓系/淋巴系肿瘤（MLN-TK · 小嗜宝 EosiPal · NCCN #32）
 * 虚构合成演示数据（0 患者访谈 · 0 临床审核）：
 *   - 档案 A：FIP1L1::PDGFRA（4q12 CHIC2 缺失）融合阳性慢性期伴嗜酸性心内膜心肌受累，伊马替尼 100mg qd + 启治前两周泼尼松护心随访
 *   - 档案 B：FGFR1（8p11）重排接受佩米替尼 Pemigatinib 靶向治疗桥接异基因造血干细胞移植评估随访，监测高磷血症与眼底 OCT
 */
;(function (global) {
  'use strict'

  var TODAY = '2026-11-25'

  var METRIC_GROUPS = [
    { key: 'fusion_eos', title: '1. 嗜酸负荷与分子融合', desc: '外周血嗜酸粒细胞绝对计数（AEC）与 TK 融合转录本定量建议同中心同法连续追踪' },
    { key: 'cardiac_organ', title: '2. 心肌与靶器官保护', desc: '高敏肌钙蛋白 I（hs-cTnI）与 NT-proBNP 是嗜酸性心内膜心肌受累及伊马替尼启治早期护心的关键监测指标' },
    { key: 'tki_safety', title: '3. 靶向安全与脾脏负荷', desc: '血磷用于佩米替尼等 FGFR 抑制剂高磷血症管理；肋下脾脏长度追踪髓外负荷变化' },
    { key: 'hematology_symptom', title: '4. 血象与靶器官症状', desc: '血小板计数反映骨髓恢复与靶向耐受；心肺皮疹脾区症状自评（0–4 级）在一图秀仅画离散节点不连线' }
  ]

  var METRIC_DEFS = [
    {
      key: 'AEC',
      title: '外周血嗜酸粒细胞绝对计数（AEC）',
      shortTitle: '嗜酸绝对计数 AEC',
      category: 'fusion_eos',
      catTitle: '嗜酸负荷与分子融合',
      unit: '×10⁹/L',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#6b3fa0',
      ctcaeTerm: '嗜酸粒细胞增多监测',
      refNote: '常规参考上限常为 0.50×10⁹/L；持续 ≥1.50×10⁹/L 需关注心肺皮肤等靶器官受累。',
      note: '外周血血常规嗜酸绝对值，以本张检验单参考区间为准'
    },
    {
      key: 'FUSION_MRD_PCT',
      title: 'TK 融合转录本定量（RT-PCR）',
      shortTitle: '融合转录本定量',
      category: 'fusion_eos',
      catTitle: '嗜酸负荷与分子融合',
      unit: '%',
      decimals: 3,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#8a4baf',
      ctcaeTerm: null,
      refNote: 'FIP1L1::PDGFRA 或 FGFR1 融合转录本定量，不同实验室检测灵敏度不跨组合并。',
      note: '分子随访仅原话照录检验数值，深度判读归血液科医生'
    },
    {
      key: 'HS_CTNI',
      title: '高敏心肌肌钙蛋白 I（hs-cTnI）',
      shortTitle: '高敏肌钙蛋白 I',
      category: 'cardiac_organ',
      catTitle: '心肌与靶器官保护',
      unit: 'ng/L',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#c0392b',
      ctcaeTerm: '心肌损伤监测（CTCAE v5.0）',
      refNote: '基线升高提示嗜酸性心肌受累风险；启用伊马替尼前 1–2 周常需联合糖皮质激素护心。',
      note: '高敏化学发光法，各院试剂截断值不同，请勿跨院直接对比'
    },
    {
      key: 'NT_PROBNP',
      title: '氨基末端脑钠肽前体（NT-proBNP）',
      shortTitle: 'NT-proBNP',
      category: 'cardiac_organ',
      catTitle: '心肌与靶器官保护',
      unit: 'pg/mL',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#d97706',
      ctcaeTerm: '心功能负荷监测',
      refNote: '反映心室壁张力与心功能负荷，配合心脏超声 LVEF 与心脏 MRI 评估心内膜心肌病变。',
      note: '需结合年龄、肾功能与胸闷气短症状由心内/血液科综合评估'
    },
    {
      key: 'SERUM_PHOS',
      title: '血清无机磷（血磷）',
      shortTitle: '血磷',
      category: 'tki_safety',
      catTitle: '靶向安全与脾脏负荷',
      unit: 'mmol/L',
      decimals: 2,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#2563eb',
      ctcaeTerm: '高磷血症（CTCAE v5.0）',
      refNote: '成人常见参考窗 0.85–1.51 mmol/L；佩米替尼等 FGFR 抑制剂期间需定期复查并配合限磷/降磷。',
      note: '>1.78 mmol/L（>5.5 mg/dL）时遵医嘱启动低磷饮食或降磷药'
    },
    {
      key: 'SPLEEN_BELOW_RIB',
      title: '肋下脾脏长度（触诊/超声）',
      shortTitle: '肋下脾脏',
      category: 'tki_safety',
      catTitle: '靶向安全与脾脏负荷',
      unit: 'cm',
      decimals: 1,
      chartMode: 'curve',
      changeMode: 'abs',
      color: '#0f766e',
      ctcaeTerm: '脾大负荷追踪',
      refNote: '记录肋下可触及或超声测得长度（0.0 cm 表示肋下未及），同检查方式连续追踪。',
      note: '左上腹饱胀或早饱感变化可配合腹部超声对照'
    },
    {
      key: 'PLT',
      title: '血小板计数（PLT）',
      shortTitle: '血小板 PLT',
      category: 'hematology_symptom',
      catTitle: '血象与靶器官症状',
      unit: '×10⁹/L',
      decimals: 0,
      chartMode: 'curve',
      changeMode: 'pct',
      color: '#059669',
      ctcaeTerm: '血小板减少（CTCAE v5.0）',
      refNote: '常见参考窗 125–350×10⁹/L；用于监测骨髓造血恢复及 TKI/桥接前血象安全。',
      note: '若出现皮肤瘀点或黏膜出血请及时复查血常规'
    },
    {
      key: 'MLN_ORGAN_SYMPTOM',
      title: '心肺皮疹脾区症状自评',
      shortTitle: '靶器官症状自评',
      category: 'hematology_symptom',
      catTitle: '血象与靶器官症状',
      unit: '级(0-4)',
      decimals: 0,
      chartMode: 'discrete_node',
      changeMode: 'abs',
      color: '#9333ea',
      ctcaeTerm: '呼吸困难 / 皮肤瘙痒 / 腹胀自评',
      refNote: '0 级无困扰 · 1 级轻度 · 2 级中度 · 3 级明显影响活动或睡眠 · 4 级重度需立即就医（离散节点不连线）。',
      note: '本人主观困扰分级，仅供复诊沟通参考'
    }
  ]

  var TRIAL_SNAPSHOT_META = {
    snapshotDate: '2026-11-25',
    source: 'ClinicalTrials.gov API v2',
    total: 17,
    chinaSiteCount: 4,
    honestyNote: '登记状态一律未核实，不是入组资格，以官方登记页与主诊医生为准。'
  }

  var TRIAL_SAMPLES = [
    {
      recordId: 'CTGOV:NCT05521204',
      nctId: 'NCT05521204',
      title: 'Olverembatinib for FGFR1-rearranged Neoplasms',
      fullTitle: 'Olverembatinib for FGFR1-rearranged Myeloid/Lymphoid Neoplasms (8p11)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE2'],
      conditions: ['FGFR1-rearranged Neoplasms', 'Myeloid/Lymphoid Neoplasms with Eosinophilia'],
      interventions: ['Olverembatinib'],
      countries: ['China'],
      hasChinaSite: true,
      isMlnTkSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05521204',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25',
      purposeSummary: '评估奥雷巴替尼（Olverembatinib）在 FGFR1 8p11 重排髓系/淋巴系肿瘤患者中的血液学、细胞遗传学缓解与安全性。',
      routeSummary: '口服靶向小分子多激酶抑制剂（具体给药周期以研究方案原文为准）。',
      regimenSummary: '奥雷巴替尼单药口服；关键入排涉及经 FISH/RT-PCR/NGS 确认的 FGFR1 重排及脏器功能基线要求。'
    },
    {
      recordId: 'CTGOV:NCT07257640',
      nctId: 'NCT07257640',
      title: 'IL-5 CAR-T Cell Therapy for Refractory/Relapsed Eosinophilic Leukemia',
      fullTitle: 'IL-5 CAR-T Cell Therapy for Refractory/Relapsed Eosinophilic Leukemia',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      phases: ['PHASE1'],
      conditions: ['Chronic Eosinophilic Leukemia', 'Refractory/Relapsed Eosinophilic Leukemia'],
      interventions: ['IL-5 CAR-T Cell Therapy'],
      countries: ['China'],
      hasChinaSite: true,
      isMlnTkSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT07257640',
      statusNote: 'RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25',
      purposeSummary: '探索靶向 IL-5 轴的 CAR-T 细胞治疗在复发/难治性嗜酸粒细胞白血病中的安全性与初步疗效。',
      routeSummary: '单采制备后清淋预处理及静脉回输 CAR-T 细胞（住院监测）。',
      regimenSummary: 'IL-5 CAR-T 细胞治疗；需由研究中心核实既往 TKI/化疗线数与心肺耐受标准。'
    },
    {
      recordId: 'CTGOV:NCT04191304',
      nctId: 'NCT04191304',
      title: 'A Phase III Study to Evaluate the Efficacy and Safety of Benralizumab in Patients With Hypereosinophilic Syndrome (HES)',
      fullTitle: 'A Phase III Study to Evaluate the Efficacy and Safety of Benralizumab in Patients With Hypereosinophilic Syndrome (HES)',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Hypereosinophilic Syndrome'],
      interventions: ['Benralizumab', 'Placebo'],
      countries: ['China', 'United States', 'Germany'],
      hasChinaSite: true,
      isMlnTkSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04191304',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25',
      purposeSummary: 'III 期研究评估抗 IL-5Rα 单抗本瑞利珠单抗在 FIP1L1::PDGFRA 阴性高嗜酸粒细胞综合征中的发作控制与安全性。',
      routeSummary: '皮下注射给药，定期随访外周血嗜酸计数与器官症状发作。',
      regimenSummary: '本瑞利珠单抗对比安慰剂；入排常区分 PDGFRA 融合状态（FIP1L1::PDGFRA 阳性需以官方登记页核实）。'
    },
    {
      recordId: 'CTGOV:NCT05334368',
      nctId: 'NCT05334368',
      title: 'Depemokimab in Participants With Hypereosinophilic Syndrome, Efficacy, and Safety Trial',
      fullTitle: 'Depemokimab in Participants With Hypereosinophilic Syndrome, Efficacy, and Safety Trial',
      studyType: '干预性（INTERVENTIONAL）',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      phases: ['PHASE3'],
      conditions: ['Hypereosinophilic Syndrome'],
      interventions: ['Depemokimab', 'Placebo'],
      countries: ['China', 'United States', 'Japan'],
      hasChinaSite: true,
      isMlnTkSpecific: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT05334368',
      statusNote: 'ACTIVE_NOT_RECRUITING（登记状态，未核实）',
      snapshotDate: '2026-11-25',
      purposeSummary: '评估超长效抗 IL-5 单抗 Depemokimab 在高嗜酸粒细胞综合征患者中降低复发与减少激素依赖的效果。',
      routeSummary: '长间隔皮下注射（具体间隔以方案原文为准）。',
      regimenSummary: 'Depemokimab 对比安慰剂；需核对分子融合阴性/阳性入排分群说明。'
    }
  ]

  var profiles = [
    {
      id: 'profile-a',
      name: '林先生（模拟档案 A）',
      ageYears: 42,
      tag: 'FIP1L1::PDGFRA 融合阳性 · 伊马替尼+护心随访',
      headline: '4q12 CHIC2 缺失检出 FIP1L1::PDGFRA 融合，初诊伴嗜酸性心内膜心肌受累；启治前 2 周泼尼松护心联合伊马替尼 100mg qd，外周血 AEC 与 hs-cTnI 持续回落至参考窗内。',
      anchorDate: '2026-03-10',
      anchorLabel: 'FIP1L1::PDGFRA 确诊与伊马替尼+泼尼松护心启治',
      actionPlan: '【医生原话照录】甲磺酸伊马替尼 100mg qd 持续规律口服；前 2 周泼尼松护心已平稳减停；每 3 个月复查外周血 AEC、FIP1L1::PDGFRA 融合定量、hs-cTnI、NT-proBNP 与心脏超声，切勿自行停药。',
      isDemo: true,
      fusionGenetics: {
        specimenDate: '2026-03-06',
        specimenSite: '骨髓穿刺液 + 骨髓活检（右髂后上棘）',
        morphologyText: '骨髓增生明显活跃，嗜酸粒细胞系显著增生占 46%，以中晚幼及分叶核为主，原始细胞 <2%；可见嗜酸性 Charcot-Leyden 结晶，轻度网状纤维增生（MF-1）。',
        whoIccEntityText: '伴 PDGFRA 重排的髓系/淋巴系肿瘤（慢性期 · WHO 5th / ICC 2022 病历原话）',
        fusionLabel: 'FIP1L1::PDGFRA 阳性（4q12 CHIC2 缺失）',
        fusionGeneText: 'FIP1L1::PDGFRA 融合阳性（FISH 检出 4q12 CHIC2 缺失 84%；RT-PCR 融合定量 64.500%）',
        fusionPartnerText: 'FIP1L1（4q12）:: PDGFRA（4q12）· FISH + 实时荧光定量 RT-PCR',
        karyotypeFishText: '常规核型 46,XY[20]（隐匿性微缺失常规核型不可见）；FISH 示 4q12 CHIC2 信号缺失阳性。',
        additionalMutationsText: '髓系 58 基因 NGS 未检出 JAK2 V617F、KIT D816V、BCR::ABL1 及 TP53 突变。',
        organInvolvementText: '初诊伴嗜酸性心内膜心肌受累（心脏 MRI 示左室心尖部轻度心内膜下延迟强化、LVEF 54%，无附壁血栓）、轻度脾大（肋下 4.8cm）及四肢瘙痒性皮疹。',
        pathologyOrg: '协和示范血液分子诊断中心（模拟）',
        reportRef: 'MLN-A-2026-0306'
      },
      organCardiacAssessments: [
        {
          id: 'oca-a1',
          assessedOn: '2026-03-08',
          timepointLabel: 'baseline',
          aecVal: 12.40,
          fusionPctVal: 64.500,
          lvefPct: 54,
          cardiacMriEchoText: '心脏 MRI 示左室心尖部轻度心内膜增厚伴延迟强化，超声 LVEF 54%，未见明确附壁血栓，hs-cTnI 148.0 ng/L。',
          spleenLungSkinText: '腹部超声脾肋下 4.8cm；胸部 CT 未见明显肺间质浸润；双下肢瘙痒红斑。',
          doctorNoteVerbatim: '病历原话：基线存在嗜酸性心肌损伤证据，启用伊马替尼前同步予泼尼松 1mg/kg/d 护心 14 天，住院监测肌钙蛋白与心电图。',
          scanOrg: '示范中心心内影像科',
          note: '启治前基线多器官评估'
        },
        {
          id: 'oca-a2',
          assessedOn: '2026-06-15',
          timepointLabel: 'month_3',
          aecVal: 0.28,
          fusionPctVal: 0.018,
          lvefPct: 61,
          cardiacMriEchoText: '复查心脏超声 LVEF 回升至 61%，心尖部心内膜回声较前减轻，舒张功能改善，hs-cTnI 6.8 ng/L。',
          spleenLungSkinText: '腹部超声脾脏回缩至肋下 0.8cm，皮肤瘙痒完全缓解。',
          doctorNoteVerbatim: '病历原话：血液学指标恢复正常，融合转录本下降超 3 个对数级，维持伊马替尼 100mg qd。',
          scanOrg: '示范中心血液专病门诊',
          note: '3 个月节点评估'
        },
        {
          id: 'oca-a3',
          assessedOn: '2026-11-18',
          timepointLabel: 'followup',
          aecVal: 0.21,
          fusionPctVal: 0.004,
          lvefPct: 63,
          cardiacMriEchoText: '复查心脏超声 LVEF 63%，各瓣膜未见明显反流，NT-proBNP 92 pg/mL，hs-cTnI 4.5 ng/L。',
          spleenLungSkinText: '腹部超声脾脏肋下未及（0.0cm），无气短、胸闷或皮疹。',
          doctorNoteVerbatim: '病历原话：分子定量维持极低水平，继续伊马替尼 100mg qd 规律随访。',
          scanOrg: '示范中心血液专病门诊',
          note: '8 个月随访评估'
        }
      ],
      treatments: [
        {
          id: 'tr-a1',
          courseKind: 'steroid_cardioprotect',
          title: '泼尼松护心预处理（2周）',
          regimenText: '醋酸泼尼松 60mg qd 口服 7 天后逐步减停，覆盖伊马替尼启治前 14 天预防心肌坏死',
          startDate: '2026-03-10',
          endDate: '2026-03-24',
          cycleCount: 1,
          cumulativeNote: '联合护胃补钙，肌钙蛋白顺利回落未发生急性心衰',
          statusText: '已完成',
          org: '示范中心血液科病房',
          note: '护心预处理已完成'
        },
        {
          id: 'tr-a2',
          courseKind: 'imatinib',
          title: '伊马替尼 100mg qd',
          regimenText: '甲磺酸伊马替尼 100mg 每日一次随餐口服（持续靶向维持）',
          startDate: '2026-03-12',
          endDate: null,
          cycleCount: 9,
          cumulativeNote: '仅初期轻度眼睑水肿，规律服药耐受良好',
          statusText: '长期维持中',
          org: '示范中心血液专病门诊',
          note: '遵医嘱不可擅自停药'
        }
      ],
      labs: [
        { id: 'la-1', metricKey: 'AEC', date: '2026-03-06', carePhase: '初诊基线', value: 12.40, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范中心检验科', note: '初诊明显升高' },
        { id: 'la-2', metricKey: 'AEC', date: '2026-03-20', carePhase: '伊马替尼+泼尼松护心期', value: 3.80, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范中心检验科', note: '启治第 8 天迅速下降' },
        { id: 'la-3', metricKey: 'AEC', date: '2026-04-15', carePhase: '伊马替尼+泼尼松护心期', value: 0.62, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范中心检验科', note: '1 个月接近参考窗' },
        { id: 'la-4', metricKey: 'AEC', date: '2026-06-15', carePhase: '维持随访期', value: 0.28, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范中心检验科', note: '参考窗内平稳' },
        { id: 'la-5', metricKey: 'AEC', date: '2026-11-18', carePhase: '维持随访期', value: 0.21, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范中心检验科', note: '持续平稳' },

        { id: 'la-6', metricKey: 'FUSION_MRD_PCT', date: '2026-03-06', carePhase: '初诊基线', value: 64.500, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范中心分子实验室', note: '基线 FIP1L1::PDGFRA 定量' },
        { id: 'la-7', metricKey: 'FUSION_MRD_PCT', date: '2026-04-15', carePhase: '伊马替尼+泼尼松护心期', value: 8.400, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范中心分子实验室', note: '1 个月明显回落' },
        { id: 'la-8', metricKey: 'FUSION_MRD_PCT', date: '2026-06-15', carePhase: '维持随访期', value: 0.018, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范中心分子实验室', note: '3 个月低位' },
        { id: 'la-9', metricKey: 'FUSION_MRD_PCT', date: '2026-11-18', carePhase: '维持随访期', value: 0.004, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范中心分子实验室', note: '8 个月维持极低位' },

        { id: 'la-10', metricKey: 'HS_CTNI', date: '2026-03-08', carePhase: '初诊基线', value: 148.0, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范中心检验科', note: '基线心肌损伤提示' },
        { id: 'la-11', metricKey: 'HS_CTNI', date: '2026-03-20', carePhase: '伊马替尼+泼尼松护心期', value: 46.5, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范中心检验科', note: '泼尼松护心后回落' },
        { id: 'la-12', metricKey: 'HS_CTNI', date: '2026-06-15', carePhase: '维持随访期', value: 6.8, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范中心检验科', note: '回归参考窗' },
        { id: 'la-13', metricKey: 'HS_CTNI', date: '2026-11-18', carePhase: '维持随访期', value: 4.5, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范中心检验科', note: '稳定' },

        { id: 'la-14', metricKey: 'NT_PROBNP', date: '2026-03-08', carePhase: '初诊基线', value: 2180, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范中心检验科', note: '基线偏高' },
        { id: 'la-15', metricKey: 'NT_PROBNP', date: '2026-03-20', carePhase: '伊马替尼+泼尼松护心期', value: 890, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范中心检验科', note: '明显下降' },
        { id: 'la-16', metricKey: 'NT_PROBNP', date: '2026-06-15', carePhase: '维持随访期', value: 145, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范中心检验科', note: '接近参考上限' },
        { id: 'la-17', metricKey: 'NT_PROBNP', date: '2026-11-18', carePhase: '维持随访期', value: 92, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范中心检验科', note: '参考窗内' },

        { id: 'la-18', metricKey: 'SERUM_PHOS', date: '2026-03-08', carePhase: '初诊基线', value: 1.12, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范中心检验科', note: '正常' },
        { id: 'la-19', metricKey: 'SERUM_PHOS', date: '2026-06-15', carePhase: '维持随访期', value: 1.18, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范中心检验科', note: '正常' },
        { id: 'la-20', metricKey: 'SERUM_PHOS', date: '2026-11-18', carePhase: '维持随访期', value: 1.14, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范中心检验科', note: '平稳' },

        { id: 'la-21', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-03-08', carePhase: '初诊基线', value: 4.8, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范中心超声科', note: '轻度脾大' },
        { id: 'la-22', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-06-15', carePhase: '维持随访期', value: 0.8, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范中心超声科', note: '显著回缩' },
        { id: 'la-23', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-11-18', carePhase: '维持随访期', value: 0.0, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范中心超声科', note: '肋下未及' },

        { id: 'la-24', metricKey: 'PLT', date: '2026-03-06', carePhase: '初诊基线', value: 108, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范中心检验科', note: '轻度偏低' },
        { id: 'la-25', metricKey: 'PLT', date: '2026-06-15', carePhase: '维持随访期', value: 196, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范中心检验科', note: '恢复正常' },
        { id: 'la-26', metricKey: 'PLT', date: '2026-11-18', carePhase: '维持随访期', value: 214, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范中心检验科', note: '稳定' },

        { id: 'la-27', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-03-08', carePhase: '初诊基线', value: 3, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '快走气短、夜间四肢瘙痒明显' },
        { id: 'la-28', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-04-15', carePhase: '伊马替尼+泼尼松护心期', value: 1, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '气短明显缓解，偶有轻度眼睑水肿' },
        { id: 'la-29', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-11-18', carePhase: '维持随访期', value: 0, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '日常活动与睡眠无明显困扰' }
      ],
      cardiacOrganLogs: [
        { id: 'co-a1', loggedOn: '2026-03-12', hsCtniVal: 148.0, ntProbnpVal: 2180, lvefPct: 54, dyspneaChestFlag: 1, lowerLimbEdemaFlag: 0, rashPruritusFlag: 1, steroidCoverText: '泼尼松 60mg qd 护心覆盖第 3 天，同步启动伊马替尼 100mg qd', note: '住院监测心电与肌钙蛋白' },
        { id: 'co-a2', loggedOn: '2026-06-15', hsCtniVal: 6.8, ntProbnpVal: 145, lvefPct: 61, dyspneaChestFlag: 0, lowerLimbEdemaFlag: 0, rashPruritusFlag: 0, steroidCoverText: '泼尼松已于 2026-03-24 平稳停用', note: '超声示心尖心内膜回声减轻' },
        { id: 'co-a3', loggedOn: '2026-11-18', hsCtniVal: 4.5, ntProbnpVal: 92, lvefPct: 63, dyspneaChestFlag: 0, lowerLimbEdemaFlag: 0, rashPruritusFlag: 0, steroidCoverText: '仅维持伊马替尼 100mg qd', note: '心功能与肌钙蛋白持续平稳' }
      ],
      fgfrPhosEyeLogs: [
        { id: 'fp-a1', assessedOn: '2026-11-18', regimenDrugText: '伊马替尼 100mg qd（非 FGFR 方案）', serumPhosVal: 1.14, lowPhosDietFlag: 0, phosBinderText: '无需降磷药', octEyeText: '常规眼科检查未见异常', ocularSymptomFlag: 0, nailStomatitisFlag: 0, doseAdjustNote: '常规随访血磷平稳', org: '示范中心门诊', note: '常规生化对照' }
      ],
      spleenBloodLogs: [
        { id: 'sb-a1', loggedOn: '2026-03-08', organSymptomLevel: 3, symptomSiteText: '活动气短 + 四肢瘙痒 + 左上腹轻胀', aecVal: 12.40, pltVal: 108, spleenCmVal: 4.8, nightSweatWeightFlag: 1, imagingNote: '脾肋下 4.8cm', note: '初诊记录' },
        { id: 'sb-a2', loggedOn: '2026-11-18', organSymptomLevel: 0, symptomSiteText: '无明显不适', aecVal: 0.21, pltVal: 214, spleenCmVal: 0.0, nightSweatWeightFlag: 0, imagingNote: '脾肋下未及', note: '维持期平稳' }
      ],
      hsctBridgeLogs: [
        { id: 'hb-a1', loggedOn: '2026-06-15', donorHlaText: 'FIP1L1::PDGFRA 慢性期对伊马替尼反应良好，当前无需异基因移植评估', conditioningPlanText: '不适用', organClearanceText: '心功能 LVEF 63% 恢复良好', tkiBridgeText: '维持伊马替尼 100mg qd', infectionProphylaxisFlag: 0, note: '仅作基线建档留痕' }
      ],
      meds: [
        { id: 'med-a1', name: '甲磺酸伊马替尼片', schedule: '100mg 每日 1 次，早餐后随餐温水送服', since: '2026-03-12', note: '遵医嘱长期维持，避免联用葡萄柚汁' }
      ],
      visitPrep: [
        { id: 'vp-a1', itemKind: 'question', content: '目前 FIP1L1::PDGFRA 融合定量已降至 0.004%，后续是否仍按每 3 个月查外周血 RT-PCR 即可，是否需要复查骨髓？', sourceRef: '融合转录本定量 0.004%', selectedForExport: true, addedOn: '2026-11-20', answered: false },
        { id: 'vp-a2', itemKind: 'question', content: '心脏超声 LVEF 已恢复到 63% 且 hs-cTnI 正常，复查心脏 MRI 的建议间隔是多久？', sourceRef: '心内膜心肌受累随访', selectedForExport: true, addedOn: '2026-11-22', answered: false }
      ],
      feelings: [
        { id: 'feel-a1', kind: 'cardiac_worry', notedOn: '2026-11-19', topic: '心肌受累与长期服药心理压力', body: '【私密】刚确诊看到肌钙蛋白 148 的时候非常害怕心衰，现在虽然指标都正常了，但每次爬楼梯心跳快一点还是会紧张，不想让家里老人跟着担心。', author: '本人', private: true }
      ],
      reports: [
        {
          id: 'rep-a1',
          title: 'FISH（4q12 CHIC2 缺失）与 FIP1L1::PDGFRA 定量报告',
          kind: '基因融合FISH与RT-PCR',
          reportedOn: '2026-03-06',
          sourceState: '原件已登记',
          keyFinding: 'FISH 检出 4q12 CHIC2 信号缺失（84%），RT-PCR 检出 FIP1L1::PDGFRA 融合转录本（64.500%）；常规核型 46,XY[20]。',
          fullText: '【报告原文摘录 · 模拟】\n送检标本：骨髓液 3mL（EDTA 抗凝）\n1. FISH 检测（4q12 FIP1L1/CHIC2/PDGFRA 三色探针）：计数 200 个间期细胞，168 个（84%）见 CHIC2 信号缺失伴 FIP1L1/PDGFRA 融合信号，判为阳性。\n2. RT-PCR 定量：FIP1L1::PDGFRA / ABL1 = 64.500%。\n3. 常规核型：46,XY[20]。\n注：本记录仅原文照录，解读归主诊医生。'
        },
        {
          id: 'rep-a2',
          title: '心脏超声与心肌标志物复查报告',
          kind: '心脏超声与MRI',
          reportedOn: '2026-11-18',
          sourceState: '原件已登记',
          keyFinding: 'LVEF 63%，左室心尖部心内膜回声较初诊减轻，未见附壁血栓；hs-cTnI 4.5 ng/L，NT-proBNP 92 pg/mL。',
          fullText: '【心脏超声复查摘要 · 模拟】\nLVEF 63%，左室舒张末期内径 47mm，左室心尖部心内膜增厚较 2026-03-08 明显减轻，未见心腔内附壁血栓及心包积液。'
        }
      ],
      docs: [
        { id: 'doc-a1', name: '2026-03-06_FISH_FIP1L1-PDGFRA.pdf', docType: '分子融合报告', docDate: '2026-03-06', state: '已核对' },
        { id: 'doc-a2', name: '2026-11-18_心超与肌钙蛋白复查.pdf', docType: '心脏随访报告', docDate: '2026-11-18', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-a1', name: '协和示范医院（模拟）', dept: '血液内科 · 高嗜酸与骨髓增殖专病门诊', contact: '东院区门诊 4 层 · 周二上午复诊', ver: 1 },
        { id: 'h-a2', name: '协和示范医院（模拟）', dept: '心内科 · 肿瘤心脏病随访组', contact: '每 6 个月联合评估心超与心脏 MRI', ver: 1 }
      ],
      savedTrials: ['NCT04191304', 'NCT05334368']
    },
    {
      id: 'profile-b',
      name: '周女士（模拟档案 B）',
      ageYears: 36,
      tag: 'FGFR1 8p11 重排 · 佩米替尼桥接移植评估',
      headline: 't(8;13)(p11;q12) 检出 ZMYM2::FGFR1 融合，接受佩米替尼 13.5mg qd 靶向降负荷桥接异基因造血干细胞移植（allo-HSCT）评估；重点追踪高磷血症与眼科黄斑 OCT。',
      anchorDate: '2026-06-05',
      anchorLabel: 'FGFR1 8p11 确诊与佩米替尼启治',
      actionPlan: '【医生原话照录】佩米替尼（Pemigatinib）13.5mg qd 口服（按医嘱监测血磷）；血磷 >1.78 mmol/L 时严格低磷饮食并随餐服司维拉姆 800mg tid；每 2 个月复查眼科裂隙灯与黄斑 OCT；同步推进同胞全相合 allo-HSCT 移植前清查。',
      isDemo: true,
      fusionGenetics: {
        specimenDate: '2026-06-01',
        specimenSite: '骨髓穿刺液 + 外周血 RNA-seq',
        morphologyText: '骨髓极度活跃，粒系与嗜酸粒细胞系增生（嗜酸占 32%），伴颈部淋巴结轻度肿大（活检未见母细胞转化），原始细胞 3.5%。',
        whoIccEntityText: '伴 FGFR1 重排的髓系/淋巴系肿瘤（8p11 骨髓增殖综合征 · 病历原话）',
        fusionLabel: 'FGFR1 8p11 重排（ZMYM2::FGFR1）',
        fusionGeneText: 'ZMYM2::FGFR1 融合阳性（FISH 示 FGFR1 8p11 断裂重排阳性 79%；RT-PCR 定量 78.200%）',
        fusionPartnerText: 'ZMYM2（13q12）:: FGFR1（8p11）· RNA-seq + FISH + RT-PCR',
        karyotypeFishText: '46,XX,t(8;13)(p11;q12)[18]/46,XX[2]；FGFR1 双色分离探针阳性。',
        additionalMutationsText: 'NGS 伴发 RUNX1 错义变异（VAF 14%），未见 PDGFRA/PDGFRB/BCR::ABL1 重排。',
        organInvolvementText: '伴明显脾大（基线肋下 6.5cm）、颈部多发淋巴结肿大及轻度胸闷盗汗；基线心脏超声 LVEF 62%。',
        pathologyOrg: '血液病示范研究所分子遗传室（模拟）',
        reportRef: 'MLN-B-2026-0601'
      },
      organCardiacAssessments: [
        {
          id: 'oca-b1',
          assessedOn: '2026-06-03',
          timepointLabel: 'baseline',
          aecVal: 9.60,
          fusionPctVal: 78.200,
          lvefPct: 62,
          cardiacMriEchoText: '基线心脏超声 LVEF 62%，未见心内膜增厚及附壁血栓，hs-cTnI 22.4 ng/L。',
          spleenLungSkinText: '腹部超声脾肋下 6.5cm；颈部超声多发淋巴结最大 2.4cm。',
          doctorNoteVerbatim: '病历原话：FGFR1 8p11 重排传统化疗难以根治，启动佩米替尼靶向降负荷，同时启动 HLA 配型评估 allo-HSCT。',
          scanOrg: '示范研究所血液科',
          note: '启治前基线评估'
        },
        {
          id: 'oca-b2',
          assessedOn: '2026-11-16',
          timepointLabel: 'month_6',
          aecVal: 0.45,
          fusionPctVal: 0.620,
          lvefPct: 64,
          cardiacMriEchoText: '心脏超声 LVEF 64%，瓣膜及心功能符合移植前脏器清查要求，hs-cTnI 8.6 ng/L。',
          spleenLungSkinText: '脾脏显著回缩至肋下 0.5cm，颈部淋巴结均缩小至 <1.0cm。',
          doctorNoteVerbatim: '病历原话：FGFR1 融合定量降至 0.620%，已寻获 10/10 同胞全相合供者，拟定移植桥接窗口。',
          scanOrg: '示范研究所移植评估门诊',
          note: '移植桥接前评估'
        }
      ],
      treatments: [
        {
          id: 'tr-b1',
          courseKind: 'pemigatinib',
          title: '佩米替尼 13.5mg qd',
          regimenText: '佩米替尼（Pemigatinib）13.5mg 每日一次口服，伴低磷饮食与司维拉姆 800mg tid 降磷管理',
          startDate: '2026-06-05',
          endDate: null,
          cycleCount: 6,
          cumulativeNote: '第 2 月出现 2 级高磷血症（1.94 mmol/L），加用司维拉姆后回落至 1.38 mmol/L；眼科 OCT 未见 RPED',
          statusText: '进行中（桥接移植）',
          org: '示范研究所血液专病门诊',
          note: '移植前按医嘱衔接停药窗口'
        },
        {
          id: 'tr-b2',
          courseKind: 'allo_hsct',
          title: 'allo-HSCT 移植桥接评估',
          regimenText: '同胞 10/10 全相合供者 HLA 确认、心肺肝肾清查与预处理方案讨论',
          startDate: '2026-10-15',
          endDate: null,
          cycleCount: 1,
          cumulativeNote: '移植仓排期与停药洗脱窗口沟通中',
          statusText: '计划中',
          org: '示范研究所造血干细胞移植科',
          note: '目标进入移植前深度缓解状态'
        }
      ],
      labs: [
        { id: 'lb-1', metricKey: 'AEC', date: '2026-06-01', carePhase: '初诊基线', value: 9.60, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范研究所检验科', note: '基线显著升高' },
        { id: 'lb-2', metricKey: 'AEC', date: '2026-07-15', carePhase: '佩米替尼靶向桥接期', value: 4.20, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范研究所检验科', note: '明显下降' },
        { id: 'lb-3', metricKey: 'AEC', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 1.15, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范研究所检验科', note: '持续回落' },
        { id: 'lb-4', metricKey: 'AEC', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 0.45, unit: '×10⁹/L', refLow: 0.02, refHigh: 0.50, method: '血细胞分析仪', org: '示范研究所检验科', note: '进入参考窗' },

        { id: 'lb-5', metricKey: 'FUSION_MRD_PCT', date: '2026-06-01', carePhase: '初诊基线', value: 78.200, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范研究所分子室', note: '基线 ZMYM2::FGFR1' },
        { id: 'lb-6', metricKey: 'FUSION_MRD_PCT', date: '2026-07-15', carePhase: '佩米替尼靶向桥接期', value: 22.600, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范研究所分子室', note: '6 周下降' },
        { id: 'lb-7', metricKey: 'FUSION_MRD_PCT', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 3.850, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范研究所分子室', note: '3 个月显著下降' },
        { id: 'lb-8', metricKey: 'FUSION_MRD_PCT', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 0.620, unit: '%', refLow: 0, refHigh: 0, method: '实时荧光定量RT-PCR', org: '示范研究所分子室', note: '移植前低负荷' },

        { id: 'lb-9', metricKey: 'HS_CTNI', date: '2026-06-03', carePhase: '初诊基线', value: 22.4, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范研究所检验科', note: '轻度临界升高' },
        { id: 'lb-10', metricKey: 'HS_CTNI', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 11.2, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范研究所检验科', note: '参考窗内' },
        { id: 'lb-11', metricKey: 'HS_CTNI', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 8.6, unit: 'ng/L', refLow: 0, refHigh: 19.8, method: '高敏化学发光法', org: '示范研究所检验科', note: '稳定' },

        { id: 'lb-12', metricKey: 'NT_PROBNP', date: '2026-06-03', carePhase: '初诊基线', value: 420, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范研究所检验科', note: '轻度升高' },
        { id: 'lb-13', metricKey: 'NT_PROBNP', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 185, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范研究所检验科', note: '回落' },
        { id: 'lb-14', metricKey: 'NT_PROBNP', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 128, unit: 'pg/mL', refLow: 0, refHigh: 125, method: '电化学发光法', org: '示范研究所检验科', note: '接近正常' },

        { id: 'lb-15', metricKey: 'SERUM_PHOS', date: '2026-06-03', carePhase: '初诊基线', value: 1.18, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范研究所检验科', note: '用药前基线正常' },
        { id: 'lb-16', metricKey: 'SERUM_PHOS', date: '2026-07-15', carePhase: '佩米替尼靶向桥接期', value: 1.94, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范研究所检验科', note: '佩米替尼相关高磷血症，启动低磷饮食+司维拉姆' },
        { id: 'lb-17', metricKey: 'SERUM_PHOS', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 1.62, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范研究所检验科', note: '降磷后回落' },
        { id: 'lb-18', metricKey: 'SERUM_PHOS', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 1.38, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '钼酸铵比色法', org: '示范研究所检验科', note: '回落至参考窗内' },

        { id: 'lb-19', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-06-03', carePhase: '初诊基线', value: 6.5, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范研究所超声科', note: '明显脾大' },
        { id: 'lb-20', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-07-15', carePhase: '佩米替尼靶向桥接期', value: 4.0, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范研究所超声科', note: '缩小' },
        { id: 'lb-21', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 1.8, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范研究所超声科', note: '继续缩小' },
        { id: 'lb-22', metricKey: 'SPLEEN_BELOW_RIB', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 0.5, unit: 'cm', refLow: 0, refHigh: 0, method: '腹部超声', org: '示范研究所超声科', note: '接近回缩至肋缘' },

        { id: 'lb-23', metricKey: 'PLT', date: '2026-06-01', carePhase: '初诊基线', value: 86, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范研究所检验科', note: '初诊偏低' },
        { id: 'lb-24', metricKey: 'PLT', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 148, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范研究所检验科', note: '恢复参考窗' },
        { id: 'lb-25', metricKey: 'PLT', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 166, unit: '×10⁹/L', refLow: 125, refHigh: 350, method: '血细胞分析仪', org: '示范研究所检验科', note: '平稳' },

        { id: 'lb-26', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-06-03', carePhase: '初诊基线', value: 3, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '左上腹明显饱胀早饱、夜间盗汗' },
        { id: 'lb-27', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-09-18', carePhase: '佩米替尼靶向桥接期', value: 1, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '腹胀明显改善，偶有口干与轻度甲沟干燥' },
        { id: 'lb-28', metricKey: 'MLN_ORGAN_SYMPTOM', date: '2026-11-16', carePhase: '佩米替尼靶向桥接期', value: 1, unit: '级(0-4)', method: '自评记录', org: '本人自录', note: '轻度干眼，已常规使用人工泪液' }
      ],
      cardiacOrganLogs: [
        { id: 'co-b1', loggedOn: '2026-06-03', hsCtniVal: 22.4, ntProbnpVal: 420, lvefPct: 62, dyspneaChestFlag: 1, lowerLimbEdemaFlag: 0, rashPruritusFlag: 0, steroidCoverText: '未见心内膜增厚，常规监测', note: '基线心超平稳' },
        { id: 'co-b2', loggedOn: '2026-11-16', hsCtniVal: 8.6, ntProbnpVal: 128, lvefPct: 64, dyspneaChestFlag: 0, lowerLimbEdemaFlag: 0, rashPruritusFlag: 0, steroidCoverText: '无', note: '符合移植前心脏功能清查标准' }
      ],
      fgfrPhosEyeLogs: [
        { id: 'fp-b1', assessedOn: '2026-07-15', regimenDrugText: '佩米替尼 13.5mg qd', serumPhosVal: 1.94, lowPhosDietFlag: 1, phosBinderText: '加用碳酸司维拉姆 800mg tid 随餐', octEyeText: '眼科裂隙灯及黄斑 OCT 正常，未见视网膜色素上皮脱离（RPED）', ocularSymptomFlag: 0, nailStomatitisFlag: 1, doseAdjustNote: '保持 13.5mg qd，加强低磷饮食与降磷药，2 周复查血磷', org: '示范研究所眼科与血液科', note: '首次出现血磷升高' },
        { id: 'fp-b2', assessedOn: '2026-11-16', regimenDrugText: '佩米替尼 13.5mg qd', serumPhosVal: 1.38, lowPhosDietFlag: 1, phosBinderText: '碳酸司维拉姆 800mg bid 随餐维持', octEyeText: '复查黄斑 OCT 结构完整，无视网膜下液；轻度干眼予玻璃酸钠滴眼液', ocularSymptomFlag: 1, nailStomatitisFlag: 1, doseAdjustNote: '血磷控制达标，继续当前剂量等待移植仓位', org: '示范研究所眼科与血液科', note: '眼底 OCT 安全通过' }
      ],
      spleenBloodLogs: [
        { id: 'sb-b1', loggedOn: '2026-06-03', organSymptomLevel: 3, symptomSiteText: '左上腹明显饱胀 + 夜间盗汗', aecVal: 9.60, pltVal: 86, spleenCmVal: 6.5, nightSweatWeightFlag: 1, imagingNote: '脾肋下 6.5cm', note: '基线记录' },
        { id: 'sb-b2', loggedOn: '2026-11-16', organSymptomLevel: 1, symptomSiteText: '偶有口干与轻度干眼', aecVal: 0.45, pltVal: 166, spleenCmVal: 0.5, nightSweatWeightFlag: 0, imagingNote: '脾肋下 0.5cm', note: '显著缓解' }
      ],
      hsctBridgeLogs: [
        { id: 'hb-b1', loggedOn: '2026-10-15', donorHlaText: '胞姐 HLA 高分辨配型 10/10 全相合，供者体检进行中', conditioningPlanText: '移植团队拟讨论清髓性或减低毒性预处理方案（待定）', organClearanceText: '肺功能、心脏超声 LVEF 64%、口腔及鼻窦感染灶清查通过', tkiBridgeText: '计划入仓前按移植科医嘱停用佩米替尼（留足洗脱窗）', infectionProphylaxisFlag: 1, note: '等待入仓排期确认' }
      ],
      meds: [
        { id: 'med-b1', name: '佩米替尼片（Pemigatinib）', schedule: '13.5mg 每日 1 次口服', since: '2026-06-05', note: '定期复查血磷与眼科黄斑 OCT' },
        { id: 'med-b2', name: '碳酸司维拉姆片', schedule: '800mg 每日 2 次随餐吞服', since: '2026-07-16', note: '用于 FGFR 抑制剂相关高磷血症管理' }
      ],
      visitPrep: [
        { id: 'vp-b1', itemKind: 'question', content: '进移植仓预处理前，佩米替尼需要提前几天停药？降磷药司维拉姆是否同步停用？', sourceRef: '移植桥接窗口与血磷 1.38 mmol/L', selectedForExport: true, addedOn: '2026-11-18', answered: false },
        { id: 'vp-b2', itemKind: 'question', content: '移植后如果分子定量再次转阳，后续是否可以考虑佩米替尼维持或参加奥雷巴替尼临床试验（NCT05521204）？', sourceRef: 'FGFR1 8p11 长期随访', selectedForExport: true, addedOn: '2026-11-21', answered: false }
      ],
      feelings: [
        { id: 'feel-b1', kind: 'phos_eye', notedOn: '2026-11-17', topic: '异基因移植决策与限磷饮食压力', body: '【私密】每天算食物里的磷含量还要准备进移植仓，心里对移植物抗宿主病还是很有恐惧感，姐姐愿意捐干细胞我很感激又怕拖累她。', author: '本人', private: true }
      ],
      reports: [
        {
          id: 'rep-b1',
          title: 'FGFR1（8p11）FISH 分离探针与 RNA-seq 融合报告',
          kind: '基因融合FISH与RT-PCR',
          reportedOn: '2026-06-01',
          sourceState: '原件已登记',
          keyFinding: '核型 46,XX,t(8;13)(p11;q12)[18]/46,XX[2]；FISH 示 FGFR1 8p11 断裂重排阳性（79%）；RNA-seq 检出 ZMYM2::FGFR1。',
          fullText: '【报告原文摘录 · 模拟】\n送检标本：骨髓液\n1. 染色体核型：46,XX,t(8;13)(p11;q12)[18]/46,XX[2]。\n2. FISH 检测（8p11 FGFR1 双色分离探针）：阳性细胞比例 79%。\n3. RNA-seq：检出 ZMYM2::FGFR1 框内融合转录本。\n注：仅原文照录，解读归血液科主诊医生。'
        },
        {
          id: 'rep-b2',
          title: '眼科黄斑 OCT 与血磷监测复查报告',
          kind: '眼科OCT与血磷',
          reportedOn: '2026-11-16',
          sourceState: '原件已登记',
          keyFinding: '双眼黄斑 OCT 未见视网膜色素上皮脱离（RPED）及视网膜下液；血磷 1.38 mmol/L 回落至参考窗内。',
          fullText: '【眼科 OCT 与生化摘要 · 模拟】\n双眼黄斑中心凹形态自然，视网膜神经上皮层及 RPE 层连续，未见视网膜下积液；裂隙灯示轻度干眼，予玻璃酸钠滴眼液对症。同期空腹血磷 1.38 mmol/L。'
        }
      ],
      docs: [
        { id: 'doc-b1', name: '2026-06-01_FGFR1_8p11_FISH_RNAseq.pdf', docType: '分子融合报告', docDate: '2026-06-01', state: '已核对' },
        { id: 'doc-b2', name: '2026-11-16_黄斑OCT与血磷复查.pdf', docType: '靶向安全报告', docDate: '2026-11-16', state: '已核对' }
      ],
      hospitals: [
        { id: 'h-b1', name: '血液病示范研究所（模拟）', dept: '血液内科 · 骨髓增殖与移植中心', contact: '移植评估门诊 · 周四上午', ver: 1 },
        { id: 'h-b2', name: '示范眼科中心（模拟）', dept: '眼底病科（黄斑 OCT 随访）', contact: '每 2 个月复查裂隙灯与 OCT', ver: 1 }
      ],
      savedTrials: ['NCT05521204', 'NCT07257640']
    }
  ]

  global.DEMO_DATA = {
    TODAY: TODAY,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    TRIAL_SNAPSHOT_META: TRIAL_SNAPSHOT_META,
    TRIAL_SAMPLES: TRIAL_SAMPLES,
    profiles: profiles
  }
})(typeof window !== 'undefined' ? window : globalThis)
