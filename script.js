/* ============================================================
   Yuchen Gao (高语辰) — Portfolio · script.js
   Language dictionary + toggle, scroll reveal, nav state,
   work grid render, detail modals, mobile menu.
   ============================================================ */

/* ---------- 1 · I18N DICTIONARY ---------- */
const I18N = {
  en: {
    "nav.logo": "＋ Yuchen Gao.",
    "nav.about": "About", "nav.work": "Work", "nav.experience": "Experience",
    "nav.skills": "Skills", "nav.contact": "Contact",

    "hero.name": "Yuchen Gao", "hero.hint": "say hi", "hero.peek": "hi, I'm Mia",
    "hero.positioning": "Bilingual brand strategist — turning cultural insight into commercial strategy.",
    "hero.viewWork": "View work", "hero.downloadCV": "Download CV",
    "hero.metaPortfolio": "Portfolio — 2026",

    "statement.a": "I turn culture into", "statement.b": "brand strategy", "statement.c": ".",
    "statement.sub": "Consumer insight, competitive audit and content built to move brands between China and the West.",

    "about.title": "About",
    "about.bio": "I'm Yuchen Gao, a Fashion Marketing & Content Creation student at UAL, graduating in 2027, with end-to-end commercial training across the Chinese and UK markets. At Landor (WPP) I carried out competitor research and wrote insights for UnionPay and Huawei brand-strategy projects — the UnionPay report was adopted as a core reference for its annual brand strategy review. On consulting projects I use data to support client decisions; my Trip.com proposal was adopted by the client.",
    "about.bio2": "As President of the UAL Chinese Students & Scholars Association, I secured brand partnerships from scratch with ZUCZUG, JNBY, Bodega Urban Market, London Square, HungryPanda and more, and led 4 cross-functional teams to deliver 17 large-scale events on schedule. I'm at my best turning market data into actionable plans — and seeing them through to delivery, in two languages and two markets.",
    "about.chip1": "UAL · Class of 2027", "about.chip2": "ex-Landor (WPP)",
    "about.chip3": "Bilingual EN/中文", "about.chip4": "Beauty · Luxury · Travel",

    "strengths.title": "Capabilities",
    "strengths.p1.title": "Insight, Research & Data",
    "strengths.p1.body": "Primary and secondary research — surveys, interviews and netnography — paired with structured data collection, quantitative analysis and visualisation that turn raw signals into decision-ready insight.",
    "strengths.p1.proof": "69-respondent survey; structured competitor database + 2 heatmaps; netnography across RED / Threads / TikTok; Tableau & Power BI.",
    "strengths.p2.title": "Brand Strategy", "strengths.p2.body": "Positioning, competitive audit, campaign architecture and funnel design.",
    "strengths.p2.proof": "Landor payments audit adopted into a client's 2026 brand strategy.",
    "strengths.p3.title": "Content & Culture", "strengths.p3.body": "Trend forecasting, content and creative concepts.",
    "strengths.p3.proof": "STEPIC trend forecast; LOEWE 棲 Qī collection concept.",
    "strengths.p4.title": "AI & Intelligent Marketing",
    "strengths.p4.body": "Practical, hands-on command of AI tools (Claude, ChatGPT) and vibe coding to accelerate research, synthesis and reporting — plus a working grasp of AI-driven, intelligent-terminal marketing: smart-channel content and multi-platform KOL distribution.",
    "strengths.p4.proof": "AI-accelerated audits at Landor (WPP); this site and its AI assistant, vibe-coded; multi-platform KOL work on Douyin / Kuaishou / WeChat Channels.",

    "work.title": "Selected Work", "work.count": "4 projects",

    "experience.title": "Experience",

    "term.titleA": "A Term in", "term.titleB": "Frames",
    "term.kicker": "UALCSSA · President · 2025 — Now",
    "term.badge": "UALCSSA ✦ PRESIDENT ✦ 2025 — NOW ✦",

    "skills.title": "Skills",
    "skills.biz": "Business & Strategy", "skills.bizList": "Competitor analysis · Consumer insight · Market research · Strategic report writing · Brand positioning · Event planning & delivery · Business negotiation · Budget control · Cross-team coordination",
    "skills.data": "Data tools & models", "skills.dataList": "Vibe coding · Excel (PivotTables / Lookup) · Power BI · Tableau · SQL · ChatGPT / Claude",
    "skills.design": "Design & presentation", "skills.designList": "PowerPoint · Adobe Photoshop · Canva",
    "skills.lang": "Languages", "skills.langList": "English (fluent, written & spoken) · Chinese (native)",
    "skills.recognition": "Recommendation & Certificates",
    "docs.landor.kind": "Recommendation letter", "docs.landor.title": "Landor (WPP) · China General Manager", "docs.landor.meta": "Aug 2025 · EN / 中文",
    "docs.dahui.kind": "Internship certificate", "docs.dahui.title": "Nanjing Dahui Enterprise Group", "docs.dahui.meta": "Jul–Aug 2024 · 190 hours",
    "docs.view": "View", "docs.certified": "Certified",
    "docs.note": "Personal email addresses are redacted for privacy. Full originals available on request.",
    "docs.landor.full": "Recommendation letter — Landor (WPP), China General Manager", "docs.dahui.full": "Internship certificate — Nanjing Dahui Enterprise Group",
    "skills.rec3": "Google Analytics Certification",
    "skills.rec4": "Adobe Photoshop Visual Design Certification",

    "contact.title": "Let's work together.", "contact.wechat": "WeChat: yuchen_L2827",

    "footer.portfolio": "Portfolio 2026", "footer.available": "Available for work",

    "modal.background": "Background", "modal.objective": "Objective", "modal.contribution": "My contribution",
    "modal.outcome": "Outcome", "modal.proves": "What it proves",
    "modal.deck": "Full deck", "modal.deckHint": "Use ← → arrows, or tap the edges, to move through the slides.",
    "modal.prev": "Previous slide", "modal.next": "Next slide",
    "modal.confidential": "Deck omitted — client-confidential (UnionPay). Available on request."
  },
  zh: {
    "nav.logo": "＋ 高语辰.",
    "nav.about": "关于", "nav.work": "作品", "nav.experience": "经历",
    "nav.skills": "技能", "nav.contact": "联系",

    "hero.name": "高语辰", "hero.hint": "打个招呼", "hero.peek": "嗨，我是高语辰",
    "hero.positioning": "双语品牌策略师 —— 将文化洞察转化为商业策略。",
    "hero.viewWork": "查看作品", "hero.downloadCV": "下载简历",
    "hero.metaPortfolio": "作品集 — 2026",

    "statement.a": "把文化转化为", "statement.b": "品牌策略", "statement.c": "",
    "statement.sub": "以消费者洞察、竞品审计与内容，助力品牌往返于中国与西方市场。",

    "about.title": "关于",
    "about.bio": "我是高语辰，伦敦艺术大学时尚营销与内容创作专业在读，2027年毕业，在中英两个市场完成了完整的商业训练。在 Landor（WPP）承担银联、华为品牌战略项目的竞品研究与洞察撰写，报告获银联项目组采纳为年度品牌策略调整核心参考；在咨询项目中以数据支撑客户决策，携程提案最终获客户采纳。",
    "about.bio2": "作为伦艺中国学联主席，我从零谈下 ZUCZUG、JNBY、Bodega Urban Market、London Square、熊猫外卖等品牌合作，带领 4 个跨职能团队落地 17 场大型活动，全部按期完成。我擅长把市场数据转成可执行方案，并亲手推动落地——在中英两种语言、两个市场之间。",
    "about.chip1": "UAL · 2027届", "about.chip2": "前 Landor（WPP）",
    "about.chip3": "中英双语", "about.chip4": "美妆 · 奢侈品 · 旅行",

    "strengths.title": "能力",
    "strengths.p1.title": "洞察、研究与数据",
    "strengths.p1.body": "一手与二手研究——问卷、访谈与网络民族志；结合结构化的数据收集、定量分析与可视化，将原始信号转化为可决策的洞察。",
    "strengths.p1.proof": "69份问卷；结构化竞品数据库＋2份热力图；横跨小红书 / Threads / TikTok 的网络民族志；Tableau 与 Power BI。",
    "strengths.p2.title": "品牌策略", "strengths.p2.body": "定位、竞品审计、传播架构与漏斗设计。",
    "strengths.p2.proof": "Landor 支付行业审计被客户纳入2026品牌策略。",
    "strengths.p3.title": "内容与文化", "strengths.p3.body": "趋势预测、内容与创意概念。",
    "strengths.p3.proof": "STEPIC 趋势预测；LOEWE 棲 Qī 系列概念。",
    "strengths.p4.title": "AI 与智能营销",
    "strengths.p4.body": "扎实的 AI 工具与 vibe coding 实战能力（Claude、ChatGPT），用于加速研究、整合与报告产出；并理解与实践 AI 驱动的智能终端营销——智能渠道内容与多平台达人分发。",
    "strengths.p4.proof": "Landor（WPP）AI 加速竞品审计；本网站及其 AI 助手均为 vibe coding 自建；抖音 / 快手 / 视频号多平台达人合作。",

    "work.title": "精选作品", "work.count": "4 个项目",

    "experience.title": "经历",

    "term.titleA": "任期", "term.titleB": "剪影",
    "term.kicker": "伦艺学联 · 主席任期 · 2025 — 至今",
    "term.badge": "伦艺学联 ✦ 主席 ✦ 2025 — 至今 ✦",

    "skills.title": "技能",
    "skills.biz": "业务与战略", "skills.bizList": "竞品分析 · 消费者洞察 · 市场调研 · 战略报告撰写 · 品牌定位 · 活动策划与落地 · 商务谈判 · 预算管控 · 跨部门协调",
    "skills.data": "数据工具及模型", "skills.dataList": "Vibe coding · Excel（数据透视 / Lookup）· Power BI · Tableau · SQL · ChatGPT / Claude",
    "skills.design": "设计与演示", "skills.designList": "PowerPoint · Adobe Photoshop · 可画 Canva",
    "skills.lang": "语言", "skills.langList": "英语（书面与口语流利）· 中文（母语）",
    "skills.recognition": "推荐与证书",
    "docs.landor.kind": "推荐信", "docs.landor.title": "朗涛 Landor（WPP）· 中国区总经理", "docs.landor.meta": "2025年8月 · 中文 / EN",
    "docs.dahui.kind": "实习证明", "docs.dahui.title": "南京大惠企业集团", "docs.dahui.meta": "2024年7–8月 · 190 小时",
    "docs.view": "查看", "docs.certified": "已认证",
    "docs.note": "为保护隐私，个人邮箱已遮盖；如需原件可另行提供。",
    "docs.landor.full": "推荐信 — 朗涛 Landor（WPP）中国区总经理", "docs.dahui.full": "实习证明 — 南京大惠企业集团",
    "skills.rec3": "谷歌分析认证（Google Analytics）",
    "skills.rec4": "Adobe Photoshop 视觉设计认证",

    "contact.title": "期待与你合作", "contact.wechat": "微信：yuchen_L2827",

    "footer.portfolio": "作品集 2026", "footer.available": "开放合作机会",

    "modal.background": "背景", "modal.objective": "目标", "modal.contribution": "我的贡献",
    "modal.outcome": "成果", "modal.proves": "证明了什么",
    "modal.deck": "完整方案", "modal.deckHint": "用 ← → 方向键或点击两侧切换幻灯片。",
    "modal.prev": "上一页", "modal.next": "下一页",
    "modal.confidential": "方案应客户保密要求未公开（银联），可应需提供。"
  }
};

/* ---------- 2 · PROJECT DATA (bilingual) ----------
   Each case study reads the way a hiring lead reads:
   Background → Objective → My contribution → Outcome → What it proves.
*/
const PROJECTS = [
  {
    slug: "clarins", slides: 33,
    tag: { en: "Academic project · Full strategy deliverable", zh: "学术项目 · 完整策略交付" },
    title: { en: "Clarins — China Content-Marketing Strategy", zh: "Clarins — 中国内容营销策略" },
    result: { en: "69-respondent study → segment-specific TOFU / MOFU / BOFU strategy.", zh: "69人样本调研 → 分人群的 TOFU / MOFU / BOFU 策略。" },
    background: { en: "Clarins, a French heritage skincare house, holds deep credibility but a widening communication gap with Chinese Gen X women (45–60): high-spend and loyal, yet under-served by modern beauty marketing.", zh: "法国传承护肤品牌Clarins口碑深厚，却与中国45–60岁X世代女性沟通断层——她们高消费、忠诚，却在现代美妆营销中被忽视。" },
    objective: { en: "Close that gap with a content strategy grounded in real consumer behaviour, not assumptions.", zh: "以真实消费者行为而非假设为基础，用内容策略弥合断层。" },
    contribution: { en: "I designed and ran a 69-respondent WeChat survey in Jiangsu, layered in secondary research and a competitor analysis, built the buyer persona and pen portrait, audited existing content, then designed a full TOFU/MOFU/BOFU campaign funnel with mockups and a content calendar.", zh: "我设计并执行了一份69人江苏微信问卷，叠加二手研究与竞品分析，搭建买家画像与人物速写，审计现有内容，并设计了完整的 TOFU/MOFU/BOFU 活动漏斗（含示意稿）与内容日历。" },
    outcome: { en: "Key insight — Gen X discover on Douyin (84.1%) but still purchase offline first-hand, while hero anti-ageing lines (Precious, Multi-Active) are under-promoted. The result: a clear, segment-specific content strategy.", zh: "关键洞察——X世代在抖音种草（84.1%），但仍首选线下一手购买，而明星抗老线（Precious、Multi-Active）宣传不足。最终形成清晰的分人群内容策略。" },
    proves: { en: "End-to-end content strategy, primary research, segmentation and funnel design — directly relevant to beauty and luxury brand roles.", zh: "端到端内容策略、一手研究、人群细分与漏斗设计——与美妆、奢侈品品牌岗位高度相关。" }
  },
  {
    slug: "lifestyle", slides: 23,
    tag: { en: "Academic project · Foresight", zh: "学术项目 · 前瞻" },
    title: { en: "The Rise of Chinese Lifestyle Aesthetics — Trend Forecast", zh: "中式生活美学的崛起 — 趋势预测" },
    result: { en: "STEPIC + a 2035 scenario; \"participation over ownership\" thesis.", zh: "STEPIC ＋ 2035情景；\"参与重于占有\"的论点。" },
    background: { en: "Younger luxury consumers increasingly seek emotional fulfilment and authenticity over the ownership of objects.", zh: "年轻奢侈品消费者日益追求情感满足与真实体验，而非物品的占有。" },
    objective: { en: "Identify where luxury is heading — and what it means for fashion marketing — through 2035.", zh: "判断奢侈品的走向，及其对2035年前时尚营销的意义。" },
    contribution: { en: "I led a STEPIC macro-driver analysis, ran netnography across Reddit, Threads, Xiaohongshu and TikTok, validated signals with Google Trends, distilled four themes — Emotional Refuge, Ritual-based Living, Quiet Sophistication, Alternative Modernity — and built a 2035 future scenario.", zh: "我主导STEPIC宏观驱动分析，开展跨 Reddit、Threads、小红书、TikTok 的网络民族志，用Google Trends验证信号，提炼出四大主题——情绪庇护、仪式化生活、安静的精致、另类现代性——并推演了2035情景。" },
    outcome: { en: "A clear thesis: Chinese lifestyle aesthetics — tea ritual, wellness, slow living — as emerging luxury, defined by 'participation over ownership'.", zh: "明确论点：中式生活美学——茶道、养生、慢生活——正成为新兴奢侈，核心是\"参与重于占有\"。" },
    proves: { en: "Strategic foresight, cultural analysis, research design and China⇄West translation — a senior-flavoured skill rare in juniors.", zh: "战略前瞻、文化分析、研究设计与中西转译——一项在初级人才中罕见的资深技能。" }
  },
  {
    slug: "loewe-qi", slides: 16,
    tag: { en: "Academic project · Futures & innovation · Luxury × Chinese craft", zh: "学术项目 · 未来与创新 · 奢侈品 × 中国非遗" },
    title: { en: "LOEWE 棲 Qī — The Eastern Everyday", zh: "LOEWE 棲 Qī — 东方日常" },
    result: { en: "A 衣食住行 collection co-created with Chinese intangible-craft (非遗) bearers — Loewe's untapped white space.", zh: "与非遗传承人共创的「衣食住行」系列——Loewe 尚未占领的市场空白。" },
    background: { en: "Building on my Chinese Lifestyle Aesthetics forecast: younger consumers now value authenticity and emotional fulfilment over status, and TikTok's #chinamaxxing has passed 4bn+ views. Loewe owns 'craft as culture' and works with Spanish, Japanese and Korean craft — but never Chinese 非遗.", zh: "延续我的《中式生活美学》趋势预测：年轻消费者更看重真实与情绪满足而非身份象征，TikTok #chinamaxxing 话题播放已超 40 亿。Loewe 以「工艺即文化」为核心，合作过西班牙、日本、韩国工艺——却从未涉足中国非遗。" },
    objective: { en: "Turn the shift 'from ownership to feeling' into a commercially viable innovation for a real luxury house, without falling into surface chinoiserie.", zh: "把「从占有到感受」的转变，落地为一个真实奢侈品牌可商业化的创新，同时避免流于表面的中国风。" },
    contribution: { en: "I mapped the brand landscape to find Loewe's white space, validated the fit with a consumer trend canvas (UK Gen Z / young millennials, 19–30), and designed 棲 Qī — one collection across 衣食住行: kesi and chǎosè linen ready-to-wear, celadon and jianzhan tea objects, Song-Zen home pieces, and a hero Xiangyunsha × leather bag. I built a co-creation model (credited artisans, a Maker's Passport, royalties and Foundation funding for endangered crafts), a three-stage funnel (craft films via KOC/KOL → a London Zen tea pop-up → VIC artisan retreats), a price ladder and KPIs, plus AI-assisted mock-ups.", zh: "我梳理品牌格局找到 Loewe 的市场空白，用消费者趋势画布验证契合度（英国 19–30 岁 Z 世代/年轻千禧一代），并设计了覆盖「衣食住行」的 棲 Qī 系列：缂丝与炒色亚麻成衣、龙泉青瓷与建盏茶器、宋式禅意家居，以及主打的香云纱 × 皮革手袋。我搭建了共创模式（署名传承人、「匠人护照」、版税与基金会资助濒危工艺）、三段式漏斗（KOC/KOL 工艺纪录片 → 伦敦禅意茶艺快闪 → VIC 匠人之旅）、价格阶梯与 KPI，并用 AI 制作了概念效果图。" },
    outcome: { en: "A complete, pitch-ready concept: 'Not what luxury is — how luxury feels.' Positioned as co-creation, not appropriation, with sustainability built into the craft (SDG 12) and risks mapped to mitigations.", zh: "一份完整、可路演的概念方案：「不是奢侈是什么，而是奢侈如何被感受」。以共创而非挪用为定位，可持续性内生于工艺本身（SDG 12），并对风险逐一给出应对。" },
    proves: { en: "Luxury brand strategy, cultural translation between China and the West, product and experience innovation, and responsible creative thinking — directly relevant to luxury and lifestyle brand roles.", zh: "奢侈品品牌策略、中西文化转译、产品与体验创新，以及负责任的创意思维——与奢侈品及生活方式品牌岗位高度相关。" }
  },
  {
    slug: "on-beyond-the-run", slides: 12,
    tag: { en: "Academic project · Marketing development plan · Sportswear", zh: "学术项目 · 营销发展计划 · 运动品牌" },
    title: { en: "Beyond the Run — On's Move into Football", zh: "Beyond the Run — On 进军足球" },
    result: { en: "A research-led plan for how a running-born challenger earns football credibility with UK Gen Z — beyond a star signing.", zh: "一份以研究为驱动的计划：跑步起家的挑战者品牌，如何在明星代言之外，赢得英国 Z 世代的足球公信力。" },
    background: { en: "In September 2026 Mbappé left Nike for On, Thierry Henry became director of football, and On named football a growth sport — yet 82.9% of World Cup 2026 players wore Nike or Adidas, and On's first boots won't reach retail until 2027.", zh: "2026 年 9 月，姆巴佩离开耐克加盟 On，亨利出任足球总监，On 将足球列为增长品类——但 2026 世界杯 82.9% 的球员穿耐克或阿迪达斯，而 On 的首款球鞋要到 2027 年才上市。" },
    objective: { en: "Build a marketing development plan that grows On's football credibility and loyalty among UK Gen Z of all genders who play or follow football, ahead of the 2027 boot launch.", zh: "制定营销发展计划，在 2027 年球鞋上市前，提升 On 在踢球或关注足球的英国 Z 世代（不分性别）中的足球公信力与忠诚度。" },
    contribution: { en: "I framed the move with the Ansoff matrix and brand-extension, celebrity-endorsement and brand-equity theory; ran a store visit at On's Regent Street flagship, including a retail-team interview; mapped brand activity, consumer insight and market data in a Venn diagram to locate the research gap; and designed a mixed-methods study — a 40+ respondent Gen Z questionnaire plus semi-structured interviews with industry professionals — with a full research-design matrix, ethics and consent plan.", zh: "我用安索夫矩阵及品牌延伸、名人代言、品牌资产理论界定这一战略动作；实地考察 On 摄政街旗舰店并访谈零售团队；用韦恩图交叉品牌动作、消费者洞察与市场数据，定位研究空白；并设计了混合研究方法——40+ 份 Z 世代问卷加行业人士半结构化访谈——附完整研究设计矩阵与伦理、知情同意方案。" },
    outcome: { en: "A clear research gap and plan: a star's equity is borrowed, not owned — so the question is how credibility is earned from the pitch up. Fieldwork with UK Gen Z players and fans is planned for Jan–Feb 2027.", zh: "明确的研究空白与计划：明星的品牌资产是借来的，而非自有——关键在于如何从球场开始赢得信任。面向英国 Z 世代球员与球迷的实地调研计划于 2027 年 1–2 月开展。" },
    proves: { en: "Strategic framing, research design and evidence-led marketing planning for a live, real-world brand move — relevant to sportswear, marketing and consumer-insight roles.", zh: "针对真实、正在发生的品牌动作，进行战略框定、研究设计与以证据为基础的营销规划——与运动品牌、市场营销及消费者洞察岗位高度相关。" }
  }
];

/* ---------- 2b · EXPERIENCE DATA (from CV, bilingual — Nov 2026 CV) ---------- */
const EXPERIENCE = [
  {
    type: "edu",
    org:  { en: "University of the Arts London", zh: "伦敦艺术大学" },
    role: { en: "BA Fashion Marketing & Content Creation", zh: "时尚营销与内容创作（本科）" },
    loc:  { en: "London, UK", zh: "伦敦，英国" },
    date: { en: "Sep 2024 – Jun 2027", zh: "2024年9月 – 2027年6月" },
    bullets: [
      { lead: { en: "Core modules", zh: "核心课程" },
        text: { en: "Brand Marketing, International Marketing Strategy, Digital Marketing and Content Creation, Consumer Behaviour and Data Analytics, Industry Transformation and Future Trends.", zh: "品牌营销、国际营销策略、数字营销与内容创作、消费者行为与数据分析、行业转型与未来趋势。" } },
      { lead: { en: "Live projects", zh: "实战项目" },
        text: { en: "using brands such as Loewe, Clarins, On and Fenty Beauty as case studies, completed brand diagnostics, strategy and marketing plans, and data analysis reports.", zh: "以 Loewe、Clarins、On、Fenty Beauty 等品牌为课题，完成品牌诊断、战略及营销策略制定与数据分析报告。" } }
    ]
  },
  {
    org:  { en: "UAL Chinese Students & Scholars Association (UALCSSA)", zh: "伦敦艺术大学中国学联（UALCSSA）" },
    role: { en: "President (formerly Head of External Relations)", zh: "主席（前任外联部部长）" },
    loc:  { en: "London, UK", zh: "伦敦，英国" },
    date: { en: "Feb 2025 – present", zh: "2025年2月 – 至今" },
    bullets: [
      { lead: { en: "Building partnerships from 0 to 1", zh: "商务合作从 0 到 1" },
        text: { en: "led partnerships with key partners including ZUCZUG, JNBY, Bodega Urban Market, London Square and HungryPanda — pitching independently, tailoring partnership terms and building long-term communication channels to secure funding and in-kind support for annual events.", zh: "主导 ZUCZUG、JNBY、Bodega Urban Market、London Square、熊猫外卖等核心伙伴合作，独立提案、定制合作条款并搭建长期沟通机制，为年度活动争取资金与物料支持。" } },
      { lead: { en: "Event planning & delivery", zh: "活动策划与落地" },
        text: { en: "planned two editions (2025 and 2026) of the UALCSSA x ICCSSA dating show 'If You Are the One' — pre-event planning, guest recruitment, promotion and on-site materials, sponsorship terms and ticketing; generated 100M+ impressions across platforms, helped sponsors and guests gain 150K+ followers in total, and reached No. 41 on Douyin's trending list.", zh: "策划 2025、2026 两届 UALCSSA x ICCSSA 非诚勿扰，包括活动前期策划、嘉宾招募、宣发及现场物料统筹、招商细则、售票平台制作等，全平台获得亿级全网曝光，累计助力赞助商及嘉宾粉丝增长 15 万+，获抖音热搜榜第 41 位。" } },
      { lead: { en: "Team management & on-site problem solving", zh: "团队管理与突发处置" },
        text: { en: "managed 4 cross-functional teams across task allocation, progress tracking and on-site issues; delivered 17 large-scale events (including the Dangxia Exhibition 2025 and 2026 and the Beijing New Youth Forum), all completed on schedule.", zh: "管理 4 个跨职能团队，统筹分工、进度管控与现场突发处置，累计落地 17 场大型活动（2025 当下展、2026 当下展、北京新青年论坛等），全部按期完成落地。" } },
      { lead: { en: "Cross-university collaboration", zh: "跨校协作与影响力" },
        text: { en: "co-hosted events such as the 2025 Chinese and International Student Exchange Summit with Imperial College London, UCL and the University of Chicago, raising the association's profile among student organisations in the UK, China and the US.", zh: "与帝国理工、UCL、芝加哥大学联合举办 2025 届中外学子交流峰会等活动，扩大学联在中英美学生组织中的影响力。" } }
    ]
  },
  {
    org:  { en: "Landor (WPP Group)", zh: "Landor 朗涛（WPP 集团）" },
    role: { en: "Strategy Consulting Intern", zh: "策略咨询实习生" },
    loc:  { en: "Shanghai, China", zh: "上海，中国" },
    date: { en: "May – Aug 2025", zh: "2025年5月 – 2025年8月" },
    bullets: [
      { lead: { en: "UnionPay competitor brand audit", zh: "银联竞品品牌审计" },
        text: { en: "ran market intelligence and desk research on the payments sector and built a structured competitor database, improving the team's search efficiency by ~30% and supporting 2 fast-turnaround pitches; built a three-dimensional framework (brand differentiation, market share, customer loyalty) quantifying UnionPay's gap with Alipay and WeChat Pay, producing 2 competitor heat maps and 5 core areas for improvement.", zh: "开展金融支付赛道市场情报与案头研究，搭建结构化竞品数据库，将团队检索效率提升约 30%，支撑 2 次快速提案；构建品牌差异化、市场份额、用户忠诚度三维对比框架，量化银联与支付宝、微信支付的差距，输出 2 份竞品热力图、明确 5 个核心优化方向。" } },
      { lead: { en: "Insight synthesis & report delivery", zh: "洞察提炼与报告交付" },
        text: { en: "wrote three chapters — 'Brand Positioning Comparison', 'Consumer Insights' and 'Recommendations'; the report was adopted by the UnionPay project team as a core reference for its 2026 brand strategy review.", zh: "撰写「品牌定位对比、用户洞察、优化建议」三大章节，报告获银联项目组采纳为 2026 年品牌策略调整核心参考。" } },
      { lead: { en: "Huawei brand refresh", zh: "华为品牌焕新" },
        text: { en: "cleaned and verified consumer-survey and industry data and assessed refresh directions against 5 metrics including brand awareness and favourability; worked with Landor brand design and WPP Marketing across 12 key milestones, resolving 2 conflicting requirements for on-time delivery; used ChatGPT and Claude to shorten the cycle from desk research to finished report.", zh: "清洗核验消费者调研与行业报告数据，就用户认知、品牌好感度等 5 项指标量化评估焕新方向；协同 Landor 品牌设计、WPP Marketing 等团队跟进 12 个关键里程碑，化解 2 次需求冲突，保障按期交付；使用 ChatGPT、Claude 等工具显著缩短案头研究到报告产出的周期。" } }
    ],
    note: { en: "Backed by a recommendation letter from the Landor (WPP) China GM.", zh: "并获朗涛（WPP）中国区总经理推荐信背书。" }
  },
  {
    org:  { en: "Shanghai Chengyuan Enterprise Management Consulting", zh: "上海承源企业管理咨询有限公司" },
    role: { en: "Intern Consultant (Remote)", zh: "实习咨询顾问（远程）" },
    loc:  { en: "Shanghai, China", zh: "上海，中国" },
    date: { en: "Jul – Dec 2025", zh: "2025年7月 – 2025年12月" },
    bullets: [
      { lead: { en: "Trip.com 'Art Healing Journey' strategy proposal", zh: "携程「艺术疗愈之旅」战略提案" },
        text: { en: "through 80+ in-depth interviews and data from 300+ consumers, identified two core segments — high-pressure working professionals and families with children — and their core need for 'emotional healing + immersive experiences'.", zh: "通过 80+ 深度访谈与 300+ 消费者数据锁定高压职场人、亲子家庭两类核心客群，提炼「情绪疗愈 + 沉浸体验」核心需求。" } },
      { lead: { en: "Opportunity identification & solution design", zh: "机会识别与方案设计" },
        text: { en: "assessed 5+ competitors' offerings to produce a differentiation opportunity report, and iterated the proposal framework over 3 rounds with the client's product and marketing teams; the final proposal was adopted by the client.", zh: "评估 5+ 竞品布局输出差异化机会报告，联合客户产品与市场团队 3 轮迭代方案框架，最终提案获客户采纳。" } }
    ]
  },
  {
    org:  { en: "3AM Entertainment", zh: "3AM Entertainment" },
    role: { en: "Marketing Intern", zh: "市场部实习生" },
    loc:  { en: "London, UK", zh: "伦敦，英国" },
    date: { en: "Oct 2024 – Apr 2025", zh: "2024年10月 – 2025年4月" },
    bullets: [
      { text: { en: "Produced 13 creative proposals and coordinated offline events (gallery shows, KTV nights, bar events, product launches), growing the community by 650+ users and building reusable execution templates.", zh: "产出 13 份创意提案，统筹画廊、KTV、酒吧、产品发布等线下活动，带动社群新增 650+ 用户，沉淀可复用执行模板。" } },
      { text: { en: "Engaged 200+ London venue-review KOLs/KOCs to boost brand exposure; drew up detailed event budgets and kept venue and material costs tightly under control.", zh: "对接 200+ 伦敦探店类 KOL/KOC 提升品牌曝光；制定精细化活动预算，严控场地与物料成本。" } }
    ]
  },
  {
    org:  { en: "Nanjing Dahui Enterprise Group (Nanjing Da Pai Dang)", zh: "南京大惠企业集团（南京大排档）" },
    role: { en: "Business Development Intern", zh: "商务部实习生" },
    loc:  { en: "Nanjing, China", zh: "南京，中国" },
    date: { en: "Jul – Aug 2024", zh: "2024年7月 – 2024年8月" },
    bullets: [
      { text: { en: "Analysed food-category trends and sales data on Douyin, Kuaishou, WeChat Channels and Taobao, using influencers' past sales performance to flag category-fit risks early — avoiding ineffective partnerships and costly placement fees.", zh: "分析抖音、快手、视频号、淘宝美食赛道趋势与销售数据，结合达人历史带货表现提前识别品类适配风险，规避无效合作、节省高额坑位费。" } },
      { text: { en: "Liaised with influencers and MCN agencies on partnership negotiations, scheduling and relationship management to deliver brand partnerships efficiently.", zh: "对接达人与 MCN 机构，支持合作洽谈、排期跟进与客情维护，高效落地品牌合作项目。" } }
    ]
  },
  {
    org:  { en: "Reiss", zh: "Reiss" },
    role: { en: "Sales Associate", zh: "销售顾问" },
    loc:  { en: "London, UK", zh: "伦敦，英国" },
    date: { en: "Oct 2025 – present", zh: "2025年10月 – 至今" },
    bullets: [
      { text: { en: "Serve customers of many nationalities — reading non-verbal cues and real needs, adapting communication style and offering personalised styling advice that converts while upholding the brand's premium image.", zh: "服务多国籍顾客，快速识别非语言信号与真实需求并调整沟通方式，结合产品知识与搭配审美提供个性化建议、引导购买决策，维护品牌高端形象。" } },
      { text: { en: "Support the VM team with seasonal launches and window/in-store display changes; feed customer fitting feedback and sell-through data back to VM and the store manager to inform display and restocking decisions.", zh: "依据品牌陈列手册配合 VM 团队执行季节性上新与橱窗/店内陈列调整；收集顾客试穿反馈与货品动销情况同步 VM 与店长，为陈列调整与补货提供一线参考。" } }
    ]
  }
];

/* ---------- 3 · LANGUAGE TOGGLE ---------- */
let currentLang = "zh";

// Bump CV_VERSION whenever a CV PDF is replaced: /assets/ is cached for a year
// (vercel.json), so the query string forces browsers to fetch the new file.
const CV_VERSION = "2026-11-30";
const CV_FILES = {
  en: { href: "assets/Yuchen-Gao-CV-EN.pdf?v=" + CV_VERSION, name: "Yuchen_Mia_Gao_CV_EN.pdf" },
  zh: { href: "assets/Yuchen-Gao-CV-ZH.pdf?v=" + CV_VERSION, name: "高语辰_简历.pdf" }
};

function applyLang(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh" : "en";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const val = I18N[lang][key];
    if (val !== undefined){
      el.classList.add("lang-fade");
      el.textContent = val;
      requestAnimationFrame(() => el.classList.remove("lang-fade"));
    }
  });

  // Download-CV buttons: Chinese CV on the 中 page, English CV on the EN page
  const cv = CV_FILES[lang];
  document.querySelectorAll("a[data-cv]").forEach(a => {
    a.setAttribute("href", cv.href);
    a.setAttribute("download", cv.name);
  });

  // document thumbnails follow the page language where both versions exist
  document.querySelectorAll("img[data-thumb-en]").forEach(img => {
    img.src = img.getAttribute(lang === "zh" ? "data-thumb-zh" : "data-thumb-en");
  });

  // toggle visual state
  document.querySelector(".lang-en").classList.toggle("is-active", lang === "en");
  document.querySelector(".lang-zh").classList.toggle("is-active", lang === "zh");

  renderWork();
  renderExperience();
  syncAboutPortrait();
}

/* Keep the About portrait the same height as the text block (top at (02),
   bottom level with the Download-CV button) at its native 4:5 ratio — no crop.
   Iterates because the photo's width affects how the text wraps. */
function syncAboutPortrait(){
  const body = document.querySelector(".about__body");
  const portrait = document.querySelector(".portrait");
  if (!body || !portrait) return;
  if (window.matchMedia("(max-width: 680px)").matches){
    portrait.style.width = ""; portrait.style.height = "";
    return;
  }
  // Match the portrait's height to the text block, but cap its width so a long
  // bio can't grow the photo → squeeze the text → grow the photo (runaway loop).
  const grid = body.parentElement;
  const maxW = Math.min(Math.round(grid.clientWidth * 0.4), 460);
  for (let i = 0; i < 3; i++){
    const w = Math.min(Math.round(body.offsetHeight * 0.8), maxW);
    portrait.style.width = w + "px";
    portrait.style.height = Math.round(w * 1.25) + "px";
  }
}

document.getElementById("langToggle").addEventListener("click", () => {
  applyLang(currentLang === "en" ? "zh" : "en");
});

/* ---------- 4 · WORK GRID ---------- */
function renderWork(){
  const grid = document.getElementById("workGrid");
  grid.innerHTML = "";
  PROJECTS.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "work-card reveal";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", p.title[currentLang]);
    card.innerHTML = `
      <div class="work-card__media" data-label="${escapeHtml(p.title[currentLang])}">
        <img src="${p.cover || `assets/work/${p.slug}/cover.jpg`}" alt="${escapeHtml(p.title[currentLang])}" loading="lazy"
             onerror="this.classList.add('img--missing')" />
        <span class="work-card__arrow" aria-hidden="true">↗</span>
      </div>
      <h3 class="work-card__title">${escapeHtml(p.title[currentLang])}</h3>
      <p class="work-card__result">${escapeHtml(p.result[currentLang])}</p>
      <span class="work-card__tag">${escapeHtml(p.tag[currentLang])}</span>
    `;
    const open = () => openModal(i);
    card.addEventListener("click", open);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } });
    grid.appendChild(card);
  });
  observeReveals();
}

function escapeHtml(s){
  return s.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

/* ---------- 4b · EXPERIENCE TIMELINE ---------- */
function renderExperience(){
  const tl = document.getElementById("timeline");
  if (!tl) return;
  tl.innerHTML = "";
  EXPERIENCE.forEach(item => {
    const li = document.createElement("li");
    li.className = "timeline__row reveal" + (item.type === "edu" ? " timeline__row--edu" : "");
    const bullets = (item.bullets || []).map(b => {
      const lead = b.lead ? `<strong>${escapeHtml(b.lead[currentLang])} — </strong>` : "";
      return `<li>${lead}${escapeHtml(b.text[currentLang])}</li>`;
    }).join("");
    const note = item.note ? `<p class="timeline__note">${escapeHtml(item.note[currentLang])}</p>` : "";
    li.innerHTML = `
      <div class="timeline__date">${escapeHtml(item.date[currentLang])}</div>
      <div class="timeline__body">
        <h3>${escapeHtml(item.role[currentLang])} <span class="timeline__org">— ${escapeHtml(item.org[currentLang])}</span></h3>
        <p class="muted timeline__loc">${escapeHtml(item.loc[currentLang])}</p>
        <ul class="timeline__bullets">${bullets}</ul>
        ${note}
      </div>`;
    tl.appendChild(li);
  });
  observeReveals();
}

/* ---------- 5 · MODAL ---------- */
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
let lastFocused = null;
let deck = null; // active slide-viewer state: { slug, total, index }

function deckMarkup(p, t){
  if (p.confidential && !p.slides){
    return `<p class="modal__confidential">${t["modal.confidential"]}</p>`;
  }
  if (!p.slides) return "";
  return `
    <div class="deck" id="deck">
      <div class="deck__head">
        <h4>${t["modal.deck"]} · ${p.slides}</h4>
        <span class="deck__counter"><span id="deckNow">1</span> / ${p.slides}</span>
      </div>
      <div class="deck__stage">
        <button class="deck__nav deck__nav--prev" id="deckPrev" aria-label="${t["modal.prev"]}">‹</button>
        <div class="deck__frame">
          <img id="deckImg" src="assets/work/${p.slug}/slides/slide-01.jpg" alt="${escapeHtml(p.title[currentLang])} — slide 1" />
        </div>
        <button class="deck__nav deck__nav--next" id="deckNext" aria-label="${t["modal.next"]}">›</button>
      </div>
      <p class="deck__hint muted">${t["modal.deckHint"]}</p>
    </div>`;
}

function pad2(n){ return n < 10 ? "0" + n : "" + n; }

function showSlide(idx){
  if (!deck) return;
  deck.index = Math.max(0, Math.min(deck.total - 1, idx));
  const n = deck.index + 1;
  const img = document.getElementById("deckImg");
  img.src = `assets/work/${deck.slug}/slides/slide-${pad2(n)}.jpg`;
  img.alt = `${deck.title} — slide ${n}`;
  document.getElementById("deckNow").textContent = n;
  document.getElementById("deckPrev").disabled = deck.index === 0;
  document.getElementById("deckNext").disabled = deck.index === deck.total - 1;
}

function openModal(i){
  const p = PROJECTS[i];
  const t = I18N[currentLang];
  modalContent.innerHTML = `
    <span class="modal__tag">${escapeHtml(p.tag[currentLang])}</span>
    <h3 class="modal__title" id="modalTitle">${escapeHtml(p.title[currentLang])}</h3>
    <p class="modal__result">${escapeHtml(p.result[currentLang])}</p>
    ${deckMarkup(p, t)}
    <div class="modal__block"><h4>${t["modal.background"]}</h4><p>${escapeHtml(p.background[currentLang])}</p></div>
    <div class="modal__block"><h4>${t["modal.objective"]}</h4><p>${escapeHtml(p.objective[currentLang])}</p></div>
    <div class="modal__block"><h4>${t["modal.contribution"]}</h4><p>${escapeHtml(p.contribution[currentLang])}</p></div>
    <div class="modal__block"><h4>${t["modal.outcome"]}</h4><p>${escapeHtml(p.outcome[currentLang])}</p></div>
    <div class="modal__block"><h4>${t["modal.proves"]}</h4><p>${escapeHtml(p.proves[currentLang])}</p></div>
  `;

  // wire up the slide viewer if this project has a deck
  if (p.slides){
    deck = { slug: p.slug, total: p.slides, index: 0, title: p.title[currentLang] };
    document.getElementById("deckPrev").addEventListener("click", () => showSlide(deck.index - 1));
    document.getElementById("deckNext").addEventListener("click", () => showSlide(deck.index + 1));
    showSlide(0);
  } else {
    deck = null;
  }

  lastFocused = document.activeElement;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.scrollTop = 0;
  modal.querySelector(".modal__panel").scrollTop = 0;
  modal.querySelector(".modal__close").focus();
}

function closeModal(){
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  deck = null;
  if (lastFocused) lastFocused.focus();
}

modal.querySelectorAll("[data-close]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => {
  if (!modal.classList.contains("is-open")) return;
  if (e.key === "Escape") closeModal();
  else if (deck && e.key === "ArrowLeft")  { e.preventDefault(); showSlide(deck.index - 1); }
  else if (deck && e.key === "ArrowRight") { e.preventDefault(); showSlide(deck.index + 1); }
});

/* ---------- 6 · NAV STATE ---------- */
const nav = document.getElementById("nav");
function onScroll(){ nav.classList.toggle("is-solid", window.scrollY > 80); }
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 7 · MOBILE MENU ---------- */
const hamburger = document.getElementById("hamburger");
const overlayMenu = document.getElementById("overlayMenu");
function toggleMenu(open){
  document.body.classList.toggle("menu-open", open);
  hamburger.setAttribute("aria-expanded", String(open));
  overlayMenu.setAttribute("aria-hidden", String(!open));
}
hamburger.addEventListener("click", () => toggleMenu(!document.body.classList.contains("menu-open")));
overlayMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

/* ---------- 8 · SCROLL REVEAL ---------- */
let io;
function observeReveals(){
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const els = document.querySelectorAll(".reveal:not(.is-visible)");
  if (reduce){ els.forEach(el => el.classList.add("is-visible")); return; }
  if (!io){
    io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){ entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
  }
  els.forEach(el => io.observe(el));
}

/* ---------- 9 · INIT ---------- */
let _aboutResize;
window.addEventListener("resize", () => { clearTimeout(_aboutResize); _aboutResize = setTimeout(syncAboutPortrait, 120); }, { passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncAboutPortrait);

applyLang("zh");
observeReveals();
syncAboutPortrait();


/* ---------- 10 · DOCUMENT VIEWER (recommendation letter & certificate) ---------- */
const DOCS = {
  landor: { pages: { en: "assets/docs/landor-recommendation-en.jpg", zh: "assets/docs/landor-recommendation-zh.jpg" } },
  dahui:  { pages: { both: "assets/docs/dahui-internship-certificate.jpg" } }
};
(() => {
  const dlg = document.getElementById("docViewer");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const img = document.getElementById("docViewerImg");
  const title = document.getElementById("docViewerTitle");
  const note = document.getElementById("docViewerNote");
  const tabs = document.getElementById("docViewerTabs");
  let current = null, opener = null;

  function show(page){
    const pages = DOCS[current].pages;
    const key = pages[page] ? page : Object.keys(pages)[0];
    img.src = pages[key];
    img.alt = title.textContent;
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.page === key)));
  }
  function open(id, from){
    current = id; opener = from;
    title.textContent = I18N[currentLang]["docs." + id + ".full"];
    note.textContent = I18N[currentLang]["docs.note"];
    tabs.hidden = !(DOCS[id].pages.en && DOCS[id].pages.zh);
    show(currentLang);
    dlg.showModal();
    dlg.querySelector(".doc-viewer__body").scrollTop = 0;
  }
  document.querySelectorAll(".doc-card[data-doc]").forEach(btn =>
    btn.addEventListener("click", () => open(btn.dataset.doc, btn)));
  tabs.addEventListener("click", e => { const b = e.target.closest("button[data-page]"); if (b) show(b.dataset.page); });
  document.getElementById("docViewerClose").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // click on backdrop
  dlg.addEventListener("close", () => { if (opener) opener.focus(); });
})();

/* ---------- 11 · NAME PEEK (hover the hero name → a polaroid follows the cursor) ---------- */
(() => {
  const name = document.getElementById("heroName");
  const peek = document.getElementById("namePeek");
  if (!name || !peek) return;
  let x = 0, y = 0, cx = 0, cy = 0, raf = null, hideTimer = null;
  const ease = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.18;
  function place(){ peek.style.left = cx + "px"; peek.style.top = cy + "px"; }
  function loop(){
    cx += (x - cx) * ease; cy += (y - cy) * ease; place();
    raf = peek.classList.contains("is-on") ? requestAnimationFrame(loop) : null;
  }
  function show(e){
    clearTimeout(hideTimer);
    x = cx = e.clientX; y = cy = e.clientY; place();
    peek.classList.add("is-on");
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function hide(){ peek.classList.remove("is-on"); }
  name.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") show(e); });
  name.addEventListener("pointermove",  e => { x = e.clientX; y = e.clientY; });
  name.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hide(); });
  // touch: a tap shows the polaroid for a moment
  name.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse") return;
    show(e); hideTimer = setTimeout(hide, 1800);
  });
  addEventListener("scroll", hide, { passive: true });
})();
