// 随机绘画主题抽签逻辑

// 数据源 (暂时所有一级分类共用这一套)
const angleGroup1 = ["正面", "侧面", "背面", "三分之二侧面"]; // 侧面将随机左右
const angleGroup2 = ["仰视", "俯视", "平视"];
const species = [
  "猫", "狮子", "老虎", "狗", "狼", "马", "熊", "兔子", "老鼠", "麻雀", "鸟类", "青蛙", "蛇", "鱼"
];
const lights = [
  "正面光", "正侧光", "侧光", "逆光", "轮廓光", "蝴蝶光", "伦勃朗光", "分割光", "顶光", "底光"
];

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

const angleResultEl = document.getElementById("angleResult");
const speciesResultEl = document.getElementById("speciesResult");
const lightResultEl = document.getElementById("lightResult");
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
  
  // 处理角色-头像分类的特殊逻辑
  // 注意：avatarMode 现在已经在首页选择时被设置好了
  // 我们只需要根据 mode 决定是否显示 result 页面里的物种栏
  if (currentCategory === "role-avatar") {
     if (avatarMode === "human") {
       speciesResultItem.style.display = "none";
     } else {
       speciesResultItem.style.display = "block";
     }
  } else {
    // 其他分类显示物种
    speciesResultItem.style.display = "block";
  }

  // 清除上一次的结果
  angleResultEl.textContent = "—";
  speciesResultEl.textContent = "—";
  lightResultEl.textContent = "—";
});

/* Removed old segment control logic and updateAvatarModeUI function */

// 返回上一步
backBtn.addEventListener("click", () => {
  drawingModule.style.display = "none";
  level1Section.style.display = "block";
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
  } else {
    // 其他情况（动物模式或其他分类）抽取物种
    sp = pickRandom(species);
  }

  const light = pickRandom(lights);

  // 简单的过渡动画效果
  // 注意：如果是人类模式，speciesResultEl 不需要动画，因为它被隐藏了
  const elementsToAnimate = [angleResultEl, lightResultEl];
  if (speciesResultItem.style.display !== "none") {
    elementsToAnimate.push(speciesResultEl);
  }

  elementsToAnimate.forEach(el => {
    el.style.opacity = 0;
  });

  setTimeout(() => {
    angleResultEl.textContent = angle;
    if (speciesResultItem.style.display !== "none") {
      speciesResultEl.textContent = sp;
    }
    lightResultEl.textContent = light;

    elementsToAnimate.forEach(el => {
      el.style.opacity = 1;
      el.style.transition = "opacity .25s ease-out";
    });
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
