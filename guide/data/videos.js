/**
 * Heartopia 攻略站 — 视频教程数据
 * 10个本地视频教程
 */
const VIDEOS_DB = [
  {
    id: "v01",
    title: "开局首选必做五件事 — 隐藏宝物一图导航，新手上路不走歪路",
    titleEn: "Top 5 Must-Do Things for Beginners — Hidden Treasure Map & Navigation Guide",
    icon: "🎓", category: "beginner", duration: "7:40",
    desc: "新手开局必做的五件关键事情，隐藏宝物位置一图导航，帮你少走弯路快速上手。",
    descEn: "Five essential things every beginner must do, with a complete map of hidden treasure locations to help you get started quickly.",
    fileName: "【心動小鎮 攻略】開局首選必做五件事✨隱藏寶物一圖導航👍🏻新手上路不走歪路🎉【SUB字幕】.mp4",
    platform: "local",
    channel: "", channelUrl: ""
  },
  {
    id: "v02",
    title: "全新活动解析 — 冰雪季实测、隐藏食谱攻略、潮流季稀有时装、小鬼彩蛋、滑冰花式动作",
    titleEn: "Complete Event Guide — Winter Frost Season, Hidden Recipes, Rare Costumes, Easter Eggs & Ice Skating",
    icon: "❄️", category: "events", duration: "5:12",
    desc: "冰雪季活动深度实测，必拿隐藏食谱攻略，潮流季稀有时装获取方式，小鬼彩蛋触发条件，滑冰花式动作教学。",
    descEn: "In-depth Winter Frost event walkthrough: hidden recipes, rare costume unlocks, ghost Easter egg triggers, and ice skating trick guide.",
    fileName: "【心動小鎮】全新活動解析｜冰雪季實測自由度直接破表｜必拿隱藏食譜攻略｜潮流季稀有時裝｜小鬼彩蛋｜滑冰花式動作｜新手必看｜#心動小鎮 #心動小鎮禮包碼 #阿翊 #.mp4",
    platform: "local",
    channel: "阿翊", channelUrl: ""
  },
  {
    id: "v03",
    title: "新手完整攻略 — 自由建造 × 漫活经营 × 有温度的社交体验",
    titleEn: "Complete Beginner Guide — Free Building × Slow Life × Heartwarming Social Experience",
    icon: "🎓", category: "beginner", duration: "5:18",
    desc: "从地板到屋顶全手做的极致自由度展示，涵盖建造系统、慢节奏经营玩法与社交匹配机制全面解析。",
    descEn: "Full showcase of Heartopia's unparalleled creative freedom — building from floor to roof, slow-life management, and social matchmaking explained.",
    fileName: "【心動小鎮】新手完整攻略｜自由建造 × 漫活經營 × 有溫度的社交體驗｜從地板到屋頂全手做，這自由度我直接跪了｜新手必看｜#心動小鎮 #心動小鎮禮包碼 #阿翊.mp4",
    platform: "local",
    channel: "阿翊", channelUrl: ""
  },
  {
    id: "v04",
    title: "最强赚钱攻略！蘑菇、动物饲料盆位置，实用技巧帮你超快速上手",
    titleEn: "Ultimate Money-Making Guide — Mushroom & Animal Feeder Locations, Quick Start Tips",
    icon: "💰", category: "gameplay", duration: "9:00",
    desc: "最详细的赚钱攻略，涵盖蘑菇采集点、动物饲料盆全位置标注，以及超实用的快速上手技巧合集。",
    descEn: "The most detailed money-making guide: mushroom gathering spots, all animal feeder locations, and a collection of practical quick-start tips.",
    fileName: "【薏仁】心動小鎮－最強賺錢攻略！蘑菇、動物飼料盆位置，實用技巧幫助你超快速上手？.mp4",
    platform: "local",
    channel: "薏仁", channelUrl: ""
  },
  {
    id: "v05",
    title: "超级赚！新手必看赚钱攻略 — 从每日任务到每分钟800金币！",
    titleEn: "Make Money Fast! Beginner Money Guide — From Daily Tasks to 800 Gold/Minute",
    icon: "💰", category: "gameplay", duration: "7:38",
    desc: "予乐带你从零开始赚钱，从每日任务规划到高效刷金路线，实现每分钟800金币的终极目标。",
    descEn: "Start from zero and work your way up to 800 gold per minute with optimized daily task planning and efficient gold farming routes.",
    fileName: "✦心動小鎮✦超級賺！新手必看賺錢攻略｜從每日任務到每分鐘800金幣！｜予樂.mp4",
    platform: "local",
    channel: "予乐", channelUrl: ""
  },
  {
    id: "v06",
    title: "8分钟速懂心动小镇！如何杂交如何赚钱！",
    titleEn: "Understand Heartopia in 8 Minutes! How to Crossbreed & Make Money",
    icon: "⏱️", category: "beginner", duration: "8:46",
    desc: "木马为你8分钟讲透心动小镇核心玩法，花卉杂交技巧与赚钱方法一网打尽。",
    descEn: "Master Heartopia's core gameplay in just 8 minutes — flower crossbreeding techniques and money-making methods all in one video.",
    fileName: "8分鐘速懂心動小鎮!如何雜交如何賺錢!~｜木馬  #心動小鎮 #heartopia.mp4",
    platform: "local",
    channel: "木马", channelUrl: ""
  },
  {
    id: "v07",
    title: "9块地就能盖？最美南欧豪宅，内装细节堪称装潢教科书！",
    titleEn: "Build a Stunning Mediterranean Mansion on Just 9 Plots of Land!",
    icon: "🏠", category: "gameplay", duration: "11:38",
    desc: "仅用9块地打造最美南欧风格豪宅，室内装修每一处细节都堪称教科书级别，建筑党必看。",
    descEn: "Create the most beautiful Mediterranean-style mansion using only 9 plots — every interior detail is a masterclass in decoration.",
    fileName: "9塊地就能蓋？《心動小鎮》最美南歐豪宅，內裝細節堪稱裝潢教科書！.mp4",
    platform: "local",
    channel: "", channelUrl: ""
  },
  {
    id: "v08",
    title: "快速学会效率升级与赚钱！",
    titleEn: "Quick Guide to Efficient Leveling & Making Money!",
    icon: "💰", category: "gameplay", duration: "8:18",
    desc: "效率升级路线全解析，搭配最优赚钱策略，让你在最短时间内达到高等级并积累财富。",
    descEn: "Complete efficient leveling route analysis paired with optimal money-making strategies to reach high levels and accumulate wealth quickly.",
    fileName: "快速學會效率升級與賺錢!!《心動小鎮 - Heartopia》.mp4",
    platform: "local",
    channel: "", channelUrl: ""
  },
  {
    id: "v09",
    title: "20个新手容易忽略的小知识｜技巧攻略",
    titleEn: "20 Tips & Tricks Beginners Often Miss",
    icon: "💡", category: "beginner", duration: "5:10",
    desc: "整理了20个新手最容易忽略的实用小知识和隐藏技巧，看完少走80%的弯路。",
    descEn: "A curated list of 20 practical tips and hidden tricks that most beginners overlook — save yourself 80% of the learning curve.",
    fileName: "心動小鎮｜20個新手容易忽略的小知識｜技巧攻略.mp4",
    platform: "local",
    channel: "", channelUrl: ""
  },
  {
    id: "v10",
    title: "心动小镇刚开局怎么赚钱",
    titleEn: "How to Make Money Right at the Start of Heartopia",
    icon: "💰", category: "gameplay", duration: "1:05",
    desc: "开局第一天的极速赚钱思路，1分钟教会你最高效的初始金币积累方法。",
    descEn: "A rapid-fire guide to making money on your very first day — learn the most efficient early gold farming method in just 1 minute.",
    fileName: "心動小鎮剛開局怎麼賺錢 #心動小鎮 #賺錢 #heartopia.mp4",
    platform: "local",
    channel: "", channelUrl: ""
  }
];

if (typeof module !== 'undefined' && module.exports) { module.exports = VIDEOS_DB; }
