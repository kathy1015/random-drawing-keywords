// 随机绘画主题抽签逻辑

// 数据源 (暂时所有一级分类共用这一套)
const angleGroup1 = ["正面", "侧面", "二分之一侧面"]; // 侧面将随机左右
const angleGroup2 = ["仰视", "俯视", "平视"];
const species = [
  "猫", "狮子", "老虎", "豹子", "狗", "狼", "狐狸", "马", "鹿", "牛", "羊", "熊", "猴子", "兔子", "老鼠", "鸟类", "两爬类", "鱼类"
];
const lights = [
  "正面光", "正侧光", "侧光", "逆光", "轮廓光", "蝴蝶光", "伦勃朗光", "分割光", "顶光", "底光"
];

const simpleLights = [
  "正面光", "正侧光", "侧光", "逆光", "轮廓光", "分割光", "顶光", "底光"
];

const expressions = [
  "平静", "开心", "微笑", "自信", "愤怒", "哀伤", "哭泣", "阴险", "凶狠", "害怕", "厌恶", "呆滞", "疑惑", "休息 / 睡眠", "失控", "进食"
];

const accessories = [
  "无", "眼镜", "帽子", "耳机 / 显眼耳环", "面部彩绘 / 纹身", "绷带", "伤疤", "仿生组织"
];

// 场景数据
const sceneLocations = {
  outdoor: {
    natural: [
      "山", "火山", "草地 / 田野", "森林", "海边", "湖泊 / 河流", "雪地",
      "沙漠 / 戈壁", "沼泽 / 湿地", "峡谷 / 绝壁", "花海"
    ],
    artificial: [
      "露台 / 天台 / 屋顶", "街巷", "公园", "商业区", "桥梁", "港口 / 码头", "工业区 / 仓库", "祭坛",
      "体育场 / 室外球场", "铁路 / 站台", "游乐园", "废墟 / 遗迹", "工地"
    ]
  },
  indoor: [
    "卧室", "客厅", "厨房", "办公室 / 工坊", "咖啡厅 / 甜品店", "便利店 / 购物中心 / 商场", "书房 / 图书馆",
    "餐厅", "教室", "体育馆 / 室内球馆", "浴室 / 洗手间", "博物馆 / 美术馆", "电影院 / 剧场",
    "医院 / 病房", "实验室", "地铁站 / 列车车厢"
  ]
};

const sceneLights = {
  outdoor: {
    seasons: ["春季", "夏季", "秋季", "冬季"],
    weather: {
      default: ["晴天", "阴天", "雨天", "刮风", "雾气"],
      winter: ["晴天", "阴天", "雨天", "刮风", "雾气", "雪天"]
    },
    times: ["清晨", "白天", "傍晚", "夜间"]
  },
  indoor: ["均匀暖光", "均匀冷光", "局部强光", "室外透光", "微弱光线"]
};

const scenePerspectives = [
  "平视-一点透视", "平视-两点透视", "俯瞰", "仰望"
];

const stillLife = {
  categories: {
    "食物": [
      "几何体（例：饭团、芝士）",
      "不规则块状（例：土豆、生姜）",
      "切片（例：面包片、柠檬片）",
      "条状 / 柱体（例：法棍、烤肠）",
      "颗粒堆积（例：米饭、葡萄）",
      "流体（例：果酱、可乐）",
      "环状（例：甜甜圈、鱿鱼圈）"
    ],
    "植物": [
      "树木", "灌木", "观叶植物", "单个花朵", "簇状花朵", "多肉", "菌类"
    ],
    "工具": [
      "刚性长条（例：扳手、火炬）",
      "柔性长条（例：电线）",
      "片状（例：美工刀、扇子）",
      "旋转体（例：墨水瓶、放大镜）"
    ],
    "容器": [
      "敞口 / 桶状（例：木桶、马克杯）",
      "缩口 / 细颈（例：细颈花瓶、烧瓶）",
      "盘状（例：餐盘、培养皿）",
      "方体（例：柜子、盒子）",
      "软包装（例：薯片袋、塑料袋）",
      "不规则（例：喷雾瓶、喷壶）"
    ],
    "饰品与摆件": [
      "环状 / 圆形（例：戒指、手镯）",
      "规则几何（例：水晶球、骰子）",
      "不规则 / 有机（例：贝壳、头骨）"
    ],
    "日用品": [
      "刚性长条（例：牙刷、扫把）",
      "柔性（例：毛巾、衣服）",
      "叠层（例：卷轴、一叠信）",
      "扁平/方体（例：手机、抱枕）",
      "柱体（例：蜡烛、电池）",
      "挖孔（例：剪刀、钥匙）",
      "不规则（例：背包、手柄）"
    ]
  },
  materials: [
    "物体原有材质", "光面金属", "锈蚀金属", "镜面", "木质",
    "水 / 有色液体", "冰 / 玻璃", "火 / 自发光", "史莱姆", "玉石 / 宝石",
    "塑料", "皮革", "丝绸", "普通布料", "藤编 / 草编", "纸质", "镭射 / 幻彩"
  ],
  lights: [
    "前侧光", "强烈顶光", "轮廓光", "双色光源"
  ]
};

// 状态管理
let currentCategory = null;
let avatarMode = "human"; // human or animal, default to human

// DOM 元素
const level1Section = document.getElementById("level1-selection");
const drawingModule = document.getElementById("drawing-module");
const nextBtn = document.getElementById("nextBtn");
const backBtn = document.getElementById("backBtn");
const categoryCards = document.querySelectorAll(".category-card");

const avatarModeControl = document.getElementById("avatar-mode-control"); // This is now inside the card
const segmentBtns = document.querySelectorAll(".mini-segment-btn"); // Changed class name
const speciesResultItem = document.getElementById("speciesResultItem");
const angleResultItem = document.getElementById("angleResultItem");
const lightResultItem = document.getElementById("lightResultItem");
const perspectiveResultItem = document.getElementById("perspectiveResultItem"); // New
const materialResultItem = document.getElementById("materialResultItem"); // New
const expressionResultItem = document.getElementById("expressionResultItem");
const accessoryResultItem = document.getElementById("accessoryResultItem");

const angleResultEl = document.getElementById("angleResult");
const speciesResultEl = document.getElementById("speciesResult");
const lightResultEl = document.getElementById("lightResult");
const perspectiveResultEl = document.getElementById("perspectiveResult"); // New
const materialResultEl = document.getElementById("materialResult"); // New
const expressionResultEl = document.getElementById("expressionResult");
const accessoryResultEl = document.getElementById("accessoryResult");
const poseResultEl = document.getElementById("poseResult");
const drawBtn = document.getElementById("drawBtn");

// 1. 一级分类选择逻辑
categoryCards.forEach(card => {
  card.addEventListener("click", (e) => {
    // 如果点击的是分段控制器的按钮，不要触发卡片的点击事件（避免逻辑冲突，虽然我们这里希望选中卡片）
    // 其实我们希望点击按钮时，既选中卡片，又切换模式
    // 所以这里不需要 preventDefault，只需要在按钮逻辑里处理好

    // 移除其他选中状态
    categoryCards.forEach(c => c.classList.remove("selected"));
    // 选中当前
    card.classList.add("selected");
    // 更新状态
    currentCategory = card.dataset.category;
    // 启用下一步按钮
    nextBtn.disabled = false;
  });
});

// Segmented Control 逻辑 (首页卡片内)
segmentBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation(); // 阻止冒泡，避免触发 card 的点击事件（因为我们需要单独处理选中逻辑）
    
    // 手动触发卡片选中逻辑
    const card = btn.closest(".category-card");
    if (card) {
      categoryCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      currentCategory = card.dataset.category;
      nextBtn.disabled = false;
    }

    // 移除其他选中
    segmentBtns.forEach(b => b.classList.remove("active"));
    // 选中当前
    btn.classList.add("active");
    // 更新状态
    avatarMode = btn.dataset.value;
    // updateAvatarModeUI(); // UI update not needed for result page anymore as logic is moved here
  });
});

// 2. 下一步按钮逻辑
nextBtn.addEventListener("click", () => {
  if (!currentCategory) return;
  
  // 隐藏一级分类，显示抽签模块
  level1Section.style.display = "none";
  drawingModule.style.display = "block";
  
  // 更新结果页的视觉主题
  const themeMap = {
    "role-avatar": { class: "theme-blue", name: "角色-头像" },
    "scene": { class: "theme-orange", name: "场景练习" },
    "still-life": { class: "theme-red", name: "静物写生" }
  };
  
  const theme = themeMap[currentCategory];
  if (theme) {
    // 移除所有可能的 theme class
    drawingModule.classList.remove("theme-blue", "theme-orange", "theme-green", "theme-red");
    // 添加新的 theme class
    drawingModule.classList.add(theme.class);
    
    // Body 背景色保持不变（全站通用）
    // document.body.style.backgroundColor = `var(--${theme.class}-bg)`;
    
    // 强制更新按钮颜色（虽然 CSS 应该自动生效，但为了确保安全）
    // 注意：CSS 选择器 .result.theme-blue button#drawBtn 应该已经足够覆盖，这里不做额外 JS 操作，依赖 CSS
    
    document.querySelector(".result-header h2").textContent = theme.name; // Update title
  }
  
  // Reset all display first
  speciesResultItem.style.display = "block";
  angleResultItem.style.display = "block";
  lightResultItem.style.display = "block";
  poseResultEl.parentElement.style.display = "none"; // Hide pose by default
  expressionResultItem.style.display = "none"; // Hide by default
  accessoryResultItem.style.display = "none"; // Hide by default
  perspectiveResultItem.style.display = "none"; // Hide by default
  materialResultItem.style.display = "none"; // Hide by default

  // Reset Labels (因为场景模式会修改它们)
  document.querySelector("#angleResultItem .label").textContent = "角度：";
  document.querySelector("#speciesResultItem .label").textContent = "物种：";
  document.querySelector("#lightResultItem .label").textContent = "光源：";

  if (currentCategory === "role-avatar") {
     poseResultEl.parentElement.style.display = "none"; // No pose for avatar
     expressionResultItem.style.display = "block"; // Show expression for all avatars
     
     if (avatarMode === "human") {
       speciesResultItem.style.display = "none";
       accessoryResultItem.style.display = "block"; // Show accessory for human
     } else {
       accessoryResultItem.style.display = "none"; // Hide accessory for animal
     }
  /*
  } else if (currentCategory === "role-fullbody") {
     speciesResultItem.style.display = "none"; // No species for fullbody (implied human for now or add toggle later)
     angleResultItem.style.display = "none";   // Pose site usually has angle
     poseResultEl.parentElement.style.display = "block"; // Show pose
  */
  } else if (currentCategory === "scene") {
    // 场景模式配置
    speciesResultItem.style.display = "none"; // 复用 angleResultItem 显示地点
    document.querySelector("#angleResultItem .label").textContent = "地点：";
    document.querySelector("#lightResultItem .label").textContent = "环境/光照：";
    perspectiveResultItem.style.display = "block"; // 显示透视
  } else if (currentCategory === "still-life") {
    // 静物模式配置
    speciesResultItem.style.display = "none"; // 复用 angleResultItem 显示静物类别
    document.querySelector("#angleResultItem .label").textContent = "类别：";
    materialResultItem.style.display = "block"; // 显示材质
  } else {
    // 其他分类
  }

  // 清除上一次的结果
  angleResultEl.textContent = "—";
  speciesResultEl.textContent = "—";
  lightResultEl.textContent = "—";
  expressionResultEl.textContent = "—";
  accessoryResultEl.textContent = "—";
  perspectiveResultEl.textContent = "—";
  materialResultEl.textContent = "—";
  poseResultEl.innerHTML = '<a href="#" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: none;">点击抽取查看</a>';
  
  // 重置按钮文案
  drawBtn.textContent = "出题吧！";
});

/* Removed old segment control logic and updateAvatarModeUI function */

// 返回上一步
backBtn.addEventListener("click", () => {// 恢复首页状态
  level1Section.style.display = "block";
  drawingModule.style.display = "none";
  
  // 恢复 body 背景色（虽然上面注释掉了修改逻辑，这里也注释掉以保持一致）
  // document.body.style.backgroundColor = ""; 
  
  // 重置按钮文案
  drawBtn.textContent = "出题吧！";
});

// 工具：从数组中取一个随机元素
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// 生成角度结果：第一组 + 第二组
function randomAngle() {
  const g1 = pickRandom(angleGroup1);
  const g2 = pickRandom(angleGroup2);

  // 如果第一组抽到"侧面"，则随机为左或右侧面
  let g1Final = g1;
  if (g1 === "侧面") {
    g1Final = Math.random() < 0.5 ? "左侧面" : "右侧面";
  }

  // 展示格式：第一组 × 第二组
  return `${g1Final} × ${g2}`;
}

// 3. 抽签逻辑
function drawOnce() {
  // 未来可以根据 currentCategory 使用不同数据
  // console.log("Current Category:", currentCategory);

  const angle = randomAngle();
  
  // 根据当前模式决定是否抽取物种
  let sp = "—";
  if (currentCategory === "role-avatar" && avatarMode === "human") {
    // 人类模式不显示物种，sp 保持为空或不更新 UI
    sp = "";
  /*
  } else if (currentCategory === "role-fullbody") {
     sp = "";
  */
  } else {
    // 其他情况（动物模式或其他分类）抽取物种
    sp = pickRandom(species);
  }

  // 根据分类选择光源列表
  let lightSource = lights;
  /*
  if (currentCategory === "role-fullbody" || currentCategory === "role-duo") {
    lightSource = simpleLights;
  }
  */
  
  // 场景逻辑覆盖
  if (currentCategory === "scene") {
    // 1. 决定室内还是室外 (50% 概率)
    const isOutdoor = Math.random() < 0.5;
    
    // 2. 抽取地点
    let location = "";
    if (isOutdoor) {
      // 室外：自然 vs 人造 (50% 概率)
      const isNatural = Math.random() < 0.5;
      const subLocations = isNatural ? sceneLocations.outdoor.natural : sceneLocations.outdoor.artificial;
      location = (isNatural ? "室外-自然: " : "室外-人造: ") + pickRandom(subLocations);
    } else {
      // 室内
      location = "室内: " + pickRandom(sceneLocations.indoor);
    }
    
    // 3. 抽取光照/环境
    let lightEnv = "";
    if (isOutdoor) {
      // 室外：时段 -> 季节 -> 天气 -> 一天内的时段
      const season = pickRandom(sceneLights.outdoor.seasons);
      
      let weatherList = sceneLights.outdoor.weather.default;
      if (season === "冬季") {
        weatherList = sceneLights.outdoor.weather.winter;
      }
      const weather = pickRandom(weatherList);
      
      const timeOfDay = pickRandom(sceneLights.outdoor.times);
      
      lightEnv = `${season} × ${weather} × ${timeOfDay}`;
    } else {
      // 室内：光色温
      lightEnv = pickRandom(sceneLights.indoor);
    }
    
    // 将结果赋值给对应的变量，以便后续更新 UI
    // 复用 angleResultEl 显示 location
    // 复用 lightResultEl 显示 lightEnv
    // speciesResultEl 已被隐藏
    
    // 注意：这里的 angle 变量原本是 randomAngle() 的结果，我们需要覆盖它
    // 为了不破坏原有的 const angle 定义，我们直接在更新 UI 时处理，或者这里用临时变量
    
    // Hack: 修改 angleResultEl 和 lightResultEl 的内容
    // 由于下面的 setTimeout 会覆盖 textContent，我们需要确保传入正确的值
    
    // 重新定义用于显示的变量
    var displayAngle = location; // 借用
    var displayLight = lightEnv;
    var displaySpecies = "";
    var displayExpression = "";
    var displayAccessory = "";
    var displayPerspective = pickRandom(scenePerspectives); // 透视结果
    var displayMaterial = "";
    
  } else if (currentCategory === "still-life") {
    // 静物逻辑
    // 1. 抽取大类
    const categoryKeys = Object.keys(stillLife.categories);
    const mainCategory = pickRandom(categoryKeys);
    // 2. 抽取子类
     const subCategory = pickRandom(stillLife.categories[mainCategory]);
     
     // 格式化子类显示：将 "题目（例：...）" 拆分为 "题目 <br> （例：...）"
     // 注意：这里使用 replace 将左括号前的部分和括号部分分行，或者直接替换左括号
     // 简单的做法是把中文括号或英文括号替换为 <br> + 括号
     // 这里我们假设格式统一为 "题目（例：...）"
     const formattedSubCategory = subCategory.replace(/（/, '<br><span style="font-size: 0.8em; color: var(--muted);">（').replace(/）/, '）</span>');

     var displayAngle = `${mainCategory}: ${formattedSubCategory}`; // 复用 angle 显示静物
     // 因为这里用了 innerHTML (replace 产生的 html 标签)，所以后面更新 angleResultEl 时需要用 innerHTML 而不是 textContent
     var displayMaterial = pickRandom(stillLife.materials); // 专用材质
     
     // 彩蛋逻辑：如果是自发光，光源显示特殊文案
     if (displayMaterial === "火 / 自发光") {
        var displayLight = "🔥 要啥光源！我自己就是光！";
     } else {
        var displayLight = pickRandom(stillLife.lights); // 专用光源
     }
     
     var displaySpecies = "";
    var displayExpression = "";
    var displayAccessory = "";
    var displayPerspective = "";

  } else {
    // 非场景模式，使用原有逻辑
    var displayAngle = angle;
    var displayLight = pickRandom(lightSource);
    var displaySpecies = sp;
    var displayPerspective = ""; // 非场景模式无透视
    var displayMaterial = "";
    
    // Avatar Logic
    var displayExpression = "";
    var displayAccessory = "";
    if (currentCategory === "role-avatar") {
      displayExpression = pickRandom(expressions);
      if (avatarMode === "human") {
        displayAccessory = pickRandom(accessories);
      }
    }
  }
  
  // Pose Logic
  let poseUrl = "#";
  /*
  if (currentCategory === "role-fullbody") {
      // Posemaniacs random pose URL logic could be simulated by linking to their random page or tag
      // Since they don't have a direct "random API" that returns an image easily to embed without CORS, 
      // we will link to their search or category page.
      // A better way is to link to a random 30 second drawing practice or just the homepage for now,
      // or use a specific search query if possible.
      // After checking, https://www.posemaniacs.com/en/random seems not standard, 
      // but they have "Thirty Second Drawing".
      // Let's link to the main gallery or a specific tag for now.
      
      // We can generate a random ID if we knew the range, but that's risky.
      // Let's link to the "whole body" category if it exists or just the site.
      poseUrl = "https://www.posemaniacs.com/";
  }
  */

  // 简单的过渡动画效果
  // 注意：如果是人类模式，speciesResultEl 不需要动画，因为它被隐藏了
  const elementsToAnimate = [lightResultEl];
  
  if (angleResultItem.style.display !== "none") elementsToAnimate.push(angleResultEl);
  if (speciesResultItem.style.display !== "none") elementsToAnimate.push(speciesResultEl);
  if (poseResultEl.parentElement.style.display !== "none") elementsToAnimate.push(poseResultEl);
  if (expressionResultItem.style.display !== "none") elementsToAnimate.push(expressionResultEl);
  if (accessoryResultItem.style.display !== "none") elementsToAnimate.push(accessoryResultEl);
  if (perspectiveResultItem.style.display !== "none") elementsToAnimate.push(perspectiveResultEl);
  if (materialResultItem.style.display !== "none") elementsToAnimate.push(materialResultEl);

  elementsToAnimate.forEach(el => {
    el.style.opacity = 0;
  });

  setTimeout(() => {
    if (angleResultItem.style.display !== "none") {
        // 如果是静物模式，内容可能包含 HTML 标签（换行），所以使用 innerHTML
        // 其他模式下虽然没有 HTML，用 innerHTML 也是安全的
        // 但为了严谨，可以判断是否包含 HTML 标签，或者干脆统一用 innerHTML (只要数据源是安全的)
        // 我们的数据源是硬编码的，相对安全。
        // 不过为了保险起见，只有在静物模式下且包含 HTML 时才必须用 innerHTML
        // 这里简单处理：如果 displayAngle 包含 <br>，则用 innerHTML，否则用 textContent
        if (typeof displayAngle === 'string' && displayAngle.includes('<br>')) {
            angleResultEl.innerHTML = displayAngle;
        } else {
            angleResultEl.textContent = displayAngle;
        }
    }
    
    if (speciesResultItem.style.display !== "none") speciesResultEl.textContent = displaySpecies;
    if (expressionResultItem.style.display !== "none") expressionResultEl.textContent = displayExpression;
    if (accessoryResultItem.style.display !== "none") accessoryResultEl.textContent = displayAccessory;
    if (perspectiveResultItem.style.display !== "none") perspectiveResultEl.textContent = displayPerspective;
    if (materialResultItem.style.display !== "none") materialResultEl.textContent = displayMaterial;
    
    lightResultEl.textContent = displayLight;
    
    if (poseResultEl.parentElement.style.display !== "none") {
        poseResultEl.innerHTML = `<a href="${poseUrl}" target="_blank" rel="noopener noreferrer" style="color: var(--accent); text-decoration: underline;">点击前往 Posemaniacs</a>`;
    }

    elementsToAnimate.forEach(el => {
      el.style.opacity = 1;
      el.style.transition = "opacity .25s ease-out";
    });
    
    // 改变按钮文案
    drawBtn.textContent = "换一题";
  }, 120);
}

drawBtn.addEventListener("click", drawOnce);

// 键盘快捷键：空格触发抽取 (仅在抽签模块显示时生效)
window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    // 只有当抽签模块显示时才触发
    if (drawingModule.style.display !== "none") {
      e.preventDefault();
      drawOnce();
    }
  }
});
