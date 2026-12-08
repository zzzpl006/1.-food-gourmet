// ============ 1. 校园化数据 ============
const categories = [
    { id: 'all', name: '全部', icon: '🍽️' },
    { id: 'canteen1', name: '一食堂', icon: '🍛' },
    { id: 'canteen2', name: '二食堂', icon: '🥘' },
    { id: 'street', name: '小吃街', icon: '🍢' },
    { id: 'fastfood', name: '快餐简餐', icon: '🍔' },
    { id: 'noodle', name: '面食粉类', icon: '🍜' },
    { id: 'drink', name: '奶茶饮品', icon: '🥤' }
];

let merchants = [
    { id: 1, name: "一食堂 · 麻辣香锅", dir: "一食堂 / 快餐", category: "canteen1", cover: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=800&auto=format&fit=crop" },
    { id: 2, name: "一食堂 · 兰州拉面", dir: "一食堂 / 面食", category: "canteen1", cover: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop" },
    { id: 3, name: "二食堂 · 黄焖鸡米饭", dir: "二食堂 / 快餐", category: "canteen2", cover: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop" },
    { id: 4, name: "二食堂 · 铁板炒饭", dir: "二食堂 / 快餐", category: "canteen2", cover: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop" },
    { id: 5, name: "后街 · 烤冷面", dir: "小吃街 / 街边摊", category: "street", cover: "https://images.unsplash.com/photo-1626804475297-41609ea2755f?q=80&w=800&auto=format&fit=crop" },
    { id: 6, name: "北门 · 蜜雪冰城", dir: "北门 / 饮品", category: "drink", cover: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop" }
];

let foods = [
    { id: 101, merchantId: 1, name: "招牌麻辣香锅", price: 18, desc: "经典微辣，荤素搭配", img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop" },
    { id: 102, merchantId: 1, name: "特辣香锅拌面", price: 22, desc: "双倍快乐，碳水管饱", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 103, merchantId: 1, name: "番茄香锅", price: 18, desc: "酸甜浓郁，不能吃辣首选", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" },
    { id: 104, merchantId: 1, name: "极品海鲜香锅", price: 35, desc: "大虾鱿鱼，奢华享受", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop" },
    { id: 201, merchantId: 2, name: "红烧牛肉面", price: 16, desc: "大片牛肉，汤底醇厚", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop" },
    { id: 202, merchantId: 2, name: "番茄鸡蛋面", price: 12, desc: "汤汁浓郁，家常味道", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 203, merchantId: 2, name: "油泼扯面", price: 14, desc: "热油一泼，香气四溢", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=600&auto=format&fit=crop" },
    { id: 204, merchantId: 2, name: "凉拌牛肉面", price: 18, desc: "夏日清爽首选", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop" },
    { id: 301, merchantId: 3, name: "微辣黄焖鸡", price: 20, desc: "肉嫩多汁，下饭神器", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" },
    { id: 302, merchantId: 3, name: "黄焖排骨", price: 25, desc: "骨香肉烂，回味无穷", img: "https://images.unsplash.com/photo-1547825407-1bcc6e6a5cf5?q=80&w=600&auto=format&fit=crop" },
    { id: 303, merchantId: 3, name: "黄焖猪蹄", price: 28, desc: "满满胶原蛋白", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" },
    { id: 401, merchantId: 4, name: "铁板黑椒牛肉炒饭", price: 15, desc: "粒粒分明，铁板焦香", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
    { id: 402, merchantId: 4, name: "培根火腿炒饭", price: 13, desc: "经典美味，绝不踩雷", img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" },
    { id: 403, merchantId: 4, name: "扬州炒饭", price: 12, desc: "配料丰富，清淡适口", img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=600&auto=format&fit=crop" },
    { id: 501, merchantId: 5, name: "豪华加肠烤冷面", price: 10, desc: "双蛋双肠，酸甜可口", img: "https://images.unsplash.com/photo-1626804475297-41609ea2755f?q=80&w=600&auto=format&fit=crop" },
    { id: 502, merchantId: 5, name: "经典烤冷面", price: 7, desc: "便宜管饱，夜宵必吃", img: "https://images.unsplash.com/photo-1626804475297-41609ea2755f?q=80&w=600&auto=format&fit=crop" },
    { id: 503, merchantId: 5, name: "火鸡面烤冷面", price: 15, desc: "变态辣挑战，敢来吗", img: "https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?q=80&w=600&auto=format&fit=crop" },
    { id: 601, merchantId: 6, name: "冰鲜柠檬水", price: 4, desc: "清爽解腻，永远的神", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop" },
    { id: 602, merchantId: 6, name: "珍珠奶茶", price: 7, desc: "Q弹珍珠，经典口味", img: "https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=600&auto=format&fit=crop" },
    { id: 603, merchantId: 6, name: "摇摇奶昔", price: 9, desc: "浓郁奶香，摇出快乐", img: "https://images.unsplash.com/photo-1572490122747-3968b75bb8fc?q=80&w=600&auto=format&fit=crop" }
];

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

    const grid = document.getElementById('foodGrid');

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #8A7B72; padding: 40px 0;">没有符合条件的菜品哦~</p>';
        return;
    }

    grid.innerHTML = filtered.map(f => `
        <div class="food-card-v2">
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

window.closeModal = function() {
    document.getElementById('resultModal').style.display = 'none';
};

// ============ 9. 添加数据弹窗 ============
const addModal = document.getElementById('addModal');
document.getElementById('navAddBtn').onclick = (e) => {
    e.preventDefault();
    addModal.style.display = 'flex';
    document.getElementById('foodMerchantSelect').innerHTML = merchants.map(m => `<option value="${m.id}">${m.name}</option>`).join('');
};
window.closeAddModal = () => addModal.style.display = 'none';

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
        showToast("商铺添加成功");
    } else {
        const mId = parseInt(document.getElementById('foodMerchantSelect').value);
        const name = document.getElementById('newFoodName').value.trim();
        const price = parseFloat(document.getElementById('newFoodPrice').value);
        const desc = document.getElementById('newFoodDesc').value.trim() || "新品尝鲜";
        if (!name || isNaN(price)) return showToast("请填写完整信息");
        foods.push({ id: Date.now(), merchantId: mId, name, price, desc, img: defCover });
        if (currentMerchant && currentMerchant.id === mId) renderFoods();
        showToast("菜品添加成功");
    }

    closeAddModal();
    document.getElementById('newMerchantName').value = '';
    document.getElementById('newMerchantDir').value = '';
    document.getElementById('newFoodName').value = '';
    document.getElementById('newFoodPrice').value = '';
    document.getElementById('newFoodDesc').value = '';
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

// 启动
initHome();
