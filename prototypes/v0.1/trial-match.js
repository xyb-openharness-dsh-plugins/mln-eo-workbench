/* 35 号 · MLN-TK / 高嗜酸粒细胞肿瘤临床试验粗筛纯函数（小嗜宝 EosiPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-25」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /eosinophil|hypereosinophil|pdgfra|pdgfrb|fgfr1|8p11|fip1l1|mln[-\s]?tk|cel[-\s]?nos|myeloid.*lymphoid.*neoplasm|嗜酸|高嗜酸/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && facts.isMlnTkSpecific) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（MLN-TK / 慢性嗜酸粒细胞白血病 / 高嗜酸综合征）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 MLN-TK / Eosinophilia / PDGFRA / PDGFRB / FGFR1 / HES / CEL 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗试验不是 MLN-TK 患者治疗试验 */
    var healthyPop = /healthy\s+(volunteer|participant|female|male|adult|subject|women|men)s?|健康(人群|志愿者|女性|男性|受试者)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) && /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i.test(haystack + ' ' + title) && !/therapeutic|treatment of|eosinophil|fgfr1|pdgfra|治疗性/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为 MLN-TK / 高嗜酸患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/适应症提示：健康人群或预防性疫苗研究',
        req: '本台只对照 MLN-TK / 高嗜酸肿瘤患者治疗/随访类研究；健康人群或预防性疫苗试验不适用已确诊患者'
      })
    }

    /* ② 研究类型偏好 */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ 分子融合亚型情景关键词 */
    if (prefSubtype === 'mln_pdgfra') {
      var mentionsPdgfra = /pdgfra|pdgfrb|fip1l1|imatinib|伊马替尼|eosinophilic\s+leukemia|hypereosinophilic/i.test(haystack)
      out.push({
        state: mentionsPdgfra ? '✓' : '?',
        label: '登记词条涉及 PDGFRA / PDGFRB 融合或嗜酸粒细胞肿瘤随访',
        hard: false,
        got: mentionsPdgfra ? '标题/适应症含 PDGFRA/PDGFRB、伊马替尼或嗜酸肿瘤词条（具体入排需核方案原文）' : '快照摘要未结构化标注 PDGFRA 亚型，标为待确认',
        req: '档案已确认 FIP1L1::PDGFRA 融合随访情景，实际入排条件以研究方案原文为准'
      })
    } else if (prefSubtype === 'mln_fgfr1') {
      var mentionsFgfr1 = /fgfr1|8p11|pemigatinib|olverembatinib|transplant|hsct|car-t|rearranged/i.test(haystack)
      out.push({
        state: mentionsFgfr1 ? '✓' : '?',
        label: '登记词条涉及 FGFR1 8p11 重排、FGFR/多靶点 TKI 或移植/细胞治疗',
        hard: false,
        got: mentionsFgfr1 ? '标题/适应症含 FGFR1、佩米替尼/奥雷巴替尼或移植/CAR-T 相关词条' : '快照摘要未结构化标注 FGFR1 重排要求，标为待确认',
        req: '档案已确认 FGFR1 8p11 重排靶向桥接随访情景，实际入排条件以方案原文为准'
      })
    } else if (prefSubtype === 'mln_hes_other') {
      var mentionsHes = /hypereosinophilic|\bhes\b|benralizumab|depemokimab|mepolizumab|jak2|flt3|cel/i.test(haystack)
      out.push({
        state: mentionsHes ? '✓' : '?',
        label: '登记词条涉及 HES / JAK2 / FLT3 或抗 IL-5 通路研究',
        hard: false,
        got: mentionsHes ? '标题/适应症含 HES、抗 IL-5/IL-5R 或 JAK2/FLT3 相关词条' : '快照摘要未结构化标注该亚型要求，标为待确认',
        req: '档案已确认其他 TK 融合或 HES 关注情景，实际入排条件以方案原文为准'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-25）',
      req: '实时在招且符合全部入排标准——以 ClinicalTrials.gov 官方登记页与研究中心核实为准'
    })

    return out
  }

  function score(itemList) {
    var list = itemList || []
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      return {
        pct: 0,
        ok: 0,
        m: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: '未满足硬性条件（疾病相关性或受试人群为 MLN-TK / 高嗜酸肿瘤患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-25'
      }
    }
    if (comparable.length < 2) {
      return {
        pct: null,
        ok: comparable.filter(function (i) { return i.state === '✓' }).length,
        m: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-25'
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    return {
      pct: pct,
      ok: ok,
      m: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-25'
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  global.MlnEoTrialMatch = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }
})(typeof window !== 'undefined' ? window : globalThis)
