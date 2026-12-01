/* ============================================================
   Yuchen's Assistant — floating blob chat widget (front-end)
   Talks to /api/chat (serverless). Self-contained IIFE.
   ============================================================ */
(function () {
  "use strict";

  // ---- bilingual UI strings (UI follows the SITE language; replies follow
  //      whatever language the visitor types, handled server-side) ----
  const T = {
    en: {
      title: "Yuchen's Assistant",
      open: "Open chat assistant",
      close: "Close",
      dismiss: "Dismiss",
      placeholder: "Ask about Yuchen…",
      send: "Send",
      greeting: "Hi! I'm Yuchen's assistant ✨ Ask me about her work, skills, or how to get in touch.",
      hints: ["Chat with me ✨", "I can help with any questions about the portfolio 💬", "Anything you'd like to ask Yuchen?"],
      chips: [
        "What's her strongest project?",
        "Is she available for work?",
        "What can she do?",
        "What are her hobbies?",
        "她会中文吗？",
      ],
      error: "Oops, I'm a little tied up right now ✨ you can email Yuchen anytime at gaoyuchen2022uk@163.com or yuchengao22@gmail.com.",
    },
    zh: {
      title: "高语辰的小助手",
      open: "打开聊天助手",
      close: "关闭",
      dismiss: "关闭提示",
      placeholder: "问问关于高语辰的事…",
      send: "发送",
      greeting: "你好！我是高语辰的小助手 ✨ 关于她的作品、能力或联系方式，都可以问我。",
      hints: ["可以和我对话哦 ✨", "我可以帮你解决对作品集的疑问哦 💬", "有什么想问问高语辰的嘛？"],
      chips: [
        "她最强的项目是哪个？",
        "她现在找工作吗？",
        "她能做什么？",
        "她平时有什么爱好？",
        "Does she speak English?",
      ],
      error: "哎呀，我这会儿有点忙不过来～你随时可以邮件高语辰：gaoyuchen2022uk@163.com 或 yuchengao22@gmail.com ✨",
    },
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let lang = (document.documentElement.lang || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  const t = () => T[lang];

  // ---- offline brain: answers common questions from the portfolio/CV even with
  //      no serverless backend (static hosts). The live API is used first when
  //      available; this is the graceful fallback so the buttons always answer. ----
  const LOCAL_QA = [
    {
      keys: ["strong", "best", "most success", "successful", "favourite", "favorite", "impressive", "stand out", "最强", "最厉害", "最成功", "最好", "最出色", "最喜欢", "厉害", "最突出"],
      en: "Depends on the angle ✨ For data & research it's the Clarins strategy (a real 69-respondent study + full TOFU/MOFU/BOFU funnel) and her Landor (WPP) audit (quantitative gap analysis + heatmaps). For foresight, the Chinese Lifestyle Aesthetics 2035 forecast (STEPIC). For creative innovation, the LOEWE 棲 Qī collection concept; for research design, Beyond the Run (On's move into football). For real impact, Landor — her audit was adopted into the client's 2026 brand strategy. Which angle matters most to you?",
      zh: "要看哪个方面哦 ✨ 论分析与研究，是 Clarins 策略（真实 69 人调研＋完整 TOFU/MOFU/BOFU 漏斗）和她在朗涛 Landor（WPP）的竞品审计（定量差距分析＋热力图）；论前瞻预测，是《中式生活美学》2035 趋势预测（STEPIC）；论创意创新，是 LOEWE 棲 Qī 系列概念；论研究设计，是 Beyond the Run（On 进军足球）；论真实影响，是朗涛——她的审计被客户采纳进 2026 品牌策略。你更看重哪个方面呢？",
    },
    {
      keys: ["available", "availab", "hire", "hiring", "join", "start date", "looking for a", "找工作", "在找", "工作吗", "入职", "可入职", "什么时候", "求职", "机会", "招"],
      en: "Yes — she's open to brand-strategy, consumer-insight and marketing roles, available from 23 June. Easiest way to reach her: gaoyuchen2022uk@163.com or yuchengao22@gmail.com ✨",
      zh: "在的～她正在寻找品牌策略、消费者洞察与市场营销相关的机会，最早 6 月 23 日可入职。联系方式：gaoyuchen2022uk@163.com 或 yuchengao22@gmail.com（微信：yuchen_L2827）✨",
    },
    {
      keys: ["what can she do", "what does she do", "capab", "good at", "strength", "specialis", "specializ", "能做什么", "会做什么", "能力", "擅长", "技能", "会什么", "能干"],
      en: "She turns consumer & cultural insight into commercial strategy, across four areas ✨ Insight, Research & Data (surveys, netnography, Tableau/Power BI/SQL); Brand Strategy (positioning, competitive audit, funnels); Content & Culture (trend forecasting, creative concepts like LOEWE 棲 Qī); and AI & Intelligent Marketing (vibe coding, Claude/ChatGPT-accelerated research, multi-platform KOL). Bilingual EN/中文, bridging China and the West.",
      zh: "她把消费者与文化洞察转化为商业策略，主要四个方面 ✨ 洞察·研究·数据（问卷、网络民族志、Tableau/Power BI/SQL）；品牌策略（定位、竞品审计、漏斗）；内容与文化（趋势预测、LOEWE 棲 Qī 等创意概念）；AI 与智能营销（vibe coding、Claude/ChatGPT 加速研究、多平台达人）。中英双语，连接中西市场。",
    },
    {
      keys: ["chinese", "english", "mandarin", "language", "bilingual", "speak", "中文", "英文", "英语", "双语", "语言", "会说"],
      en: "Both! She's fully bilingual — native 中文 and fluent English (written & spoken), and bicultural, so she can run strategy natively for brands moving between China and the West.",
      zh: "都会！她中英双语——中文母语，英语流利（书面与口语），且双文化背景，能为往返中西市场的品牌原生地做策略。",
    },
    {
      keys: ["contact", "reach", "email", "e-mail", "wechat", "phone", "get in touch", "联系", "邮箱", "邮件", "微信", "电话", "怎么找", "怎么联系"],
      en: "Easiest is email: gaoyuchen2022uk@163.com or yuchengao22@gmail.com. She's available from 23 June ✨",
      zh: "最方便是邮箱：gaoyuchen2022uk@163.com 或 yuchengao22@gmail.com；也可微信 yuchen_L2827 / 电话 +86 158 9597 2827。最早 6 月 23 日可入职 ✨",
    },
    {
      keys: ["experience", "intern", "landor", "wpp", "unionpay", "huawei", "career", "经历", "实习", "工作经历", "履历", "朗涛", "银联", "华为"],
      en: "Her lead role: Landor (WPP) Strategy Consulting Intern (Shanghai, 2025) — her UnionPay competitor audit was adopted as a core reference for its 2026 brand strategy review, backed by a WPP China GM recommendation letter (plus a Huawei refresh). Also: consulting intern at Shanghai Chengyuan (Trip.com 'Art Healing Journey' proposal, adopted by the client), 3AM Entertainment (marketing, London — 13 proposals, 200+ KOLs, 650+ new members), Nanjing Dahui Group (influencer BD), UALCSSA President (17 events on schedule, 4 teams, partners incl. ZUCZUG & JNBY), and Sales Associate at Reiss London.",
      zh: "她的主推经历：朗涛 Landor（WPP）策略咨询实习（上海，2025）——银联竞品审计报告获采纳为 2026 年品牌策略调整核心参考，并获 WPP 中国区总经理推荐信（另参与华为焕新）。此外：上海承源咨询实习顾问（携程「艺术疗愈之旅」提案获客户采纳）、3AM Entertainment 市场实习（伦敦，13 份提案、200+ 达人、社群新增 650+）、南京大惠商务实习（达人合作）、伦艺学联主席（17 场活动全部按期落地、4 个团队，合作含 ZUCZUG、JNBY），以及 Reiss 伦敦销售顾问。",
    },
    {
      keys: ["project", "portfolio", "case stud", "her work", "what work", "作品", "项目", "案例", "做过", "成果"],
      en: "Four featured projects ✨ 1) Clarins — China content-marketing strategy (69-respondent study → TOFU/MOFU/BOFU funnel); 2) The Rise of Chinese Lifestyle Aesthetics — a 2035 trend forecast; 3) LOEWE 棲 Qī — a 衣食住行 collection co-created with Chinese 非遗 artisans; 4) Beyond the Run — a marketing development plan for On's move into football with UK Gen Z. Want details on any one?",
      zh: "四个精选项目 ✨ 1）Clarins 中国内容营销策略（69 人调研 → TOFU/MOFU/BOFU 漏斗）；2）《中式生活美学的崛起》2035 趋势预测；3）LOEWE 棲 Qī——与非遗匠人共创的「衣食住行」系列概念；4）Beyond the Run——On 进军足球、面向英国 Z 世代的营销发展计划。想了解哪一个的细节？",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["clarins", "娇韵诗"],
      en: "Clarins — China Content-Marketing Strategy (academic). She ran a real 69-respondent WeChat survey + secondary research, built personas and a content audit, and designed a full TOFU/MOFU/BOFU funnel. Key insight: Gen X women discover on Douyin (84.1%) but buy offline, and hero anti-ageing lines were under-promoted.",
      zh: "Clarins 中国内容营销策略（课程项目）。她做了真实的 69 人微信问卷＋二手研究，搭建用户画像与内容审计，并设计了完整的 TOFU/MOFU/BOFU 漏斗。关键洞察：X 世代女性在抖音种草（84.1%）但线下购买，明星抗老线宣传不足。",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["lifestyle", "aesthetic", "forecast", "trend", "2035", "stepic", "生活美学", "趋势", "预测", "前瞻"],
      en: "The Rise of Chinese Lifestyle Aesthetics — a trend forecast (academic). STEPIC analysis + netnography (Reddit/Threads/Xiaohongshu/TikTok) + a 2035 scenario. Thesis: Chinese lifestyle aesthetics (tea ritual, wellness, slow living) as emerging luxury — 'participation over ownership.'",
      zh: "《中式生活美学的崛起》趋势预测（课程项目）。STEPIC 分析＋网络民族志（Reddit/Threads/小红书/TikTok）＋2035 情景。论点：中式生活美学（茶道、康养、慢生活）成为新兴奢侈——‘参与重于拥有’。",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["loewe", "罗意威", "棲", "luxury", "奢侈", "非遗", "craft", "工艺", "xiangyunsha", "香云纱"],
      en: "LOEWE 棲 Qī — The Eastern Everyday (academic, building on her Lifestyle Aesthetics forecast). A 衣食住行 collection co-created with Chinese 非遗 artisans — kesi ready-to-wear, celadon tea objects, Song-Zen home pieces and a hero Xiangyunsha × leather bag — with a co-creation model (credited makers, royalties), a London Zen tea pop-up and VIC artisan retreats. 'Not what luxury is — how luxury feels.'",
      zh: "LOEWE 棲 Qī——东方日常（课程项目，延续她的《中式生活美学》预测）。与非遗匠人共创的「衣食住行」系列——缂丝成衣、青瓷茶器、宋式禅意家居，以及主打的香云纱 × 皮革手袋——配套共创模式（署名匠人、版税分成）、伦敦禅意茶艺快闪与 VIC 匠人之旅。「不是奢侈是什么，而是奢侈如何被感受。」",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["beyond the run", "on running", "football", "soccer", "sportswear", "mbapp", "足球", "运动品牌", "昂跑"],
      en: "Beyond the Run — a marketing development plan (academic) for On's move from running into football after signing Mbappé. She used Ansoff and brand-extension theory, visited On's Regent Street flagship, mapped the gap in a Venn diagram, and designed a mixed-methods study (40+ UK Gen Z questionnaire + industry interviews, planned for early 2027). Insight: a star's equity is borrowed, not owned — credibility must be earned from the pitch up.",
      zh: "Beyond the Run——On 签下姆巴佩、从跑步进军足球的营销发展计划（课程项目）。她运用安索夫矩阵与品牌延伸理论，实地考察 On 摄政街旗舰店，用韦恩图定位空白，并设计了混合研究方法（40+ 份英国 Z 世代问卷＋行业访谈，计划 2027 年初开展）。洞察：明星的品牌资产是借来的，信任必须从球场赢得。",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["ualcssa", "cssa", "president", "student association", "society", "leadership", "event", "partnership", "sponsor", "if you are the one", "学联", "主席", "活动", "赞助", "合作", "领导", "非诚勿扰"],
      en: "As President of the UAL Chinese Students & Scholars Association (since Feb 2025), she built brand partnerships from scratch with ZUCZUG, JNBY, Bodega Urban Market, London Square and HungryPanda, led 4 cross-functional teams to deliver 17 large-scale events on schedule, and ran two editions of the 'If You Are the One' dating show — 100M+ impressions and No. 41 on Douyin's trending list ✨",
      zh: "她自 2025 年 2 月起担任伦艺中国学联主席：从零谈下 ZUCZUG、JNBY、Bodega Urban Market、London Square、熊猫外卖等品牌合作，带领 4 个跨职能团队落地 17 场大型活动、全部按期完成，并策划了两届「非诚勿扰」——全网亿级曝光、抖音热搜第 41 位 ✨",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["trip.com", "tripcom", "chengyuan", "consulting", "consultant", "art healing", "携程", "承源", "咨询", "艺术疗愈"],
      en: "At Shanghai Chengyuan Consulting (remote intern consultant, Jul–Dec 2025) she worked on Trip.com's 'Art Healing Journey' proposal: 80+ in-depth interviews and data from 300+ consumers pinpointed two core segments — high-pressure professionals and families with children — then 5+ competitors assessed and 3 rounds of iteration with the client. The final proposal was adopted by the client ✨",
      zh: "她在上海承源咨询担任实习咨询顾问（远程，2025.07–12），负责携程「艺术疗愈之旅」战略提案：通过 80+ 深度访谈与 300+ 消费者数据锁定高压职场人与亲子家庭两类核心客群，评估 5+ 竞品并与客户 3 轮迭代，最终提案获客户采纳 ✨",
    },
    {
      boost: 2,  // names a specific project / employer → beats generic matches
      keys: ["reiss", "retail", "sales associate", "store", "visual merchandising", "零售", "门店", "销售顾问", "陈列"],
      en: "Since Oct 2025 she's been a Sales Associate at Reiss in London — cross-cultural styling advice, supporting the VM team on seasonal launches and window displays, and feeding customer fitting feedback and sell-through data back to VM and the store manager. Frontline luxury-retail insight ✨",
      zh: "她自 2025 年 10 月起在伦敦 Reiss 担任销售顾问——为多国籍顾客提供搭配建议，配合 VM 团队完成季节上新与橱窗陈列，并把顾客试穿反馈与动销数据同步给 VM 与店长。一线高端零售洞察 ✨",
    },
    {
      keys: ["education", "university", "degree", "study", "studies", "studying", "graduat", "course", "module", "学校", "大学", "学历", "毕业", "专业", "课程", "读书"],
      en: "She's studying BA Fashion Marketing and Content Creation at the University of the Arts London (Sep 2024 – Jun 2027). Core modules include Brand Marketing, International Marketing Strategy, Digital Marketing, Consumer Behaviour & Data Analytics, with live projects on Loewe, Clarins, On and Fenty Beauty ✨",
      zh: "她就读于伦敦艺术大学时尚营销与内容创作本科（2024.09–2027.06），核心课程包括品牌营销、国际营销策略、数字营销、消费者行为与数据分析，并以 Loewe、Clarins、On、Fenty Beauty 等品牌做过实战项目 ✨",
    },
    {
      boost: 2,  // documents / what referees said → beats the general experience answer
      keys: ["cv", "resume", "résumé", "download", "certificate", "certification", "recommendation", "reference", "letter", "say about", "said about", "think of her", "评价", "怎么评价", "简历", "下载", "证书", "推荐信", "认证", "推荐", "证明"],
      en: "Her CV is one click away — the 'Download CV' button. In Skills → 'Recommendation & Certificates' you can open the actual documents: a recommendation letter from Landor China's General Manager (she calls Yuchen proactive, accountable, a remarkably fast learner and a clear communicator, able to 'stand out among both her team and competitors'), and a Nanjing Dahui internship certificate (190 hours, influencer liaison and logistics). Plus Google Analytics and Adobe Photoshop certifications ✨",
      zh: "点击「下载简历」即可获取她的简历。在「技能 → 推荐与证书」里可以直接打开原件：朗涛 Landor 中国区总经理亲笔推荐信（评价她积极主动、责任心强、学习速度惊人、沟通出色，「完全具备在团队和竞争对手中脱颖而出的实力」），以及南京大惠企业集团实习证明（190 小时，负责达人对接与后勤支持）。另有谷歌分析认证与 Adobe Photoshop 视觉设计认证 ✨",
    },
    {
      keys: ["skill", "tool", "tableau", "power bi", "sql", "excel", "data", "vibe coding", "vibe", "coding", "技能", "工具", "数据", "软件"],
      en: "Skills span Business & Strategy (competitive analysis, consumer-insight research, strategic reporting), Data tools (Excel/Pivot+Lookup, Power BI, Tableau, SQL), Design (PowerPoint, Photoshop, Canva), AI (vibe coding, AI agents, Claude, ChatGPT), certifications (Google Analytics, Adobe Photoshop) and Languages (English fluent, Chinese native).",
      zh: "技能涵盖业务与战略（竞品分析、消费者洞察、战略报告）、数据工具（Excel 透视表/查找、Power BI、Tableau、SQL）、设计（PowerPoint、Photoshop、Canva）、AI（vibe coding、AI 智能体、Claude、ChatGPT）、证书（Google Analytics、Adobe Photoshop）与语言（英语流利＋中文母语）。",
    },
    {
      boost: 2,  // questions about this website itself
      keys: ["who built", "who made", "who designed", "this site", "this website", "built this", "made this", "vibe cod", "网站是谁", "这个网站", "谁做的", "谁搭的"],
      en: "She did ✨ Yuchen vibe-coded this whole bilingual site herself — the design, the EN / 中 switch, the project slide viewers, the document viewer and me, her assistant — by directing AI coding tools like Claude. It's part of her hands-on AI side, alongside her Finance AI Agents at ygfinanceai.fun.",
      zh: "是她自己做的 ✨ 这个双语网站由高语辰亲自 vibe coding 完成——设计、中英切换、项目幻灯片查看器、证书查看器，还有我这个小助手——都是她指挥 Claude 等 AI 编程工具搭出来的。这也是她 AI 实战能力的一部分，另外还有她的金融 AI 智能体：ygfinanceai.fun。",
    },
    {
      keys: ["ai agent", "ai tool", "use ai", "uses ai", "using ai", "know ai", "ai skill", "artificial intelligence", "automation", "claude", "chatgpt", "gpt", "nation ai", "ygfinanceai", "用ai", "会用ai", "智能体", "人工智能", "ai 工具", "ai工具", "ai代理"],
      en: "Yes — she uses AI daily (Claude, ChatGPT) to speed up research, synthesis and reporting, she vibe-coded this whole bilingual site (and me!) with AI coding tools, and she's built her own conversational Finance AI Agents (Supplier Payment Inquiry + Internal Expense Reimbursement) — knowledge organisation, conversation-flow design, a KPI framework, and UAT testing. Try them at ygfinanceai.fun ✨",
      zh: "会的——她每天用 AI（Claude、ChatGPT）加速研究、整合与报告，这个双语网站（包括我）也是她用 AI 编程工具 vibe coding 搭出来的，还自己搭建了对话式金融 AI 智能体（供应商付款查询＋内部费用报销）：涵盖知识梳理、对话流程设计、KPI 框架与 UAT 测试。可在 ygfinanceai.fun 体验 ✨",
    },
    {
      keys: ["good fit", "fit for", "suitable", "right fit", "right person", "适合", "合适", "胜任", "对口"],
      en: "Strong fit for consumer / marketing / brand-strategy roles ✨ real consulting at Landor (WPP) with an adopted UnionPay audit, a client-adopted Trip.com proposal (80+ interviews), end-to-end consumer-insight work (Clarins: a 69-respondent study → funnel), luxury and sportswear strategy (LOEWE 棲 Qī, On), trend forecasting, and data + AI fluency. Want me to point you to the most relevant project?",
      zh: "面向消费者／市场／品牌策略类岗位，她非常契合 ✨ 朗涛 Landor（WPP）真实咨询（银联审计被采纳）、携程提案获客户采纳（80+ 深度访谈）、端到端消费者洞察（Clarins：69 人调研→漏斗）、奢侈品与运动品牌策略（LOEWE 棲 Qī、On）、趋势预测，以及数据＋AI 能力。需要我推荐最相关的项目吗？",
    },
    {
      keys: ["interest", "hobby", "hobbies", "cook", "cooking", "food", "cuisine", "kitchen", "outside work", "for fun", "passion", "兴趣", "爱好", "做饭", "烹饪", "美食", "下厨", "厨", "生活热爱"],
      en: "Outside work she loves everyday life — especially cooking ✨ she's meticulous about picking the right cookware and ingredients for each occasion, and loves designing little things that make life easier for people around her. That same 'right tool for a real need, design around the person' instinct is exactly how she approaches human-centred, AI-assisted design — the very thread that runs through her conversational AI agents (see ygfinanceai.fun).",
      zh: "工作之外，她特别热爱生活——尤其是做饭 ✨ 会细致地为不同场景挑选合适的厨具与食材，也喜欢做些让身边人更省心的小设计。这种‘为真实需求选对工具、围绕人来设计’的直觉，正是她做以人为本、AI 助力设计的方式——同一条思路也贯穿她的对话式 AI 智能体（见 ygfinanceai.fun）。",
    },
    {
      keys: ["what role", "what roles", "what kind", "what position", "what job", "role type", "career direction", "open to", "open-minded", "what is she after", "what is she looking for", "求职方向", "找什么", "什么岗位", "岗位方向", "职位类型", "想找什么", "方向", "开放"],
      en: "She's open-minded and flexible about role type — happy to explore and adapt to the right fit ✨ Core directions: brand strategy, consumer insight, content & marketing, and increasingly AI-enabled roles (AI-assisted marketing, conversational-AI / agent design). For that AI / strategic-thinking / conversation-design / needs-insight side, see her finance AI agents at ygfinanceai.fun. Available from 23 June.",
      zh: "她对岗位类型很开放、也愿意尝试和适配——只要合适都乐意去试 ✨ 核心方向：品牌策略、消费者洞察、内容与市场营销，以及越来越多的 AI 相关岗位（AI 辅助营销、对话式 AI／智能体设计）。想看她在 AI／战略思考／对话设计／需求洞察方面的作品，可以看她的金融 AI 智能体：ygfinanceai.fun。最早 6 月 23 日可入职。",
    },
    {
      keys: ["who", "about", "introduce", "tell me about", "是谁", "介绍", "关于", "简介", "背景"],
      en: "Yuchen Gao (高语辰) is a bilingual brand strategist — a UAL Fashion Marketing & Content Creation student (graduating 2027) with commercial training across China and the UK — ex-Landor (WPP) strategy intern, UALCSSA President — who turns cultural insight into commercial strategy across beauty, luxury, travel and lifestyle ✨",
      zh: "高语辰是一名中英双语品牌策略人——伦艺时尚营销与内容创作在读（2027 毕业），在中英两地完成商业训练——前朗涛（WPP）策略实习生、伦艺学联主席——擅长把文化洞察转化为商业策略，横跨美妆、奢侈品、旅行与生活方式 ✨",
    },
  ];

  function localAnswer(text) {
    const q = (text || "").toLowerCase();
    let best = null, bestScore = 0;
    for (const item of LOCAL_QA) {
      let score = 0;
      for (const k of item.keys) if (q.indexOf(k.toLowerCase()) !== -1) score++;
      score *= item.boost || 1;
      if (score > bestScore) { bestScore = score; best = item; }
    }
    return best ? (best[lang] || best.en) : null;
  }

  // conversation history sent to the API (role/content)
  const history = [];
  let open = false;
  let hintDismissed = false;
  let started = false; // first message sent (hides starter chips)
  let lastFocus = null;

  // ---- build DOM ----
  const root = document.getElementById("assistant-root") || (() => {
    const d = document.createElement("div");
    d.id = "assistant-root";
    document.body.appendChild(d);
    return d;
  })();

  const wrap = document.createElement("div");
  wrap.className = "asst";
  wrap.innerHTML = `
    <div class="asst__hint" id="asstHint" role="status">
      <span class="asst__hint-text" id="asstHintText"></span>
      <button class="asst__hint-x" id="asstHintX" aria-label="">✕</button>
    </div>
    <div class="asst__panel" id="asstPanel" role="dialog" aria-modal="true" aria-label="">
      <div class="asst__head">
        <span class="asst__avatar" aria-hidden="true"></span>
        <span class="asst__title" id="asstTitle"></span>
        <button class="asst__close" id="asstClose" aria-label="">✕</button>
      </div>
      <div class="asst__log" id="asstLog" aria-live="polite"></div>
      <div class="asst__chips" id="asstChips"></div>
      <form class="asst__input" id="asstForm">
        <textarea class="asst__field" id="asstField" rows="1" aria-label=""></textarea>
        <button class="asst__send" id="asstSend" type="submit" aria-label="">↑</button>
      </form>
    </div>
    <button class="asst__blob" id="asstBlob" aria-haspopup="dialog" aria-expanded="false" aria-label="">
      <span class="asst__blob-shape" aria-hidden="true"></span>
      <span class="asst__blob-glyph" aria-hidden="true">✦</span>
    </button>
  `;
  root.appendChild(wrap);

  const el = (id) => wrap.querySelector("#" + id);
  const blob = el("asstBlob"),
    panel = el("asstPanel"),
    hint = el("asstHint"),
    hintText = el("asstHintText"),
    hintX = el("asstHintX"),
    log = el("asstLog"),
    chips = el("asstChips"),
    form = el("asstForm"),
    field = el("asstField"),
    sendBtn = el("asstSend");

  // ---- apply language to static labels ----
  function applyLabels() {
    el("asstTitle").textContent = t().title;
    blob.setAttribute("aria-label", t().open);
    panel.setAttribute("aria-label", t().title);
    el("asstClose").setAttribute("aria-label", t().close);
    hintX.setAttribute("aria-label", t().dismiss);
    field.setAttribute("placeholder", t().placeholder);
    field.setAttribute("aria-label", t().placeholder);
    sendBtn.setAttribute("aria-label", t().send);
  }

  // ---- hint rotation ----
  let hintIdx = 0, hintTimer = null;
  function showHint() {
    if (hintDismissed || open) return;
    hint.classList.add("is-shown");
    hintText.textContent = t().hints[0];
    hintTimer = setInterval(() => {
      if (open || hintDismissed) return;
      hintIdx = (hintIdx + 1) % t().hints.length;
      hintText.style.opacity = "0";
      setTimeout(() => {
        hintText.textContent = t().hints[hintIdx];
        hintText.style.opacity = "1";
      }, reduceMotion ? 0 : 250);
    }, 4000);
  }
  function hideHint() { hint.classList.remove("is-shown"); }
  function dismissHint() {
    hintDismissed = true;
    hideHint();
    if (hintTimer) clearInterval(hintTimer);
  }

  // ---- render helpers ----
  function addBubble(role, text) {
    const row = document.createElement("div");
    row.className = "asst__row asst__row--" + (role === "user" ? "user" : "bot");
    row.innerHTML =
      (role === "user" ? "" : '<span class="asst__row-avatar" aria-hidden="true"></span>') +
      '<div class="asst__bubble"></div>';
    // Bubbles are plain text: drop markdown bold/heading marks if the model adds them.
    const clean = role === "user" ? text : String(text).replace(/\*\*(.+?)\*\*/g, "$1").replace(/^#{1,6}\s+/gm, "");
    row.querySelector(".asst__bubble").textContent = clean;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }
  function addTyping() {
    const row = document.createElement("div");
    row.className = "asst__row asst__row--bot";
    row.innerHTML =
      '<span class="asst__row-avatar" aria-hidden="true"></span>' +
      '<div class="asst__bubble"><span class="asst__typing"><span></span><span></span><span></span></span></div>';
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    return row;
  }

  function renderChips() {
    chips.innerHTML = "";
    if (started) return;
    t().chips.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "asst__chip";
      b.textContent = c;
      b.addEventListener("click", () => send(c));
      chips.appendChild(b);
    });
  }

  // ---- open / close ----
  function openPanel() {
    open = true;
    dismissHint();
    panel.classList.add("is-open");
    blob.setAttribute("aria-expanded", "true");
    if (!log.childElementCount) addBubble("bot", t().greeting);
    renderChips();
    lastFocus = document.activeElement;
    setTimeout(() => field.focus(), 50);
  }
  function closePanel() {
    open = false;
    panel.classList.remove("is-open");
    blob.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    else blob.focus();
  }
  blob.addEventListener("click", () => (open ? closePanel() : openPanel()));
  el("asstClose").addEventListener("click", closePanel);
  hintX.addEventListener("click", dismissHint);

  // Esc closes; basic focus trap inside the panel
  document.addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") { closePanel(); return; }
    if (e.key === "Tab") {
      const f = panel.querySelectorAll('button, textarea, [href], input, [tabindex]:not([tabindex="-1"])');
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // ---- send a message ----
  async function send(text) {
    text = (text || "").trim();
    if (!text || sendBtn.disabled) return;
    if (!started) { started = true; renderChips(); }

    addBubble("user", text);
    history.push({ role: "user", content: text });
    field.value = "";
    autosize();
    sendBtn.disabled = true;
    const typing = addTyping();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-8) }),
      });
      if (!res.ok) throw new Error("chat failed");
      const data = await res.json();
      const reply = (data && data.reply) ? data.reply : (localAnswer(text) || t().error);
      typing.remove();
      addBubble("bot", reply);
      history.push({ role: "assistant", content: reply });
    } catch (err) {
      // No live backend (e.g. static host) — answer common questions locally.
      console.error("assistant /api/chat error:", err);
      typing.remove();
      const reply = localAnswer(text) || t().error;
      addBubble("bot", reply);
      history.push({ role: "assistant", content: reply });
    } finally {
      sendBtn.disabled = false;
      if (open) field.focus();
    }
  }

  form.addEventListener("submit", (e) => { e.preventDefault(); send(field.value); });
  field.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(field.value); }
  });

  function autosize() {
    field.style.height = "auto";
    field.style.height = Math.min(field.scrollHeight, 96) + "px";
  }
  field.addEventListener("input", autosize);

  // ---- react to site language toggle (watches <html lang>) ----
  new MutationObserver(() => {
    const next = (document.documentElement.lang || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
    if (next !== lang) {
      lang = next;
      applyLabels();
      if (!started && open) {
        // refresh greeting + chips if the conversation hasn't started yet
        if (log.firstElementChild) { log.innerHTML = ""; addBubble("bot", t().greeting); }
        renderChips();
      } else {
        renderChips();
      }
      if (!hintDismissed && !open) { hintIdx = 0; hintText.textContent = t().hints[0]; }
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  // ---- init ----
  applyLabels();
  renderChips();
  if (!reduceMotion) {
    setTimeout(() => { if (!open && !hintDismissed) showHint(); }, 600);
  } else {
    setTimeout(() => { if (!open && !hintDismissed) { hint.classList.add("is-shown"); hintText.textContent = t().hints[0]; } }, 600);
  }
})();
