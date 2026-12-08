// 食光机 Gourmet 校园美食推荐系统 · 业务逻辑
// ============ 1. 校园化数据 ============
const categories = [
    { id: 'all', name: '全部', icon: '🍽️' },
    { id: 'canteen1', name: '东区食堂', icon: '🍚' },
    { id: 'canteen2', name: '西区食堂', icon: '🍳' },
    { id: 'street', name: '小吃街', icon: '🍢' },
    { id: 'fastfood', name: '快餐简餐', icon: '🍔' },
    { id: 'noodle', name: '面食粉类', icon: '🍜' },
    { id: 'light', name: '清淡减脂', icon: '🥗' },
    { id: 'breakfast', name: '早餐早点', icon: '🥟' },
    { id: 'bbq', name: '烧烤夜宵', icon: '🍖' },
    { id: 'drink', name: '奶茶饮品', icon: '🥤' }
];

const SEED_MERCHANTS = [
    { id: 1, name: "东区食堂 · 麻辣香锅", dir: "东区食堂 / 快餐", category: "canteen1", cover: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "东区食堂 · 兰州拉面", dir: "东区食堂 / 面食", category: "canteen1", cover: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop" },
    { id: 3, name: "西区食堂 · 黄焖鸡米饭", dir: "西区食堂 / 快餐", category: "canteen2", cover: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" },
    { id: 4, name: "西区食堂 · 铁板炒饭", dir: "西区食堂 / 快餐", category: "canteen2", cover: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop" },
    { id: 5, name: "后街 · 烤冷面", dir: "小吃街 / 街边摊", category: "street", cover: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop" },
    { id: 6, name: "北门 · 蜜雪冰城", dir: "北门 / 饮品", category: "drink", cover: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop" },
    { id: 7, name: "西区食堂 · 轻食窗口", dir: "西区食堂 / 减脂", category: "light", cover: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop" },
    { id: 8, name: "东区食堂 · 早点铺", dir: "东区食堂 / 早餐", category: "breakfast", cover: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop" },
    { id: 9, name: "后街 · 烧烤摊", dir: "小吃街 / 夜宵", category: "bbq", cover: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=800&auto=format&fit=crop" }
];

const SEED_FOODS = [
    { id: 101, merchantId: 1, name: "招牌麻辣香锅", price: 18, desc: "经典微辣，荤素搭配", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop" },
    { id: 102, merchantId: 1, name: "特辣香锅拌面", price: 22, desc: "双倍快乐，碳水管饱", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 103, merchantId: 1, name: "番茄香锅", price: 18, desc: "酸甜浓郁，不能吃辣首选", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop" },
    { id: 104, merchantId: 1, name: "极品海鲜香锅", price: 35, desc: "大虾鱿鱼，奢华享受", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop" },
    { id: 201, merchantId: 2, name: "红烧牛肉面", price: 16, desc: "大片牛肉，汤底醇厚", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop" },
    { id: 202, merchantId: 2, name: "番茄鸡蛋面", price: 12, desc: "汤汁浓郁，家常味道", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 203, merchantId: 2, name: "油泼扯面", price: 14, desc: "热油一泼，香气四溢", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop" },
    { id: 204, merchantId: 2, name: "凉拌牛肉面", price: 18, desc: "夏日清爽首选", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 301, merchantId: 3, name: "微辣黄焖鸡", price: 20, desc: "肉嫩多汁，下饭神器", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop" },
    { id: 302, merchantId: 3, name: "黄焖排骨", price: 25, desc: "骨香肉烂，回味无穷", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" },
    { id: 303, merchantId: 3, name: "黄焖猪蹄", price: 28, desc: "满满胶原蛋白", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=600&auto=format&fit=crop" },
    { id: 401, merchantId: 4, name: "铁板黑椒牛肉炒饭", price: 15, desc: "粒粒分明，铁板焦香", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
    { id: 402, merchantId: 4, name: "培根火腿炒饭", price: 13, desc: "经典美味，绝不踩雷", img: "https://images.unsplash.com/photo-1590301157890-4810ed352733?q=80&w=600&auto=format&fit=crop" },
    { id: 403, merchantId: 4, name: "扬州炒饭", price: 12, desc: "配料丰富，清淡适口", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
    { id: 501, merchantId: 5, name: "豪华加肠烤冷面", price: 10, desc: "双蛋双肠，酸甜可口", img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=600&auto=format&fit=crop" },
    { id: 502, merchantId: 5, name: "经典烤冷面", price: 7, desc: "便宜管饱，夜宵必吃", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop" },
    { id: 503, merchantId: 5, name: "火鸡面烤冷面", price: 15, desc: "变态辣挑战，敢来吗", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 601, merchantId: 6, name: "冰鲜柠檬水", price: 4, desc: "清爽解腻，永远的神", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop" },
    { id: 602, merchantId: 6, name: "珍珠奶茶", price: 7, desc: "Q弹珍珠，经典口味", img: "https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=600&auto=format&fit=crop" },
    { id: 603, merchantId: 6, name: "摇摇奶昔", price: 9, desc: "浓郁奶香，摇出快乐", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=600&auto=format&fit=crop" },
    { id: 701, merchantId: 7, name: "鸡胸蔬菜沙拉", price: 14, desc: "低脂高蛋白，清爽饱腹", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop" },
    { id: 702, merchantId: 7, name: "清蒸时蔬拼盘", price: 12, desc: "少油少盐，家常清淡", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=600&auto=format&fit=crop" },
    { id: 703, merchantId: 7, name: "番茄菌菇汤", price: 10, desc: "鲜酸开胃，暖胃不腻", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 801, merchantId: 8, name: "鲜肉蒸饺", price: 8, desc: "皮薄馅足，热乎管饱", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop" },
    { id: 802, merchantId: 8, name: "酱香葱油饼", price: 6, desc: "外酥里软，咸香酥脆", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 803, merchantId: 8, name: "皮蛋瘦肉粥", price: 7, desc: "温润养胃，清晨一碗", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 901, merchantId: 9, name: "烤羊肉串", price: 15, desc: "炭火现烤，香辣入味", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 902, merchantId: 9, name: "蒜香烤茄子", price: 10, desc: "蒜香绵软，夜宵搭档", img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=600&auto=format&fit=crop" },
    { id: 903, merchantId: 9, name: "烤火腿肠", price: 6, desc: "焦香爆汁，解馋小串", img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?q=80&w=600&auto=format&fit=crop" }
];

const LS_M = 'sg_merchants';
const LS_F = 'sg_foods';
function loadMerchants() {
    try { const raw = localStorage.getItem(LS_M); if (raw) return JSON.parse(raw); } catch (e) {}
    return SEED_MERCHANTS.map(m => ({ ...m }));
}
function loadFoods() {
    try { const raw = localStorage.getItem(LS_F); if (raw) return JSON.parse(raw); } catch (e) {}
    return SEED_FOODS.map(f => ({ ...f }));
}
let merchants = loadMerchants();
let foods = loadFoods();
function saveMerchants() { try { localStorage.setItem(LS_M, JSON.stringify(merchants)); } catch (e) {} }
function saveFoods() { try { localStorage.setItem(LS_F, JSON.stringify(foods)); } catch (e) {} }

let currentCategory = 'all';
let currentMerchant = null;
let isRolling = false;
let selectedFood = null;
let currentSearchKeyword = '';

// ============ 2. 通用提示 ============
let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ============ 3. 轮播图控制 ============
let currentSlide = 0;
const totalSlides = 3;
const track = document.getElementById('carouselTrack');
const dots = document.querySelectorAll('.dot');
let autoSlideInterval;

window.goToSlide = function(index) {
    currentSlide = (index + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
};

document.getElementById('nextBtn').onclick = () => { goToSlide(currentSlide + 1); resetAutoSlide(); };
document.getElementById('prevBtn').onclick = () => { goToSlide(currentSlide - 1); resetAutoSlide(); };

function startAutoSlide() {
    autoSlideInterval = setInterval(() => goToSlide(currentSlide + 1), 4000);
}
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}
document.getElementById('carouselContainer').onmouseenter = () => clearInterval(autoSlideInterval);
document.getElementById('carouselContainer').onmouseleave = startAutoSlide;

// ============ 4. 视图切换 ============
window.switchView = function(viewId, categoryId = null) {
    document.querySelectorAll('.view-section').forEach(el => el.style.display = 'none');

    if (viewId === 'homeView') {
        document.getElementById('homeView').style.display = 'block';
        currentSearchKeyword = '';
        document.getElementById('navSearchInput').value = '';
    } else if (viewId === 'merchantView') {
        document.getElementById('merchantView').style.display = 'block';
        if (categoryId) {
            currentCategory = categoryId;
            currentSearchKeyword = '';
        }
        renderMerchantList();
    } else if (viewId === 'shopDetailView') {
        document.getElementById('shopDetailView').style.display = 'block';
    }
    window.scrollTo(0, 0);
};

// ============ 5. 首页渲染 ============
function renderStats() {
    const cards = document.getElementById('statCards');
    const cats = document.getElementById('statCats');
    const totalFood = foods.length;
    const totalMerchant = merchants.length;
    const avg = totalFood ? (foods.reduce((s, f) => s + Number(f.price), 0) / totalFood).toFixed(1) : '0';
    cards.innerHTML = `
        <div class="stat-card"><div class="stat-num">${totalFood}</div><div class="stat-label">菜品总数</div></div>
        <div class="stat-card"><div class="stat-num">${totalMerchant}</div><div class="stat-label">商铺总数</div></div>
        <div class="stat-card"><div class="stat-num">￥${avg}</div><div class="stat-label">平均价格</div></div>`;
    cats.innerHTML = categories.filter(c => c.id !== 'all').map(c => {
        const cnt = foods.filter(f => {
            const m = merchants.find(x => x.id === f.merchantId);
            return m && m.category === c.id;
        }).length;
        return `<span class="stat-cat-tag">${c.icon} ${c.name}<b>${cnt}</b></span>`;
    }).join('');
}

function initHome() {
    startAutoSlide();
    const grid = document.getElementById('homeCategoryGrid');
    grid.innerHTML = categories.filter(c => c.id !== 'all').map(c => `
        <div class="icon-item" onclick="switchView('merchantView', '${c.id}')">
            <div class="icon-circle">${c.icon}</div>
            <div class="icon-name">${c.name}</div>
        </div>
    `).join('');

    document.getElementById('rollHomeBtn').onclick = () => rollBlindBox(foods, 'homeBoxDisplay', 'homeResultName', 'homeResultDesc', true);
    document.getElementById('rollCategoryBtn').onclick = () => {
        const pool = categories.filter(c => c.id !== 'all');
        const cat = pool[Math.floor(Math.random() * pool.length)];
        showToast(`为你抽到：${cat.icon} ${cat.name}`);
        switchView('merchantView', cat.id);
    };

    renderStats();
}

// ============ 6. 商铺列表渲染 ============
function renderMerchantList() {
    const title = document.getElementById('merchantListTitle');

    if (currentSearchKeyword) {
        const matchedMerchants = merchants.filter(m => {
            const matchName = m.name.includes(currentSearchKeyword) || m.dir.includes(currentSearchKeyword);
            const hasFood = foods.some(f => f.merchantId === m.id && f.name.includes(currentSearchKeyword));
            return matchName || hasFood;
        });

        title.innerText = `搜索 "${currentSearchKeyword}" 的结果`;

        if (matchedMerchants.length === 0) {
            document.getElementById('merchantGrid').innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #8A7B72; padding: 40px 0;">没有找到相关商铺或美食哦~</p>`;
            return;
        }

        document.getElementById('merchantGrid').innerHTML = matchedMerchants.map(m => `
            <div class="merchant-card-v2" onclick="openShopDetail(${m.id})">
                <img src="${m.cover}" class="merchant-cover" alt="${m.name}" onerror="this.style.display='none'">
                <div class="merchant-info-v2">
                    <h3>${m.name}</h3>
                    <p>${m.dir}</p>
                </div>
            </div>
        `).join('');
        return;
    }

    const catName = categories.find(c => c.id === currentCategory)?.name || '推荐';
    title.innerText = catName + ' 商铺';
    const filtered = merchants.filter(m => currentCategory === 'all' || m.category === currentCategory);
    document.getElementById('merchantGrid').innerHTML = filtered.map(m => `
        <div class="merchant-card-v2" onclick="openShopDetail(${m.id})">
            <img src="${m.cover}" class="merchant-cover" alt="${m.name}" onerror="this.style.display='none'">
            <div class="merchant-info-v2">
                <h3>${m.name}</h3>
                <p>${m.dir}</p>
            </div>
        </div>
    `).join('');
}

// ============ 7. 详情页渲染 ============
window.openShopDetail = function(id) {
    currentMerchant = merchants.find(m => m.id === id);
    switchView('shopDetailView');

    document.getElementById('detailCover').src = currentMerchant.cover;
    document.getElementById('detailName').innerText = currentMerchant.name;
    document.getElementById('detailDesc').innerText = currentMerchant.dir;

    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    renderFoods();
};

function renderFoods() {
    const min = parseFloat(document.getElementById('minPrice').value) || 0;
    const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;

    let filtered = foods.filter(f => f.merchantId === currentMerchant.id);

    if (currentSearchKeyword) {
        filtered = filtered.filter(f => f.name.includes(currentSearchKeyword) || f.desc.includes(currentSearchKeyword));
    }

    filtered = filtered.filter(f => f.price >= min && f.price <= max);

    const rule = document.getElementById('sortRule').value;
    if (rule === 'priceAsc') filtered.sort((a, b) => a.price - b.price);
    if (rule === 'priceDesc') filtered.sort((a, b) => b.price - a.price);

    const grid = document.getElementById('foodGrid');

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #8A7B72; padding: 40px 0;">没有符合条件的菜品哦~</p>';
        return;
    }

    grid.innerHTML = filtered.map(f => `
        <div class="food-card-v2">
            <button class="food-edit-btn" title="编辑菜品" onclick="openEditFood(${f.id})">✏️</button>
            <button class="food-del-btn" title="删除菜品" onclick="deleteFood(${f.id})">🗑</button>
            <img src="${f.img}" class="food-img" alt="${f.name}" onerror="this.style.display='none'">
            <div class="food-info-v2">
                <h4>${f.name}</h4>
                <p style="font-size:12px; color:#8A7B72; margin-bottom:10px;">${f.desc}</p>
                <span class="food-price-v2">￥${f.price}</span>
            </div>
        </div>
    `).join('');
}

document.getElementById('minPrice').addEventListener('input', renderFoods);
document.getElementById('maxPrice').addEventListener('input', renderFoods);
document.getElementById('sortRule').addEventListener('change', renderFoods);

document.getElementById('rollShopBtn').onclick = () => {
    const min = parseFloat(document.getElementById('minPrice').value) || 0;
    const max = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    let pool = foods.filter(f => f.merchantId === currentMerchant.id && f.price >= min && f.price <= max);

    if (currentSearchKeyword) {
        pool = pool.filter(f => f.name.includes(currentSearchKeyword) || f.desc.includes(currentSearchKeyword));
    }

    if (pool.length === 0) return showToast("当前条件下没有美食可抽！");
    rollBlindBox(pool, 'modalResultImg', 'modalResultName', 'modalResultPrice', false);
};

// ============ 8. 盲盒逻辑 ============
let rollTimer = null;

function rollBlindBox(pool, imgId, nameId, descId, isHome) {
    if (isRolling) return;
    if (!pool || pool.length === 0) {
        showToast("当前条件下没有可抽取的美食！");
        return;
    }
    isRolling = true;

    if (isHome) {
        document.getElementById('homeBoxDisplay').classList.add('rolling');
    } else {
        document.getElementById('resultModal').style.display = 'flex';
        lockBody();
        document.getElementById('modalResultImg').innerHTML = `<div class="img-placeholder rolling">🎁</div>`;
        document.getElementById('modalResultPrice').innerText = "￥ --";
    }

    let count = 0;
    clearInterval(rollTimer);
    rollTimer = setInterval(() => {
        const temp = pool[Math.floor(Math.random() * pool.length)];

        if (isHome) {
            document.getElementById('homeResultName').innerText = temp.name;
            document.getElementById('homeResultDesc').innerText = `￥${temp.price} · ${temp.desc}`;
        } else {
            document.getElementById('modalResultName').innerText = temp.name;
            document.getElementById('modalResultPrice').innerText = `￥${temp.price}`;
        }

        count++;
        if (count > 15) {
            clearInterval(rollTimer);
            isRolling = false;
            selectedFood = temp;

            if (isHome) {
                document.getElementById('homeBoxDisplay').classList.remove('rolling');
            } else {
                document.getElementById('modalResultImg').innerHTML = `
                    <div class="img-placeholder">🍽️</div>
                    <img src="${temp.img}" onerror="this.style.display='none'">
                `;
            }
        }
    }, 80);
}

window.confirmChoice = function() {
    closeModal();
    if (selectedFood) showToast(`记录成功：今天吃 ${selectedFood.name}`);
};

function lockBody() { document.body.style.overflow = 'hidden'; }
function unlockBody() { document.body.style.overflow = ''; }

window.closeModal = function() {
    document.getElementById('resultModal').style.display = 'none';
    unlockBody();
};

// ============ 9. 添加数据弹窗 ============
const addModal = document.getElementById('addModal');
document.getElementById('navAddBtn').onclick = (e) => {
    e.preventDefault();
    addModal.style.display = 'flex';
    lockBody();
    document.getElementById('foodMerchantSelect').innerHTML = merchants.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
};
window.closeAddModal = () => { addModal.style.display = 'none'; unlockBody(); };

document.getElementById('addType').onchange = (e) => {
    const isM = e.target.value === 'merchant';
    document.getElementById('merchantForm').style.display = isM ? 'block' : 'none';
    document.getElementById('foodForm').style.display = isM ? 'none' : 'block';
};

window.saveNewItem = function() {
    const type = document.getElementById('addType').value;
    const defCover = "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop";

    if (type === 'merchant') {
        const name = document.getElementById('newMerchantName').value.trim();
        const dir = document.getElementById('newMerchantDir').value.trim();
        const category = document.getElementById('newMerchantCategory').value;
        if (!name || !dir) return showToast("请填写完整信息");
        merchants.push({ id: Date.now(), name, dir, category, cover: defCover });
        saveMerchants();
        showToast("商铺添加成功");
    } else {
        const mId = parseInt(document.getElementById('foodMerchantSelect').value);
        const name = document.getElementById('newFoodName').value.trim();
        const price = parseFloat(document.getElementById('newFoodPrice').value);
        const desc = document.getElementById('newFoodDesc').value.trim() || "新品尝鲜";
        const img = document.getElementById('newFoodImg').value.trim() || defCover;
        if (!name || isNaN(price)) return showToast("请填写完整信息");
        foods.push({ id: Date.now(), merchantId: mId, name, price, desc, img });
        saveFoods();
        if (currentMerchant && currentMerchant.id === mId) renderFoods();
        showToast("菜品添加成功");
    }

    renderStats();
    closeAddModal();
    document.getElementById('newMerchantName').value = '';
    document.getElementById('newMerchantDir').value = '';
    document.getElementById('newFoodName').value = '';
    document.getElementById('newFoodPrice').value = '';
    document.getElementById('newFoodDesc').value = '';
    document.getElementById('newFoodImg').value = '';
    document.getElementById('newFoodImgFile').value = '';
    const nPrev = document.getElementById('newFoodImgPreview');
    nPrev.style.display = 'none'; nPrev.src = '';
};

// ============ 9.5 菜品编辑 ============
let editingFood = null;

function readImageFile(file, cb) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
        const img = new Image();
        img.onload = () => {
            const maxW = 600;
            let w = img.width, h = img.height;
            if (w > maxW) { h = h * maxW / w; w = maxW; }
            const canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            canvas.getContext('2d').drawImage(img, 0, 0, w, h);
            cb(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

const editFoodImgFile = document.getElementById('editFoodImgFile');
editFoodImgFile.onchange = () => {
    readImageFile(editFoodImgFile.files[0], url => {
        document.getElementById('editFoodImg').value = url;
        const preview = document.getElementById('editFoodImgPreview');
        preview.style.display = 'block';
        preview.src = url;
    });
};

const newFoodImgFile = document.getElementById('newFoodImgFile');
newFoodImgFile.onchange = () => {
    readImageFile(newFoodImgFile.files[0], url => {
        document.getElementById('newFoodImg').value = url;
        const preview = document.getElementById('newFoodImgPreview');
        preview.style.display = 'block';
        preview.src = url;
    });
};

window.deleteFood = function(id) {
    const food = foods.find(f => f.id === id);
    if (!food) return;
    if (!confirm(`确定要删除「${food.name}」吗？删除后不可恢复。`)) return;
    foods = foods.filter(f => f.id !== id);
    saveFoods();
    renderFoods();
    renderStats();
    showToast(`已删除：${food.name}`);
};

window.openEditFood = function(id) {
    editingFood = foods.find(f => f.id === id);
    if (!editingFood) return;
    document.getElementById('editFoodName').value = editingFood.name;
    document.getElementById('editFoodPrice').value = editingFood.price;
    document.getElementById('editFoodDesc').value = editingFood.desc;
    const imgInput = document.getElementById('editFoodImg');
    const preview = document.getElementById('editFoodImgPreview');
    imgInput.value = editingFood.img || '';
    preview.style.display = editingFood.img ? 'block' : 'none';
    preview.src = editingFood.img || '';
    imgInput.oninput = () => {
        const v = imgInput.value.trim();
        preview.style.display = v ? 'block' : 'none';
        preview.src = v || '';
    };
    document.getElementById('editModal').style.display = 'flex';
    lockBody();
};

window.closeEditModal = function() {
    document.getElementById('editModal').style.display = 'none';
    unlockBody();
    editingFood = null;
};

window.saveEditFood = function() {
    if (!editingFood) return;
    const name = document.getElementById('editFoodName').value.trim();
    const price = parseFloat(document.getElementById('editFoodPrice').value);
    const desc = document.getElementById('editFoodDesc').value.trim() || editingFood.desc;
    const imgUrl = document.getElementById('editFoodImg').value.trim();
    if (!name || isNaN(price) || price < 0) return showToast("请填写完整且有效的信息");
    editingFood.name = name;
    editingFood.price = price;
    editingFood.desc = desc;
    if (imgUrl) editingFood.img = imgUrl;
    saveFoods();
    renderStats();
    closeEditModal();
    renderFoods();
    showToast("菜品已更新");
};

// ============ 10. 导航栏精准搜索 ============
window.handleNavSearch = function() {
    const keyword = document.getElementById('navSearchInput').value.trim();
    if (!keyword) return showToast("请输入你想吃的美食！");

    currentSearchKeyword = keyword;
    switchView('merchantView');
    const hasResult = merchants.some(m =>
        m.name.includes(keyword) || m.dir.includes(keyword) ||
        foods.some(f => f.merchantId === m.id && f.name.includes(keyword))
    );
    showToast(hasResult ? "已为您筛选出相关结果" : "没有找到相关美食，可先去添加");
};

document.getElementById('navSearchInput').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') handleNavSearch();
});

// ============ 11. AI 美食推荐 ============
const aiFloatBtn = document.getElementById('aiFloatBtn');
const aiChatBox = document.getElementById('aiChatBox');
const aiChatContent = document.getElementById('aiChatContent');
const aiInput = document.getElementById('aiInput');
const aiSendBtn = document.getElementById('aiSendBtn');
let aiGreeted = false;

function aiMerchantOf(mid) { return merchants.find(m => m.id === mid); }

function aiMatch(text) {
    const t = text.toLowerCase();
    const pool = foods.map(f => ({ food: f, merchant: aiMerchantOf(f.merchantId) }));

    if (t.includes('随便') || t.includes('随机') || t.includes('帮我选') || t.includes('不知道')) {
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        return { list: shuffled.slice(0, 3), reply: '交给命运，先给你挑了这几款：' };
    }
    if (t.includes('东区')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'canteen1').slice(0, 4), reply: '按“东区食堂”为你匹配：' };
    }
    if (t.includes('西区')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'canteen2').slice(0, 4), reply: '按“西区食堂”为你匹配：' };
    }
    if (t.includes('辣') || t.includes('重口') || t.includes('过瘾')) {
        return { list: pool.filter(x => (x.food.desc + x.food.name).includes('辣')).slice(0, 4), reply: '按“辣/重口”为你匹配：' };
    }
    if (t.includes('便宜') || t.includes('实惠') || t.includes('不贵') || t.includes('平价')) {
        return { list: pool.filter(x => x.food.price <= 12).slice(0, 4), reply: '按“平价实惠”为你匹配：' };
    }
    if (t.includes('面') || t.includes('粉') || t.includes('面食')) {
        return { list: pool.filter(x => (x.food.desc + x.food.name).includes('面') || (x.food.desc + x.food.name).includes('粉')).slice(0, 4), reply: '按“面食粉类”为你匹配：' };
    }
    if (t.includes('清淡') || t.includes('不辣') || t.includes('减脂') || t.includes('健康')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'light').slice(0, 4), reply: '按“清淡减脂”为你匹配：' };
    }
    if (t.includes('早餐') || t.includes('早点') || t.includes('粥') || t.includes('饺子') || t.includes('包子')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'breakfast').slice(0, 4), reply: '按“早餐早点”为你匹配：' };
    }
    if (t.includes('烧烤') || t.includes('夜宵') || t.includes('烤串') || t.includes('撸串')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'bbq').slice(0, 4), reply: '按“烧烤夜宵”为你匹配：' };
    }
    if (t.includes('奶茶') || t.includes('饮品') || t.includes('喝') || t.includes('奶')) {
        return { list: pool.filter(x => x.merchant && x.merchant.category === 'drink').slice(0, 4), reply: '按“奶茶饮品”为你匹配：' };
    }
    if (t.includes('饭') || t.includes('快餐') || t.includes('正餐')) {
        return { list: pool.filter(x => x.merchant && ['fastfood', 'canteen1', 'canteen2'].includes(x.merchant.category)).slice(0, 4), reply: '按“正餐快餐”为你匹配：' };
    }
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return { list: shuffled.slice(0, 3), reply: '没太听懂你的口味，先随便推荐几款：' };
}

function aiAddMsg(type, text, list = []) {
    const wrap = document.createElement('div');
    wrap.className = 'chat-msg ' + type;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.innerText = text;
    wrap.appendChild(bubble);

    list.forEach(x => {
        const card = document.createElement('div');
        card.className = 'chat-food';
        card.innerHTML = `
            <img src="${x.food.img}" onerror="this.style.display='none'">
            <div class="chat-food-body">
                <div class="chat-food-name">${x.food.name}</div>
                <div class="chat-food-meta">${x.merchant ? x.merchant.name : ''} · ${x.food.desc}</div>
                <div class="chat-food-price">￥${x.food.price}</div>
            </div>`;
        wrap.appendChild(card);
    });
    aiChatContent.appendChild(wrap);
    aiChatContent.scrollTop = aiChatContent.scrollHeight;
}

function aiOpenChat() {
    aiChatBox.style.display = 'flex';
    if (!aiGreeted) {
        aiGreeted = true;
        aiAddMsg('ai', '你好呀，我是美食推荐助手。告诉我你的口味（辣、便宜、清淡、面食、奶茶），或者直接说“随便帮我选”。');
    }
}

aiFloatBtn.onclick = () => {
    if (aiChatBox.style.display === 'none') aiOpenChat();
    else aiChatBox.style.display = 'none';
};
document.getElementById('aiChatClose').onclick = () => { aiChatBox.style.display = 'none'; };

function aiSend() {
    const text = aiInput.value.trim();
    if (!text) return;
    aiAddMsg('user', text);
    aiInput.value = '';
    const result = aiMatch(text);
    const reply = result.list.length ? result.reply : '暂时没有匹配到符合条件的菜品，可以换个口味词试试，或者说“随便帮我选”。';
    setTimeout(() => aiAddMsg('ai', reply, result.list), 300);
}
aiSendBtn.onclick = aiSend;
aiInput.addEventListener('keydown', e => { if (e.key === 'Enter') aiSend(); });

// 点击遮罩空白处关闭弹窗
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
        if (e.target !== overlay) return;
        if (overlay.id === 'addModal') closeAddModal();
        else if (overlay.id === 'editModal') closeEditModal();
        else if (overlay.id === 'resultModal') closeModal();
    });
});

// ============ 12. 本地演示登录 ============
const DEMO_ACCOUNT = { user: 'admin', pass: '123456' };
const LS_LOGIN = 'sg_logged_in';
const loginOverlay = document.getElementById('loginOverlay');
const loginError = document.getElementById('loginError');

function hideLogin() { loginOverlay.classList.add('hide'); }
function showLogin() { loginOverlay.classList.remove('hide'); }

function checkLogin() {
    try { if (localStorage.getItem(LS_LOGIN) === '1') hideLogin(); } catch (e) {}
}

function doLogin() {
    const u = document.getElementById('loginUser').value.trim();
    const p = document.getElementById('loginPass').value.trim();
    if (u === DEMO_ACCOUNT.user && p === DEMO_ACCOUNT.pass) {
        try { localStorage.setItem(LS_LOGIN, '1'); } catch (e) {}
        loginError.innerText = '';
        hideLogin();
        showToast('登录成功，欢迎回来');
    } else {
        loginError.innerText = '账号或密码错误，请重试';
    }
}

document.getElementById('loginBtn').onclick = doLogin;
document.getElementById('loginUser').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });
document.getElementById('loginPass').addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

document.getElementById('logoutBtn').onclick = () => {
    try { localStorage.removeItem(LS_LOGIN); } catch (e) {}
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
    loginError.innerText = '';
    showLogin();
};

checkLogin();

// 启动
initHome();
