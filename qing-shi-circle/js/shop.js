// 食材商城模块
(function() {
    // 模拟数据
    let products = [];
    let cart = [];
    let currentUser = null;
    
    // DOM元素
    let productsList;
    let cartModal;
    let cartItems;
    let cartTotal;
    let checkoutBtn;
    let closeCartBtn;
    
    // 初始化函数
    function initShopModule() {
        // 获取DOM元素
        productsList = document.getElementById('productsList');
        cartModal = document.getElementById('cartModal');
        cartItems = document.getElementById('cartItems');
        cartTotal = document.getElementById('cartTotal');
        checkoutBtn = document.getElementById('checkoutBtn');
        closeCartBtn = document.getElementById('closeCartBtn');
        
        // 绑定事件
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', checkout);
        }
        
        if (closeCartBtn) {
            closeCartBtn.addEventListener('click', closeCart);
        }
        
        // 模态框关闭按钮
        const closeButtons = document.querySelectorAll('#cartModal .close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', closeCart);
        });
        
        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target === cartModal) {
                closeCart();
            }
        });
        
        // 加载用户信息
        loadCurrentUser();
        
        // 加载商品数据
        loadProducts();
        
        // 加载购物车数据
        loadCart();
        
        // 渲染商品列表
        renderProducts();
        
        // 更新购物车UI
        updateCartUI();
    }
    
    // 加载当前用户信息
    function loadCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        if (userStr) {
            currentUser = JSON.parse(userStr);
        }
    }
    
    // 加载商品数据
    function loadProducts() {
        const savedProducts = localStorage.getItem('shopProducts');
        if (savedProducts) {
            products = JSON.parse(savedProducts);
        } else {
            // 初始化一些示例商品
            products = [
                {
                    id: 1,
                    name: '有机西兰花',
                    category: '蔬菜',
                    price: 12.8,
                    unit: '500g',
                    image: 'https://picsum.photos/seed/broccoli/300/300.jpg',
                    description: '新鲜有机西兰花，富含维生素C和纤维，适合各种烹饪方式',
                    stock: 50,
                    rating: 4.8,
                    sold: 128
                },
                {
                    id: 2,
                    name: '低脂鸡胸肉',
                    category: '肉类',
                    price: 28.9,
                    unit: '300g',
                    image: 'https://picsum.photos/seed/chicken/300/300.jpg',
                    description: '优质低脂鸡胸肉，高蛋白低脂肪，健身人士的理想选择',
                    stock: 30,
                    rating: 4.9,
                    sold: 256
                },
                {
                    id: 3,
                    name: '藜麦',
                    category: '谷物',
                    price: 35.0,
                    unit: '500g',
                    image: 'https://picsum.photos/seed/quinoa/300/300.jpg',
                    description: '进口优质藜麦，完全蛋白质来源，富含多种氨基酸和矿物质',
                    stock: 40,
                    rating: 4.7,
                    sold: 189
                },
                {
                    id: 4,
                    name: '牛油果',
                    category: '水果',
                    price: 18.8,
                    unit: '2个',
                    image: 'https://picsum.photos/seed/avocado/300/300.jpg',
                    description: '墨西哥进口牛油果，富含健康脂肪和纤维，口感绵密',
                    stock: 60,
                    rating: 4.6,
                    sold: 342
                },
                {
                    id: 5,
                    name: '希腊酸奶',
                    category: '乳制品',
                    price: 22.5,
                    unit: '200g×4杯',
                    image: 'https://picsum.photos/seed/yogurt/300/300.jpg',
                    description: '高蛋白希腊酸奶，无添加糖，富含益生菌，适合早餐或加餐',
                    stock: 45,
                    rating: 4.8,
                    sold: 198
                },
                {
                    id: 6,
                    name: '混合坚果',
                    category: '坚果',
                    price: 42.0,
                    unit: '300g',
                    image: 'https://picsum.photos/seed/nuts/300/300.jpg',
                    description: '精选混合坚果，包含核桃、杏仁、腰果等，富含健康脂肪和蛋白质',
                    stock: 35,
                    rating: 4.9,
                    sold: 267
                },
                {
                    id: 7,
                    name: '三文鱼',
                    category: '海鲜',
                    price: 68.0,
                    unit: '200g',
                    image: 'https://picsum.photos/seed/salmon/300/300.jpg',
                    description: '挪威进口三文鱼，富含Omega-3脂肪酸，肉质鲜美',
                    stock: 25,
                    rating: 4.9,
                    sold: 145
                },
                {
                    id: 8,
                    name: '菠菜',
                    category: '蔬菜',
                    price: 8.5,
                    unit: '300g',
                    image: 'https://picsum.photos/seed/spinach/300/300.jpg',
                    description: '新鲜有机菠菜，富含铁质和维生素，适合沙拉或清炒',
                    stock: 55,
                    rating: 4.5,
                    sold: 176
                }
            ];
            saveProducts();
        }
    }
    
    // 保存商品数据
    function saveProducts() {
        localStorage.setItem('shopProducts', JSON.stringify(products));
    }
    
    // 加载购物车数据
    function loadCart() {
        const savedCart = localStorage.getItem('shoppingCart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        }
    }
    
    // 保存购物车数据
    function saveCart() {
        localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }
    
    // 渲染商品列表
    function renderProducts() {
        if (!productsList) return;
        
        if (products.length === 0) {
            productsList.innerHTML = `
                <div class="empty-products">
                    <h3>暂无商品</h3>
                    <p>商品正在上架中，敬请期待</p>
                </div>
            `;
            return;
        }
        
        productsList.innerHTML = '';
        
        products.forEach(product => {
            const productElement = createProductElement(product);
            productsList.appendChild(productElement);
        });
    }
    
    // 创建商品元素
    function createProductElement(product) {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-card ant-card';
        
        // 检查是否在购物车中
        const cartItem = cart.find(item => item.productId === product.id);
        const quantity = cartItem ? cartItem.quantity : 0;
        
        productDiv.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="rating-stars">${renderRatingStars(product.rating)}</span>
                    <span class="rating-value">${product.rating}</span>
                    <span class="sold-count">已售${product.sold}</span>
                </div>
                <p class="product-description">${product.description}</p>
                <div class="product-price">
                    <span class="price-symbol">¥</span>
                    <span class="price-value">${product.price.toFixed(2)}</span>
                    <span class="price-unit">/${product.unit}</span>
                </div>
                <div class="product-stock">库存: ${product.stock}${product.unit}</div>
            </div>
            <div class="product-actions">
                ${quantity > 0 ? `
                    <div class="quantity-control">
                        <button class="quantity-btn decrease-btn" data-product-id="${product.id}">-</button>
                        <span class="quantity-value">${quantity}</span>
                        <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                    </div>
                ` : `
                    <button class="add-to-cart-btn ant-btn ant-btn-primary" data-product-id="${product.id}">加入购物车</button>
                `}
            </div>
        `;
        
        // 绑定加入购物车按钮事件
        const addToCartBtn = productDiv.querySelector('.add-to-cart-btn');
        if (addToCartBtn) {
            addToCartBtn.addEventListener('click', () => addToCart(product.id));
        }
        
        // 绑定增加数量按钮事件
        const increaseBtn = productDiv.querySelector('.increase-btn');
        if (increaseBtn) {
            increaseBtn.addEventListener('click', () => increaseQuantity(product.id));
        }
        
        // 绑定减少数量按钮事件
        const decreaseBtn = productDiv.querySelector('.decrease-btn');
        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', () => decreaseQuantity(product.id));
        }
        
        return productDiv;
    }
    
    // 渲染评分星星
    function renderRatingStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStar;
        
        let stars = '';
        for (let i = 0; i < fullStars; i++) {
            stars += '★';
        }
        if (halfStar) {
            stars += '☆';
        }
        for (let i = 0; i < emptyStars; i++) {
            stars += '☆';
        }
        
        return stars;
    }
    
    // 添加到购物车
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        if (product.stock <= 0) {
            showNotification('商品库存不足', 'warning');
            return;
        }
        
        const existingItem = cart.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                productId: productId,
                quantity: 1
            });
        }
        
        saveCart();
        renderProducts();
        updateCartUI();
        
        showNotification(`${product.name} 已添加到购物车`, 'success');
    }
    
    // 增加商品数量
    function increaseQuantity(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        
        const cartItem = cart.find(item => item.productId === productId);
        if (!cartItem) return;
        
        if (cartItem.quantity >= product.stock) {
            showNotification('已达到库存上限', 'warning');
            return;
        }
        
        cartItem.quantity++;
        saveCart();
        renderProducts();
        updateCartUI();
    }
    
    // 减少商品数量
    function decreaseQuantity(productId) {
        const cartItem = cart.find(item => item.productId === productId);
        if (!cartItem) return;
        
        cartItem.quantity--;
        
        if (cartItem.quantity <= 0) {
            cart = cart.filter(item => item.productId !== productId);
        }
        
        saveCart();
        renderProducts();
        updateCartUI();
    }
    
    // 更新购物车UI
    function updateCartUI() {
        // 更新购物车图标数量
        const cartCount = document.getElementById('cartCount');
        if (cartCount) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'block' : 'none';
        }
        
        // 更新购物车内容
        if (cartItems) {
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <p>购物车是空的</p>
                        <p>快去选购健康食材吧！</p>
                    </div>
                `;
                
                if (cartTotal) {
                    cartTotal.textContent = '¥0.00';
                }
                
                if (checkoutBtn) {
                    checkoutBtn.disabled = true;
                }
            } else {
                let html = '';
                let total = 0;
                
                cart.forEach(item => {
                    const product = products.find(p => p.id === item.productId);
                    if (!product) return;
                    
                    const subtotal = product.price * item.quantity;
                    total += subtotal;
                    
                    html += `
                        <div class="cart-item">
                            <div class="cart-item-image">
                                <img src="${product.image}" alt="${product.name}">
                            </div>
                            <div class="cart-item-info">
                                <h4 class="cart-item-name">${product.name}</h4>
                                <p class="cart-item-price">¥${product.price.toFixed(2)}/${product.unit}</p>
                            </div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn decrease-btn" data-product-id="${product.id}">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                            </div>
                            <div class="cart-item-subtotal">¥${subtotal.toFixed(2)}</div>
                            <button class="cart-item-remove" data-product-id="${product.id}">×</button>
                        </div>
                    `;
                });
                
                cartItems.innerHTML = html;
                
                if (cartTotal) {
                    cartTotal.textContent = `¥${total.toFixed(2)}`;
                }
                
                if (checkoutBtn) {
                    checkoutBtn.disabled = false;
                }
                
                // 绑定购物车中的按钮事件
                bindCartEvents();
            }
        }
    }
    
    // 绑定购物车中的事件
    function bindCartEvents() {
        // 增加数量按钮
        const increaseBtns = cartItems.querySelectorAll('.increase-btn');
        increaseBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-product-id'));
                increaseQuantity(productId);
            });
        });
        
        // 减少数量按钮
        const decreaseBtns = cartItems.querySelectorAll('.decrease-btn');
        decreaseBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-product-id'));
                decreaseQuantity(productId);
            });
        });
        
        // 移除商品按钮
        const removeBtns = cartItems.querySelectorAll('.cart-item-remove');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-product-id'));
                removeFromCart(productId);
            });
        });
    }
    
    // 从购物车移除商品
    function removeFromCart(productId) {
        cart = cart.filter(item => item.productId !== productId);
        saveCart();
        renderProducts();
        updateCartUI();
    }
    
    // 显示购物车
    function showCart() {
        cartModal.style.display = 'block';
    }
    
    // 关闭购物车
    function closeCart() {
        cartModal.style.display = 'none';
    }
    
    // 结算
    function checkout() {
        if (!currentUser) {
            showNotification('请先登录后再结算', 'warning');
            closeCart();
            return;
        }
        
        if (cart.length === 0) {
            showNotification('购物车是空的', 'warning');
            return;
        }
        
        // 模拟结算过程
        showNotification('正在处理订单...', 'info');
        
        setTimeout(() => {
            // 清空购物车
            cart = [];
            saveCart();
            renderProducts();
            updateCartUI();
            closeCart();
            
            showNotification('订单提交成功！我们会尽快为您配送', 'success');
        }, 2000);
    }
    
    // 暴露初始化函数和显示购物车函数
    window.initShopModule = initShopModule;
    window.showCart = showCart;
})();