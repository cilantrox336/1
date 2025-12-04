// 主应用逻辑

// DOM元素加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    console.log('轻食圈应用启动');
    
    // 初始化模拟数据
    if (typeof initMockData === 'function') {
        initMockData();
        console.log('模拟数据初始化完成');
    }
    
    // 初始化用户管理模块
    initUserModule();
    
    // 初始化用户认证状态
    initAuthStatus();
    
    // 初始化导航栏交互
    initNavbar();
    
    // 初始化模态框
    initModals();
    
    // 初始化个人资料
    initProfileModule();
    
    // 初始化各模块
    initDietPlanModule();
    initCommunityModule();
    initShopModule();
    
    console.log('轻食圈应用初始化完成');
});

// 初始化用户认证状态
function initAuthStatus() {
    const user = getUserFromLocalStorage();
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userInfo = document.getElementById('userInfo');
    const userMenu = document.getElementById('userMenu');
    const userMenuDropdown = document.getElementById('userMenuDropdown');
    
    if (user) {
        // 用户已登录
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        userInfo.style.display = 'none';
        
        if (userMenu) {
            userMenu.style.display = 'block';
            
            // 设置用户名
            if (document.getElementById('userMenuName')) {
                document.getElementById('userMenuName').textContent = user.username || user.phone;
            }
            
            // 切换下拉菜单
            userMenu.addEventListener('click', function(e) {
                e.stopPropagation();
                if (userMenuDropdown) {
                    userMenuDropdown.style.display = userMenuDropdown.style.display === 'block' ? 'none' : 'block';
                }
            });
            
            // 关闭下拉菜单
            document.addEventListener('click', function() {
                if (userMenuDropdown) {
                    userMenuDropdown.style.display = 'none';
                }
            });
            
            // 阻止下拉菜单内部点击事件冒泡
            if (userMenuDropdown) {
                userMenuDropdown.addEventListener('click', function(e) {
                    e.stopPropagation();
                });
            }
            
            // 个人资料链接
            if (document.getElementById('profileLink')) {
                document.getElementById('profileLink').addEventListener('click', function() {
                    if (userMenuDropdown) {
                        userMenuDropdown.style.display = 'none';
                    }
                    showProfileModal();
                });
            }
            
            // 退出登录链接
            if (document.getElementById('logoutLink')) {
                document.getElementById('logoutLink').addEventListener('click', function() {
                    if (userMenuDropdown) {
                        userMenuDropdown.style.display = 'none';
                    }
                    logoutUser();
                });
            }
        } else {
            // 回退到原来的用户信息显示方式
            userInfo.style.display = 'flex';
            if (document.getElementById('username')) {
                document.getElementById('username').textContent = user.username || user.phone;
            }
        }
    } else {
        // 用户未登录
        loginBtn.style.display = 'inline-block';
        registerBtn.style.display = 'inline-block';
        userInfo.style.display = 'none';
        if (userMenu) {
            userMenu.style.display = 'none';
        }
    }
}

// 初始化导航栏
function initNavbar() {
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
    
    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 退出登录按钮（兼容旧的退出按钮）
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            logoutUser();
        });
    }
}

// 初始化模态框
function initModals() {
    // 登录模态框
    const loginModal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const registerModal = document.getElementById('registerModal');
    const registerBtn = document.getElementById('registerBtn');
    const postModal = document.getElementById('postModal');
    const profileModal = document.getElementById('profileModal');
    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.getElementById('cartBtn');
    const closeButtons = document.querySelectorAll('.modal .close');
    
    loginBtn.addEventListener('click', function() {
        loginModal.style.display = 'block';
    });
    
    registerBtn.addEventListener('click', function() {
        registerModal.style.display = 'block';
    });
    
    // 购物车按钮点击事件
    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            if (typeof showCart === 'function') {
                showCart();
            }
        });
    }
    
    // 发布动态模态框
    const createPostBtn = document.getElementById('createPostBtn');
    const postBtn = document.getElementById('postBtn');
    
    // 兼容不同的发布按钮ID
    const postButton = createPostBtn || postBtn;
    if (postButton) {
        postButton.addEventListener('click', function() {
            const user = getUserFromLocalStorage();
            if (user) {
                postModal.style.display = 'block';
            } else {
                showNotification('请先登录', 'error');
                loginModal.style.display = 'block';
            }
        });
    }
    
    // 关闭所有模态框
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = 'none';
        });
    });
    
    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        const modals = [loginModal, registerModal, postModal, profileModal].filter(m => m);
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
}

// 工具函数：从本地存储获取用户
function getUserFromLocalStorage() {
    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

// 工具函数：保存用户到本地存储
function saveUserToLocalStorage(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// 工具函数：清除本地存储的用户信息
function clearUserFromLocalStorage() {
    localStorage.removeItem('currentUser');
}

// 工具函数：模拟API延迟
function simulateApiDelay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// 工具函数：显示通知
function showNotification(message, type = 'success') {
    // 简单的通知实现，实际项目中可以使用UI库的通知组件
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 20px;
        background-color: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 4px;
        z-index: 3000;
        animation: slideIn 0.3s ease-in-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
    }
    @keyframes slideOut {
        from { transform: translateX(0); }
        to { transform: translateX(100%); }
    }
`;
document.head.appendChild(style);

// 初始化个人资料模块
function initProfileModule() {
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', async function() {
            const user = getUserFromLocalStorage();
            if (!user) return;
            
            // 获取表单数据
            const username = document.getElementById('profileUsername')?.value.trim();
            const height = parseFloat(document.getElementById('profileHeight')?.value);
            const weight = parseFloat(document.getElementById('profileWeight')?.value);
            const goal = document.getElementById('profileGoal')?.value;
            
            // 验证表单
            if (!username) {
                showNotification('请输入用户名', 'error');
                return;
            }
            
            if (isNaN(height) || height <= 0) {
                showNotification('请输入有效的身高', 'error');
                return;
            }
            
            if (isNaN(weight) || weight <= 0) {
                showNotification('请输入有效的体重', 'error');
                return;
            }
            
            // 模拟API延迟
            await simulateApiDelay();
            
            // 更新用户信息
            const updatedUser = { ...user, username, height, weight, goal };
            saveUserToLocalStorage(updatedUser);
            
            showNotification('个人资料更新成功', 'success');
            document.getElementById('profileModal').style.display = 'none';
            initAuthStatus(); // 更新UI状态
        });
    }
}

// 显示个人资料模态框
function showProfileModal() {
    const user = getUserFromLocalStorage();
    if (!user) return;
    
    const profileModal = document.getElementById('profileModal');
    if (!profileModal) return;
    
    // 填充表单数据
    if (document.getElementById('profilePhone')) {
        document.getElementById('profilePhone').value = user.phone || '';
    }
    if (document.getElementById('profileUsername')) {
        document.getElementById('profileUsername').value = user.username || '';
    }
    if (document.getElementById('profileHeight')) {
        document.getElementById('profileHeight').value = user.height || '';
    }
    if (document.getElementById('profileWeight')) {
        document.getElementById('profileWeight').value = user.weight || '';
    }
    if (document.getElementById('profileGoal')) {
        document.getElementById('profileGoal').value = user.goal || 'maintain';
    }
    
    // 显示模态框
    profileModal.style.display = 'block';
}

// 初始化各模块的空函数，将在对应文件中实现
function initUserModule() {}
function initPlanModule() {}
function initCommunityModule() {}
function initShopModule() {}
function logoutUser() {
    clearUserFromLocalStorage();
    showNotification('已成功退出登录', 'success');
    initAuthStatus();
}
