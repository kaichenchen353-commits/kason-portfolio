import { asset } from './asset';

export const profile = {
  name: '高凯宸',
  englishName: 'KASON',
  email: '405156765@qq.com',
  phone: '15850251235',
  city: '苏州',
};

function portfolioPage(number) {
  const src = asset('/assets/portfolio-' + String(number).padStart(2, '0') + '.webp');
  return { src, width: 2400, height: 848 };
}

function axolotlPage(number, title, caption) {
  const src = asset('/assets/axolotl-' + String(number).padStart(2, '0') + '.webp');
  return { src, width: 2880, height: 1440, title, caption };
}

export const projects = [
  {
    id: 'air-flick',
    displayName: "Air Flick",
    categoryEn: "SMART SEATING",
    tagline: "A seat that adapts.",
    summary: "Pressure sensing, adaptive support, and a connected app. Made for healthier sitting.",
    tagsEn: ["USER RESEARCH", "SMART HARDWARE"],
    notesEn: [{"title": "Sense posture", "text": "Pressure sensing, built into the seat."}, {"title": "Adaptive support", "text": "Air cushions respond to the body."}, {"title": "Stay connected", "text": "Hardware and app, one experience."}],  name: 'Air Flick', title: '让健康坐姿，成为自然习惯',
    category: '智能硬件 / 健康管理', year: '2025', color: '#5db5db',
    views: [
      { label: '正面', src: asset('/assets/air-flick-product-v2.webp') },
      { label: '背面', src: asset('/assets/air-flick-alternate.webp') },
    ],
    watermark: 'AIR FLICK',
    callouts: [{ title: '感知坐姿', text: '通过压力变化识别不同坐姿，把问题定位到具体的接触区域。' }, { title: '主动适应', text: '通过分区气囊调节支撑，让坐垫响应用户的身体变化。' }, { title: '体验闭环', text: '把硬件感知与 App 反馈连接起来，让健康管理回到日常习惯。' }],
    image: asset('/assets/air-flick-cover.webp'),
    alt: 'Air Flick 智能自适应坐垫的办公场景渲染图',
    intro: '面向青少年坐姿健康的智能自适应坐垫系统。用压力感知、气囊调节与 App 反馈，把被动提醒转化为主动适应。',
    role: '独立设计 · 用户研究 · 软硬件原型',
    tags: ['用户研究', '智能交互', 'Arduino'],
    insight: '从压力感知到坐姿干预，打通实体产品与数字界面的体验闭环。',
    originalViews: asset('/assets/air-flick-multiview.png'),
    pages: [1, 2, 3, 4, 5, 6].map(portfolioPage),
  },
  {
    id: 'bitebuddy',
    displayName: "BiteBuddy",
    categoryEn: "AI COMPANION",
    tagline: "A little more awareness.",
    summary: "A wearable companion exploring the connection between food, emotion, and everyday habits.",
    tagsEn: ["MULTIMODAL", "BEHAVIOR DESIGN"],
    notesEn: [{"title": "Sense the moment", "text": "Image, motion, and physiological signals."}, {"title": "Gentle feedback", "text": "Small interventions, right in the moment."}, {"title": "Feel the response", "text": "Touch, sound, and a simple interface."}],  name: 'BiteBuddy', title: '看见每一口背后的情绪',
    category: 'AI 陪伴 / 多模态交互', year: '2026', color: '#e58aa1',
    views: [
      { label: '正面', src: asset('/assets/bitebuddy-product-v2.webp') },
      { label: '背面', src: asset('/assets/bitebuddy-alternate.webp') },
    ],
    watermark: 'BITEBUDDY',
    callouts: [{ title: '多模态感知', text: '结合图像、IMU 与 PPG 信号，理解饮食行为发生时的情境。' }, { title: '原位干预', text: '在行为发生的当下给予反馈，探索 AI 陪伴与行为觉察的连接。' }, { title: '触觉与声音', text: '用实体按键、语音和界面反馈，让抽象的数据变得可感知。' }],
    image: asset('/assets/bitebuddy-cover.webp'),
    alt: 'BiteBuddy 智能手环在饮食场景中的佩戴效果',
    intro: '围绕无意识饮食与情绪性进食，探索智能手环与配套 App 的原位干预。将摄像头、IMU 与 PPG 信号转化为可感知的行为反馈。',
    role: '独立设计 · 探索性研究 · 服务系统设计',
    tags: ['AI 陪伴', '多模态反馈', '行为干预'],
    insight: '让数据回到具体的生活情境，帮助用户建立对饮食行为的觉察。',
    originalViews: asset('/assets/bitebuddy-multiview.png'),
    pages: [7, 8, 9, 10].map(portfolioPage),
  },
  {
    id: 'heritage',
    displayName: "Interactive Glove",
    categoryEn: "IMMERSIVE EXPERIENCE",
    tagline: "History, felt firsthand.",
    summary: "A wearable interface that connects physical gestures with an immersive cultural journey.",
    tagsEn: ["WEARABLE", "INTERACTION"],
    notesEn: [{"title": "Hands-on stories", "text": "Physical gestures become part of the story."}, {"title": "Meaningful touch", "text": "Designed around the visitor’s journey."}, {"title": "Build to learn", "text": "Sensors and soft materials, prototyped."}],  name: '身赴征途', title: '在行走中，重新连接历史',
    category: '智能交互 / 文旅体验', year: '2025', color: '#e4bd51',
    views: [
      { label: '正面', src: asset('/assets/heritage-product-v2.webp') },
      { label: '掌心', src: asset('/assets/heritage-alternate.webp') },
    ],
    watermark: '身赴征途',
    callouts: [{ title: '以身体参与', text: '让可穿戴手套成为实体动作与沉浸式叙事之间的入口。' }, { title: '交互触点', text: '结合用户旅程，把历史情境转化为用户能够主动参与的任务。' }, { title: '原型验证', text: '通过分区结构与传感器原型，验证触觉、动作和反馈的关系。' }],
    image: asset('/assets/heritage-cover.webp'),
    alt: '身赴征途智能交互手套与沉浸式文旅体验设计',
    intro: '围绕沉浸式文旅场景，探索可穿戴交互、实体手套与数字叙事的连接。把用户旅程中的行为与情绪，转化为可体验的交互触点。',
    role: '用户研究 · 交互设计 · 可穿戴原型',
    tags: ['用户旅程', '可穿戴设备', '沉浸体验'],
    insight: '把抽象的历史叙事，变成用户能够亲手参与的体验。',
    originalViews: asset('/assets/heritage-multiview.png'),
    pages: [11, 12, 13, 14].map(portfolioPage),
  },
  {
    id: 'huanian',
    displayName: "Huà Niàn",
    categoryEn: "EMOTIONAL INTERACTION",
    tagline: "Let memories grow.",
    summary: "An interactive installation that turns writing, remembrance, and care into something living.",
    tagsEn: ["EMOTIONAL DESIGN", "PROTOTYPING"],
    notesEn: [{"title": "Write it down", "text": "Give unspoken feelings a small ritual."}, {"title": "A quiet change", "text": "Writing, dissolving, and nurturing."}, {"title": "Keep growing", "text": "A living connection to memory."}],  name: '化念 Huà Niàn', title: '让未说出口的思念，继续生长',
    category: '情感交互 / 生命叙事', year: '2025', color: '#66b38c',
    views: [{ label: '主视角', src: asset('/assets/huanian-product.webp') }],
    watermark: 'HUÀ NIÀN',
    callouts: [{ title: '从书写开始', text: '为难以言说的情绪设计一个具体、能够亲手完成的表达过程。' }, { title: '把思念转化', text: '用书写、溶解与培育的过程，建立情绪和植物生长的连接。' }, { title: '继续生长', text: '将情感叙事、自然介质与装置原型放在同一个交互系统里。' }],
    image: asset('/assets/huanian-cover.webp'),
    alt: '化念装置原型：植物、书写介质与数字控制系统',
    intro: '以思念转化为核心，通过书写、溶解、培育的交互过程，将情感叙事与装置原型连接，探索人与记忆、自然之间的关系。',
    role: '独立设计 · 前期调研 · 实物模型 · 人体工程',
    tags: ['情感设计', 'Arduino', '原型验证'],
    insight: '为难以言说的情绪，设计一个能够亲手完成的表达过程。',
    pages: [16, 17, 18, 19, 20].map(portfolioPage),
  },
  {
    id: 'axolotl',
    name: 'Axolotl',
    title: '写提示词，孵一只桌宠',
    category: 'AI 交互 / 智能硬件',
    version: 'R2',
    color: '#b6acee',
    views: [
      { label: '主图', src: asset('/assets/axolotl-hero.webp'), width: 1254, height: 1254 },
      { label: '正面', src: asset('/assets/axolotl-product.webp'), width: 683, height: 759 },
      { label: '侧面', src: asset('/assets/axolotl-side.webp'), width: 304, height: 759 },
    ],
    watermark: 'AXOLOTL',
    tags: ['交互设计', '软硬件原型', 'ESP32-S3'],
    intro: '桌宠 Pip 读完提示词初稿，每次只追问一个细节。你在浏览器里对比两个版本，确认一次修改，桌上的蛋就离孵化更近一步。',
    callouts: [
      { title: '一次只问一件事', text: '写海报时，Pip 先问「谁会读这张海报？」' },
      { title: '短指令也能说清楚', text: '8 条短指令里，有 4 条明确说了怎么改，比如「只要图，不要字」。' },
      { title: '改不改，由你决定', text: '先对照两版草稿。选择继续编辑，原稿和进度都会保留。' },
    ],
    pages: [
      axolotlPage(1, 'Prompt Pal 浏览器面板与 AXO-Player R2 桌宠'),
      axolotlPage(2, '为什么让桌宠来提问', '我对比了提示词工具 AIPRM 和习惯养成应用 Finch，想看看能否用养成反馈，鼓励写作者自己判断提示词还缺什么。'),
      axolotlPage(3, '把「再具体一点」换成一个问题', '访谈中，学生很难判断要补充多少信息。Pip 每次只指出一个影响结果的缺口，例如读者是谁，再让用户检查修改是否解决了问题。'),
      axolotlPage(4, '从浏览器到桌面', '我用 ESP32-S3 搭建原型，测试按键、麦克风和 USB 通信。同一条修改记录发送两次，设备两次都应答，孵化进度只增加一次。'),
      axolotlPage(5, '把决定留给写作者', 'Prompt Pal 将重复的受众提问合并，保留两版草稿供对照。12 次界面测试中，6 次确认都推进了孵化，6 次继续编辑都保留了原进度。'),
      axolotlPage(6, '精简之后，原意还在吗？', '我从 17 条提示词里发现，短指令也能说清楚怎么改。可如果标题变短后，「欢迎新手」消失了呢？Pip 会询问这句话是否已放进副标题，让作者选择恢复、保留或重写。'),
      axolotlPage(7, '从装配到接口间隙', '我在 Blender 中检查外壳与电路板的装配关系，比较不同打印方向的耗材。USB-C 插头的间隙已做仿真，还需要用实物线缆试装。'),
    ],
  },
];

export const experiences = [
  {
    "company": "智慧芽 PatSnap",
    "department": "海外 AI SaaS · PLG",
    "role": "海外 AI 产品运营实习生（PLG）",
    "time": "2026.11 — 至今",
    "text": "参与面向海外知识产权专业用户的 AI SaaS 产品运营，围绕 IP Checking、IP Drafting 及 Patent Agent Benchmark 等业务，开展产品增长、功能推广与运营支持工作。",
    "details": [
      [
        "产品增长",
        "参与 PLG 产品增长策略执行，结合产品功能、业务场景及用户需求提炼核心卖点，推进 Landing Page、站内 Pop-up 和产品手册的设计与迭代，让功能价值在不同用户触点中得到清晰呈现。"
      ],
      [
        "数据分析",
        "参与业务数据需求梳理、产品埋点对接及数据看板建设，围绕产品使用情况建立监测视角，为后续运营分析和决策提供支持。"
      ],
      [
        "产品推广",
        "参与 Patent Agent Benchmark 相关竞品研究、测评内容整理及宣发页面建设，与产品和领域专家协同完成内容审核、页面调整与交付。"
      ],
      [
        "AI 工作流",
        "运用 Codex、Claude Code 等 AI 工具辅助竞品调研、网页原型开发和内容生产，探索基于飞书的业务信息整合与自动化工作流。"
      ],
      [
        "跨部门协作",
        "对接产品、研发及领域专家团队，参与需求同步、功能发布与交付验收，将运营侧需求整理为可沟通、可执行的交付事项，推动需求落地。"
      ]
    ]
  },
  {
    "company": "腾讯",
    "department": "CSIG 医疗健康事业部",
    "role": "交互设计实习生",
    "time": "2026.07 — 2026.08",
    "text": "参与面向老年用户的 AI 健康助手产品设计，基于产品需求和用户调研资料，负责信息架构梳理、核心功能流程设计及交互原型交付。",
    "details": [
      [
        "产品架构",
        "梳理安全守护、健康管理、家庭互联及商业服务四大功能板块，构建整体信息架构，明确核心用户任务及模块之间的衔接关系。"
      ],
      [
        "核心功能",
        "负责紧急救助、用药管理及健康自查三大模块的交互设计，覆盖 SOS 多方联动响应、AI 语音提醒和健康风险分级干预等场景。围绕“语音问答—风险判断—服务分流”，梳理不同风险等级下的后续响应路径。"
      ],
      [
        "适老体验",
        "结合老年用户的认知与操作特征，优化信息层级、操作路径和反馈机制，把调研中的需求转化为流程图、灰度图与低保真交互原型，帮助团队讨论关键场景的使用体验。"
      ],
      [
        "研发协作",
        "遵循 TDesign 设计规范参与跨团队方案评审，根据产品、研发和测试反馈迭代设计，推进交互交付与技术可行性对齐。"
      ]
    ]
  },
  {
    "company": "上海联环生物",
    "department": "上海联环生物工程设备有限公司",
    "role": "AIGC 设计实习生",
    "time": "2026.05 — 2026.06",
    "text": "参与生物工程设备的视觉表达与产品创新探索，将 AIGC 工具用于宣传内容、设备造型和控制界面原型设计。",
    "details": [
      [
        "视觉与内容",
        "使用 Midjourney、Stable Diffusion 等工具生成多模态设计方案，参与 VI 系统重构及宣传视频设计，在不同视觉方向之间进行探索、整理与方案表达。"
      ],
      [
        "设备设计",
        "围绕 GL-6000 型桌面台式玻璃发酵罐控制柜，结合 AI 参数化建模探索造型与结构表达，把生成式方案转化为可进一步讨论的产品设计方向。"
      ],
      [
        "交互原型",
        "参与智能发酵罐交互界面原型开发，将设备功能与界面信息组织结合，通过原型呈现操作流程和控制信息，辅助方案沟通。"
      ]
    ]
  },
  {
    "company": "几何蛙科技",
    "department": "上海几何蛙科技苏州分公司",
    "role": "UI 设计助理实习生",
    "time": "2025.07 — 2025.08",
    "text": "参与几何云 App 的界面与流程优化，协助主设计师和研发团队完成从页面方案到问题梳理的设计工作。",
    "details": [
      [
        "多端界面",
        "参与 iOS 手机端与 Android Pad 端的部分页面框架调整、图标更新及初始灰度图制作，关注不同设备上的信息组织和操作方式。"
      ],
      [
        "场景流程",
        "针对设计师在紧急情况下使用 App 的需求提出流程预设，与主设计师共同完善特殊场景中的交互路径，补充常规流程之外的使用考虑。"
      ],
      [
        "开发协作",
        "参与用户使用流程中的问题分析，协助工程师梳理问题分级和流程框架，为后续 Debug 与用户流程完善提供设计侧支持。"
      ]
    ]
  }
];

export const researchExperiences = [
  {
    "title": "苏作技艺数智化技术江苏省文化和旅游重点实验室",
    "meta": "省级非遗实验室 · 儿童 AR 科普项目 · UI 与交互设计",
    "text": "在面向儿童的 AR 非遗科普项目中，我负责家具展示小程序的界面与交互设计。我把浏览家具、切换场景和查看工艺介绍串成一条操作路径，让孩子可以先选一件家具，放到不同场景中观察，再了解它背后的苏作技艺。"
  },
  {
    "title": "2025 MIT Media Lab 海外教授课",
    "meta": "2025.08 — 2025.09 · 指导：Kaiho Yu，MIT Media Lab 研究员",
    "text": "围绕医疗与 VR 疗愈场景开展合作研究，参与用户深度分析和产品目标规划；研究脑电与视听干预原理，为 VR 产品后端 workflow 提出方案，并完成冥想疗愈场景的交互设计。"
  },
  {
    "title": "智能交互驾驶中的情感干预",
    "meta": "2024.09 — 2025.08 · 指导：张欣，教授",
    "text": "探索 L4 级智能驾驶情境下气味与声音对驾驶员情绪的干预。参与实验流程、模拟场景、调研问卷及气味释放与灯光产品设计，结合脑电数据和用户量表分析干预效果，协助后续国家级大创立项。"
  }
];

export const abilities = [
  { title: '用户研究', en: 'Research', icon: 'research',
    text: '从访谈、旅程与实验中，找到真正需要解决的问题。',
    tools: ['用户访谈', '用户旅程', 'Tableau'] },
  { title: '产品思维', en: 'Product', icon: 'product',
    text: '把复杂需求转化为清晰的流程、原型和体验。',
    tools: ['需求分析', 'Figma', '流程设计'] },
  { title: '设计表达', en: 'Design', icon: 'design',
    text: '以工业设计为基础，连接屏幕与真实的使用场景。',
    tools: ['Rhino', 'KeyShot', 'Adobe'] },
  { title: '原型验证', en: 'Prototype', icon: 'prototype',
    text: '用可运行、可触摸的原型，把想法放进真实体验里验证。',
    tools: ['Arduino', 'TouchDesigner', 'AIGC'] },
];
