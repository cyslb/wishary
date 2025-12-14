// 全局状态管理
let giftData = [];
let userLists = [];

// DOM元素
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const priceSelect = document.getElementById('priceSelect');
const sortSelect = document.getElementById('sortSelect');
const giftGrid = document.getElementById('giftGrid');
const createListBtn = document.getElementById('createListBtn');
const listsContainer = document.getElementById('listsContainer');
const cardTitle = document.getElementById('cardTitle');
const cardMessage = document.getElementById('cardMessage');
const textColor = document.getElementById('textColor');
const cardImage = document.getElementById('cardImage');
const cardTemplate = document.getElementById('cardTemplate');
const saveCardBtn = document.getElementById('saveCardBtn');
const shareCardBtn = document.getElementById('shareCardBtn');
const cardPreview = document.getElementById('cardPreview');


// 初始化应用
function initApp() {
    loadSampleData();
    loadUserData();
    setupEventListeners();
    renderGifts();
    renderUserLists();
    updateCardPreview();
    
    // 检查是否有分享链接
    checkForSharedList();
}

// 加载示例数据
function loadSampleData() {
    if (!localStorage.getItem('giftData')) {
        giftData = [
            {
                id: 1,
                name: '智能手表',
                category: 'electronics',
                price: 899,
                likes: 156,
                references: 42,
                description: '多功能智能手表，支持心率监测和运动追踪'
            },
            {
                id: 2,
                name: '精美项链',
                category: 'fashion',
                price: 599,
                likes: 234,
                references: 67,
                description: '纯银项链，简约时尚设计'
            },
            {
                id: 3,
                name: '咖啡套装',
                category: 'home',
                price: 399,
                likes: 98,
                references: 23,
                description: '高品质咖啡壶和咖啡豆套装'
            },
            {
                id: 4,
                name: '畅销书合集',
                category: 'books',
                price: 199,
                likes: 187,
                references: 56,
                description: '年度畅销小说合集'
            },
            {
                id: 5,
                name: '护肤礼盒',
                category: 'beauty',
                price: 499,
                likes: 212,
                references: 78,
                description: '天然有机护肤产品礼盒'
            },
            {
                id: 6,
                name: '无线耳机',
                category: 'electronics',
                price: 799,
                likes: 176,
                references: 45,
                description: '主动降噪无线耳机'
            },
            {
                id: 7,
                name: '运动跑鞋',
                category: 'sports',
                price: 699,
                likes: 145,
                references: 38,
                description: '轻便透气的运动跑鞋，适合日常跑步和健身'
            },
            {
                id: 8,
                name: '香薰蜡烛套装',
                category: 'home',
                price: 299,
                likes: 112,
                references: 29,
                description: '多种香味的香薰蜡烛套装，营造温馨氛围'
            },
            {
                id: 9,
                name: '钢笔礼盒',
                category: 'fashion',
                price: 459,
                likes: 167,
                references: 43,
                description: '精致的钢笔礼盒，适合商务人士或书法爱好者'
            },
            {
                id: 10,
                name: '瑜伽垫',
                category: 'sports',
                price: 159,
                likes: 98,
                references: 26,
                description: '防滑耐磨的瑜伽垫，适合各种瑜伽练习'
            },
            {
                id: 11,
                name: '摄影书籍',
                category: 'books',
                price: 129,
                likes: 87,
                references: 21,
                description: '专业摄影技巧书籍，适合摄影爱好者学习'
            },
            {
                id: 12,
                name: '面膜套装',
                category: 'beauty',
                price: 329,
                likes: 198,
                references: 51,
                description: '补水保湿面膜套装，适合各种肤质'
            },
            {
                id: 13,
                name: '蓝牙音箱',
                category: 'electronics',
                price: 599,
                likes: 143,
                references: 37,
                description: '便携式蓝牙音箱，音质清晰，续航持久'
            },
            {
                id: 14,
                name: '运动水壶',
                category: 'sports',
                price: 89,
                likes: 76,
                references: 18,
                description: '大容量运动水壶，保温保冷，适合户外活动'
            },
            {
                id: 15,
                name: '装饰画',
                category: 'home',
                price: 399,
                likes: 105,
                references: 25,
                description: '现代简约风格的装饰画，提升家居品味'
            }
        ];
        localStorage.setItem('giftData', JSON.stringify(giftData));
    } else {
        giftData = JSON.parse(localStorage.getItem('giftData'));
    }
}

// 加载用户数据
function loadUserData() {
    if (!localStorage.getItem('userLists')) {
        userLists = [];
        localStorage.setItem('userLists', JSON.stringify(userLists));
    } else {
        userLists = JSON.parse(localStorage.getItem('userLists'));
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 导航切换
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            showSection(targetId);
        });
    });

    // 模态框控制
    closeModal.addEventListener('click', closeModalWindow);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModalWindow();
    });

    // 礼物筛选和排序
    searchInput.addEventListener('input', filterGifts);
    categorySelect.addEventListener('change', filterGifts);
    priceSelect.addEventListener('change', filterGifts);
    sortSelect.addEventListener('change', filterGifts);

    // 清单管理
    createListBtn.addEventListener('click', showCreateListForm);

    // 贺卡制作
    cardTitle.addEventListener('input', updateCardPreview);
    cardMessage.addEventListener('input', updateCardPreview);
    textColor.addEventListener('input', updateCardPreview);
    cardImage.addEventListener('change', handleCardImageChange);
    cardTemplate.addEventListener('change', updateCardPreview);
    saveCardBtn.addEventListener('click', saveCard);
    shareCardBtn.addEventListener('click', shareCard);
}

// 显示指定区域
function showSection(sectionId) {
    // 更新导航状态
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === sectionId) {
            link.classList.add('active');
        }
    });

    // 更新显示的区域
    sections.forEach(section => {
        section.classList.remove('active');
        if (section.id === sectionId.substring(1)) {
            section.classList.add('active');
        }
    });

    // 特殊处理：当回到发现礼物页面时，重新渲染礼物列表
    if (sectionId === '#discover') {
        // 恢复原始的发现礼物内容
        document.getElementById('discover').innerHTML = `
            <div class="hero">
                <h2>为您的亲友寻找完美礼物</h2>
                <p>浏览我们精心挑选的礼物推荐，创建生日清单，分享给朋友和家人。</p>
                <div class="hero-buttons">
                    <button class="btn btn-primary btn-lg">开始探索</button>
                    <button class="btn btn-outline btn-lg">查看热门</button>
                </div>
            </div>

            <!-- Filter Bar -->
            <div class="filter-bar">
                <input type="text" id="searchInput" class="search-input" placeholder="搜索礼物...">
                <select id="categorySelect" class="select-input">
                    <option value="all">全部分类</option>
                    <option value="electronics">电子产品</option>
                    <option value="fashion">时尚服饰</option>
                    <option value="home">家居用品</option>
                    <option value="books">书籍</option>
                    <option value="beauty">美妆护肤</option>
                    <option value="sports">运动户外</option>
                </select>
                <select id="priceSelect" class="select-input">
                    <option value="all">全部价格</option>
                    <option value="0-200">0-200元</option>
                    <option value="200-500">200-500元</option>
                    <option value="500-1000">500-1000元</option>
                    <option value="1000+">1000元以上</option>
                </select>
                <select id="sortSelect" class="select-input">
                    <option value="popularity">按人气排序</option>
                    <option value="rating">按评分排序</option>
                    <option value="price-asc">价格从低到高</option>
                    <option value="price-desc">价格从高到低</option>
                </select>
            </div>

            <!-- Gift Grid -->
            <div id="giftGrid" class="gift-grid"></div>
        `;
        // 重新设置事件监听器和渲染礼物
        setupEventListeners();
        renderGifts();
    }
}

// 模态框控制
function openModal() {
    modal.classList.add('show');
}

function closeModalWindow() {
    modal.classList.remove('show');
    modalBody.innerHTML = '';
}

// 用户认证功能已简化移除

// 渲染礼物列表
function renderGifts(filteredGifts = giftData) {
    giftGrid.innerHTML = '';
    
    filteredGifts.forEach(gift => {
        const giftCard = document.createElement('div');
        giftCard.className = 'gift-card';
        giftCard.innerHTML = `
            <div class="gift-image">
                <i class="fas fa-gift"></i>
            </div>
            <div class="gift-info">
                <h3 class="gift-name">${gift.name}</h3>
                <p class="gift-category">${getCategoryName(gift.category)}</p>
                <p class="gift-price">¥${gift.price}</p>
                <p class="gift-description">${gift.description}</p>
                <div class="gift-actions">
                    <button class="action-btn like-btn" data-id="${gift.id}">
                        <i class="fas fa-heart ${gift.liked ? 'liked' : ''}"></i>
                        ${gift.likes}
                    </button>
                    <button class="action-btn reference-btn" data-id="${gift.id}">
                        <i class="fas fa-quote-right"></i>
                        ${gift.references}
                    </button>
                </div>
            </div>
        `;
        giftGrid.appendChild(giftCard);
    });
    
    // 添加礼物操作事件
    setupGiftActions();
}



// 设置礼物操作事件
function setupGiftActions() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const giftId = parseInt(e.currentTarget.dataset.id);
            toggleLike(giftId);
        });
    });
    
    document.querySelectorAll('.reference-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const giftId = parseInt(e.currentTarget.dataset.id);
            addReference(giftId);
        });
    });
}

// 切换点赞状态
function toggleLike(giftId) {
    const gift = giftData.find(g => g.id === giftId);
    if (gift) {
        gift.liked = !gift.liked;
        gift.likes += gift.liked ? 1 : -1;
        localStorage.setItem('giftData', JSON.stringify(giftData));
        renderGifts();
    }
}

// 添加引用
function addReference(giftId) {
    const gift = giftData.find(g => g.id === giftId);
    if (gift) {
        gift.references += 1;
        localStorage.setItem('giftData', JSON.stringify(giftData));
        renderGifts();
    }
}

// 筛选和排序礼物
function filterGifts() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categorySelect.value;
    const priceRange = priceSelect.value;
    const sortBy = sortSelect.value;
    
    let filtered = giftData.filter(gift => {
        const matchesSearch = gift.name.toLowerCase().includes(searchTerm) || 
                             gift.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || gift.category === category;
        
        // 价格筛选
        let matchesPrice = true;
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-').map(Number);
            if (priceRange.endsWith('+')) {
                matchesPrice = gift.price >= min;
            } else {
                matchesPrice = gift.price >= min && gift.price <= max;
            }
        }
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    // 排序
    filtered.sort((a, b) => {
        switch (sortBy) {
            case 'popularity':
                return b.likes - a.likes;
            case 'rating':
                return (b.likes + b.references * 2) - (a.likes + a.references * 2);
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            default:
                return 0;
        }
    });
    
    renderGifts(filtered);
}

// 显示创建清单表单
function showCreateListForm() {
    modalBody.innerHTML = `
        <h2>创建生日清单</h2>
        <form id="createListForm" class="form">
            <div class="form-group">
                <label for="listTitle">清单标题</label>
                <input type="text" id="listTitle" required>
            </div>
            <div class="form-group">
                <label for="birthdayDate">生日日期</label>
                <input type="date" id="birthdayDate" required>
            </div>
            <div class="form-group">
                <label for="listDescription">描述</label>
                <textarea id="listDescription" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">创建</button>
        </form>
    `;
    
    document.getElementById('createListForm').addEventListener('submit', handleCreateList);
    openModal();
}

// 处理创建清单
function handleCreateList(e) {
    e.preventDefault();
    const title = document.getElementById('listTitle').value;
    const date = document.getElementById('birthdayDate').value;
    const description = document.getElementById('listDescription').value;
    
    const newList = {
        id: Date.now(),
        title,
        date,
        description,
        items: [],
        sharedWith: [],
        createdAt: new Date().toISOString()
    };
    
    userLists.push(newList);
    localStorage.setItem('userLists', JSON.stringify(userLists));
    
    closeModalWindow();
    renderUserLists();
    alert('清单创建成功！');
}

// 渲染用户清单
function renderUserLists() {
    if (userLists.length === 0) {
        listsContainer.innerHTML = '<p style="text-align: center; color: #718096;">您还没有创建任何清单</p>';
        return;
    }
    
    listsContainer.innerHTML = '';
    
    userLists.forEach(list => {
        const listCard = document.createElement('div');
        listCard.className = 'list-card creator-list-card';
        listCard.innerHTML = `
            <h3 class="list-title">${list.title}</h3>
            <p class="list-date">生日：${formatDate(list.date)}</p>
            <div class="list-items">
                ${list.items.length > 0 ? 
                    list.items.map(item => `
                        <div class="list-item">
                            <div class="item-info">
                                <input type="checkbox" class="item-checkbox" ${item.claimed ? 'checked' : ''} data-item-id="${item.id}" data-list-id="${list.id}">
                                <div class="item-details">
                                    <strong>${item.name}</strong>
                                    ${item.price > 0 ? `<span class="item-price">¥${item.price.toFixed(2)}</span>` : ''}
                                    ${item.description ? `<p class="item-description">${item.description}</p>` : ''}
                                </div>
                            </div>
                            <div class="item-actions">
                                <button class="btn btn-sm btn-danger delete-item-btn" data-item-id="${item.id}" data-list-id="${list.id}">删除</button>
                            </div>
                        </div>
                    `).join('') : 
                    '<p style="color: #718096; font-style: italic;">还没有添加礼物</p>'
                }
            </div>
            <div class="list-actions">
                <button class="btn btn-sm btn-outline add-item-btn" data-id="${list.id}">添加礼物</button>
                <button class="btn btn-sm btn-primary share-btn" data-id="${list.id}">分享</button>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${list.id}">删除</button>
            </div>
        `;
        listsContainer.appendChild(listCard);
    });
    
    // 添加事件监听器
    setupListActions();
}

// 设置清单操作事件
function setupListActions() {
    document.querySelectorAll('.add-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const listId = parseInt(e.currentTarget.dataset.id);
            showAddItemForm(listId);
        });
    });
    
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const listId = parseInt(e.currentTarget.dataset.id);
            shareList(listId);
        });
    });
    
    // 添加复选框事件监听器
    document.querySelectorAll('.item-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const listId = parseInt(e.currentTarget.dataset.listId);
            const itemId = parseInt(e.currentTarget.dataset.itemId);
            toggleItemClaimed(listId, itemId, e.currentTarget.checked);
        });
    });
    
    // 添加删除按钮事件监听器
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const listId = parseInt(e.currentTarget.dataset.id);
            deleteList(listId);
        });
    });
    
    // 添加删除单个礼物按钮事件监听器
    document.querySelectorAll('.delete-item-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const listId = parseInt(e.currentTarget.dataset.listId);
            const itemId = parseInt(e.currentTarget.dataset.itemId);
            deleteItemFromList(listId, itemId);
        });
    });
}

// 显示添加礼物表单
function showAddItemForm(listId) {
    modalBody.innerHTML = `
        <h2>添加礼物</h2>
        <form id="addItemForm" class="form">
            <div class="form-group">
                <label for="itemName">礼物名称</label>
                <input type="text" id="itemName" required>
            </div>
            <div class="form-group">
                <label for="itemPrice">价格</label>
                <input type="number" id="itemPrice" step="0.01" min="0">
            </div>
            <div class="form-group">
                <label for="itemDescription">描述</label>
                <textarea id="itemDescription" rows="2"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">添加</button>
        </form>
    `;
    
    document.getElementById('addItemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('itemName').value;
        const price = parseFloat(document.getElementById('itemPrice').value) || 0;
        const description = document.getElementById('itemDescription').value;
        
        addItemToList(listId, { name, price, description });
    });
    
    openModal();
}

// 添加礼物到清单
function addItemToList(listId, item) {
    const list = userLists.find(l => l.id === listId);
    if (list) {
        const newItem = {
            id: Date.now(),
            ...item,
            claimed: false
        };
        list.items.push(newItem);
        localStorage.setItem('userLists', JSON.stringify(userLists));
        
        // 清空表单但保持模态框打开，方便继续添加礼物
        document.getElementById('addItemForm').reset();
        renderUserLists();
        alert('礼物添加成功！\n\n模态框保持打开状态，您可以继续添加其他礼物。');
    }
}

// 切换礼物领取状态
function toggleItemClaimed(listId, itemId, isClaimed) {
    const list = userLists.find(l => l.id === listId);
    if (list) {
        const item = list.items.find(i => i.id === itemId);
        if (item) {
            item.claimed = isClaimed;
            localStorage.setItem('userLists', JSON.stringify(userLists));
            renderUserLists();
        }
    }
}

// 分享清单
function shareList(listId) {
    // 生成分享链接（简单模拟）
    const shareUrl = `${window.location.origin}${window.location.pathname}?list=${listId}`;
    
    // 复制到剪贴板
    navigator.clipboard.writeText(shareUrl).then(() => {
        alert('分享链接已复制到剪贴板！\n\n' + shareUrl);
    }).catch(err => {
        alert('分享链接：\n\n' + shareUrl);
    });
}

// 删除清单
function deleteList(listId) {
    if (confirm('确定要删除这个清单吗？此操作不可恢复。')) {
        userLists = userLists.filter(l => l.id !== listId);
        localStorage.setItem('userLists', JSON.stringify(userLists));
        renderUserLists();
        alert('清单已删除！');
    }
}

// 删除单个礼物
function deleteItemFromList(listId, itemId) {
    if (confirm('确定要删除这个礼物吗？此操作不可恢复。')) {
        const list = userLists.find(l => l.id === listId);
        if (list) {
            list.items = list.items.filter(i => i.id !== itemId);
            localStorage.setItem('userLists', JSON.stringify(userLists));
            renderUserLists();
            alert('礼物已删除！');
        }
    }
}

// 更新贺卡预览
function updateCardPreview() {
    const selectedTemplate = cardTemplate.value;
    const previewImage = cardPreview.querySelector('.preview-image') ? cardPreview.querySelector('.preview-image').outerHTML : '';
    
    cardPreview.className = `card-preview-area ${selectedTemplate}`;
    cardPreview.innerHTML = `
        <h2 class="preview-title" style="color: ${textColor.value};">${cardTitle.value || '贺卡标题'}</h2>
        <p class="preview-message" style="color: ${textColor.value};">${cardMessage.value || '写下你的祝福...'}</p>
        ${previewImage}
    `;
}

// 处理贺卡图片上传
function handleCardImageChange(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const img = document.createElement('img');
            img.src = event.target.result;
            img.className = 'preview-image';
            
            // 移除现有图片
            const existingImg = cardPreview.querySelector('.preview-image');
            if (existingImg) {
                existingImg.remove();
            }
            
            cardPreview.appendChild(img);
            updateCardPreview();
        };
        reader.readAsDataURL(file);
    }
}

// 保存贺卡
function saveCard() {
    const card = {
        id: Date.now(),
        title: cardTitle.value || '未命名贺卡',
        message: cardMessage.value || '没有祝福语',
        template: cardTemplate.value,
        textColor: textColor.value,
        image: cardPreview.querySelector('img') ? cardPreview.querySelector('img').src : null,
        createdAt: new Date().toISOString()
    };
    
    const cards = JSON.parse(localStorage.getItem('cards') || '[]');
    cards.push(card);
    localStorage.setItem('cards', JSON.stringify(cards));
    
    alert('贺卡保存成功！');
}

// 辅助函数：格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN');
}

// 辅助函数：获取类别名称
function getCategoryName(category) {
    const categories = {
        electronics: '电子产品',
        fashion: '时尚服饰',
        home: '家居用品',
        books: '书籍',
        beauty: '美妆护肤',
        sports: '运动户外'
    };
    return categories[category] || category;
}

// 检查是否有分享链接
function checkForSharedList() {
    const urlParams = new URLSearchParams(window.location.search);
    const listId = urlParams.get('list');
    if (listId) {
        showSharedList(parseInt(listId));
    }
}

// 显示分享的清单
function showSharedList(listId) {
    const list = userLists.find(l => l.id === listId);
    if (list) {
        // 创建分享视图
        const sharedView = `
            <div class="shared-list-view">
                <h2>${list.title}</h2>
                <p class="list-date">生日：${formatDate(list.date)}</p>
                ${list.description ? `<p class="list-description">${list.description}</p>` : ''}
                <div class="list-items">
                    ${list.items.map(item => `
                        <div class="shared-list-item">
                            <div class="item-info">
                                ${item.claimed ? `<span class="claimed-mark">✓</span>` : ''}
                                <h4>${item.name}</h4>
                                ${item.description ? `<p>${item.description}</p>` : ''}
                                ${item.price > 0 ? `<p class="item-price">¥${item.price}</p>` : ''}
                            </div>
                            <button class="btn btn-sm btn-primary claim-btn" data-item-id="${item.id}" ${item.claimed ? 'disabled' : ''}>
                                ${item.claimed ? '已有人认领' : '我要认领'}
                            </button>
                        </div>
                    `).join('')}
                </div>
                <div class="share-list-again">
                    <button class="btn btn-primary share-again-btn" data-list-id="${listId}">分享给其他人</button>
                </div>
            </div>
        `;
        
        // 替换发现礼物内容为分享视图
        const discoverSection = document.getElementById('discover');
        discoverSection.innerHTML = `<div class="container">${sharedView}</div>`;
        
        // 确保发现礼物部分是激活状态
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector('.nav-link[href="#discover"]').classList.add('active');
        
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        discoverSection.classList.add('active');
        
        // 添加认领按钮事件
        setupClaimButtons();
        
        // 添加再次分享按钮事件
        document.querySelector('.share-again-btn').addEventListener('click', (e) => {
            const listIdToShare = parseInt(e.target.dataset.listId);
            shareList(listIdToShare);
        });
    } else {
        alert('该清单不存在或已被删除');
    }
}

// 设置认领按钮事件
function setupClaimButtons() {
    document.querySelectorAll('.claim-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const itemId = parseInt(e.currentTarget.dataset.itemId);
            claimGift(itemId);
        });
    });
}

// 认领礼物
function claimGift(itemId) {
    // 查找包含该礼物的清单
    for (const list of userLists) {
        const item = list.items.find(i => i.id === itemId);
        if (item && !item.claimed) {
            item.claimed = true;
            localStorage.setItem('userLists', JSON.stringify(userLists));
            alert('礼物选择成功！');
            // 重新加载页面以更新状态
            window.location.reload();
            return;
        }
    }
    alert('选择失败，该礼物可能已被他人选择或不存在');
}

// 分享贺卡
function shareCard() {
    const cardPreviewHTML = cardPreview.outerHTML;
    const shareText = '我制作了一张精美的生日贺卡，快来看看吧！';
    
    if (navigator.share) {
        navigator.share({
            title: '生日贺卡',
            text: shareText,
            url: window.location.href
        }).then(() => {
            console.log('分享成功');
        }).catch((error) => {
            console.log('分享失败', error);
            fallbackShare(cardPreviewHTML, shareText);
        });
    } else {
        fallbackShare(cardPreviewHTML, shareText);
    }
}

// 分享贺卡的后备方案
function fallbackShare(cardPreviewHTML, shareText) {
    alert('您的浏览器不支持分享功能，您可以截图保存贺卡或复制链接分享。\n\n贺卡预览已复制到剪贴板，您可以粘贴到邮件或聊天中分享。');
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', initApp);