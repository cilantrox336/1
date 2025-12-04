// 用户认证模块

// 初始化认证模块
function initAuthModule() {
    console.log('认证模块初始化完成');
}

// 从本地存储获取用户信息
function getUserFromLocalStorage() {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
        return JSON.parse(userJson);
    }
    return null;
}

// 保存用户信息到本地存储
function saveUserToLocalStorage(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// 用户退出登录
function logoutUser() {
    localStorage.removeItem('currentUser');
    
    // 更新UI状态
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const userInfo = document.getElementById('userInfo');
    const userMenu = document.getElementById('userMenu');
    
    if (loginBtn) loginBtn.style.display = 'inline-block';
    if (registerBtn) registerBtn.style.display = 'inline-block';
    if (userInfo) userInfo.style.display = 'none';
    if (userMenu) userMenu.style.display = 'none';
    
    showNotification('已退出登录', 'success');
}

// 验证手机号
function validatePhone(phone) {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
}

// 验证密码
function validatePassword(password) {
    return password.length >= 8;
}

// 模拟API延迟
function simulateApiDelay() {
    return new Promise(resolve => setTimeout(resolve, 800));
}

// 显示通知
function showNotification(message, type = 'info') {
    // 创建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // 添加样式
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '4px';
    notification.style.color = '#fff';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '300px';
    notification.style.wordWrap = 'break-word';
    
    // 根据类型设置背景色
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#52c41a';
            break;
        case 'error':
            notification.style.backgroundColor = '#ff4d4f';
            break;
        case 'warning':
            notification.style.backgroundColor = '#faad14';
            break;
        default:
            notification.style.backgroundColor = '#1890ff';
    }
    
    // 添加到页面
    document.body.appendChild(notification);
    
    // 自动移除
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// 初始化个人资料模块
function initProfileModule() {
    const profileModal = document.getElementById('profileModal');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', function() {
            const user = getUserFromLocalStorage();
            if (!user) {
                showNotification('请先登录', 'error');
                return;
            }
            
            // 获取表单数据
            const username = document.getElementById('profileUsername').value.trim();
            const height = document.getElementById('profileHeight').value.trim();
            const weight = document.getElementById('profileWeight').value.trim();
            const goal = document.getElementById('profileGoal').value;
            
            // 验证数据
            if (!username) {
                showNotification('请输入用户名', 'error');
                return;
            }
            
            if (!height || height < 100 || height > 250) {
                showNotification('请输入有效的身高(100-250cm)', 'error');
                return;
            }
            
            if (!weight || weight < 30 || weight > 200) {
                showNotification('请输入有效的体重(30-200kg)', 'error');
                return;
            }
            
            // 更新用户信息
            user.username = username;
            user.height = parseInt(height);
            user.weight = parseInt(weight);
            user.goal = goal;
            
            // 保存到本地存储
            saveUserToLocalStorage(user);
            
            // 更新UI显示
            if (document.getElementById('userMenuName')) {
                document.getElementById('userMenuName').textContent = username;
            }
            
            // 关闭模态框
            if (profileModal) {
                profileModal.style.display = 'none';
            }
            
            showNotification('个人资料已更新', 'success');
        });
    }
}

// 显示个人资料模态框
function showProfileModal() {
    const user = getUserFromLocalStorage();
    if (!user) {
        showNotification('请先登录', 'error');
        return;
    }
    
    const profileModal = document.getElementById('profileModal');
    if (!profileModal) return;
    
    // 填充表单数据
    document.getElementById('profilePhone').value = user.phone || '';
    document.getElementById('profileUsername').value = user.username || '';
    document.getElementById('profileHeight').value = user.height || '';
    document.getElementById('profileWeight').value = user.weight || '';
    document.getElementById('profileGoal').value = user.goal || 'maintain';
    
    // 显示模态框
    profileModal.style.display = 'block';
}

// 导出函数
window.auth = {
    initAuthModule,
    getUserFromLocalStorage,
    saveUserToLocalStorage,
    logoutUser,
    validatePhone,
    validatePassword,
    simulateApiDelay,
    showNotification,
    initProfileModule,
    showProfileModal
};