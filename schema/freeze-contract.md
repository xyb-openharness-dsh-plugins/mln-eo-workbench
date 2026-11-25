# Schema 冻结契约（小嗜宝 EosiPal · MLN-TK 嗜酸粒细胞与 TK 融合肿瘤工作台）

- 冻结日期：2026-11-25
- 初始迁移文件：`schema/0001_initial.sql`
- `0001_initial.sql` SHA-256：`d683d48a33f7f6d23d373452d81566066a53f0f6b04b4ad85b06a6ef8f4c92e0`

## 冻结红线
1. 严禁修改已落库的 `0001_initial.sql`；后续变更一律新增 `0002_*.sql` 迁移文件。
2. 全库 0 判读类列、0 分期推算列、0 疗效/入选资格列；TK 基因融合（FIP1L1::PDGFRA、PDGFRB、FGFR1 8p11、JAK2、FLT3、ETV6::ABL1）与心肺脾靶器官受累仅存病历原话照录字段。
3. 私密字段 `is_private` 在看板摘要、复诊导出、AI 对话上下文三出口通过 `filterPublicRecords()` 强制过滤。
