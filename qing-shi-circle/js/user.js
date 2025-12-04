// 用户管理模块

// 模拟用户数据存储
let users = [];

// 初始化用户模块
function initUserModule() {
    // 从本地存储加载用户数据
    loadUsersFromLocalStorage();
    
    // 绑定注册事件
    bindRegisterEvents();
    
    // 绑定登录事件
    bindLoginEvents();
    
    console.log('用户管理模块初始化完成');
}

// 从本地存储加载用户数据
function loadUsersFromLocalStorage() {
    const usersJson = localStorage.getItem('users');
    if (usersJson) {
        users = JSON.parse(usersJson);
    } else {
        // 初始化一些模拟用户数据
        users = [
            {
                id: '1',
                phone: '13800138000',
                password: 'password123', // 实际项目中应该加密存储
                username: '健康达人',
                height: 170,
                weight: 65,
                goal: 'maintain',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                phone: '13900139000',
                password: 'password456',
                username: '轻食爱好者',
                height: 165,
                weight: 55,
                goal: 'lose_weight',
                createdAt: new Date().toISOString()
            }
        ];
        saveUsersToLocalStorage();
    }
}

// 保存用户数据到本地存储
function saveUsersToLocalStorage() {
    localStorage.setItem('users', JSON.stringify(users));
}

// 绑定注册事件
function bindRegisterEvents() {
    const registerModal = document.getElementById('registerModal');
    const registerPhoneInput = document.getElementById('registerPhone');
    const verificationCodeInput = document.getElementById('verificationCode');
    const registerPasswordInput = document.getElementById('registerPassword');
    const sendCodeBtn = document.getElementById('sendCodeBtn');
    const submitRegisterBtn = document.getElementById('submitRegisterBtn');
    
    // 发送验证码
    sendCodeBtn.addEventListener('click', async function() {
        const phone = registerPhoneInput.value.trim();
        
        if (!validatePhone(phone)) {
            showNotification('请输入有效的手机号', 'error');
            return;
        }
        
        // 检查手机号是否已注册
        const existingUser = users.find(user => user.phone === phone);
        if (existingUser) {
            showNotification('该手机号已注册', 'error');
            return;
        }
        
        // 模拟发送验证码
        sendCodeBtn.disabled = true;
        let countdown = 60;
        sendCodeBtn.textContent = `${countdown}秒后重发`;
        
        const timer = setInterval(() => {
            countdown--;
            sendCodeBtn.textContent = `${countdown}秒后重发`;
            
            if (countdown <= 0) {
                clearInterval(timer);
                sendCodeBtn.disabled = false;
                sendCodeBtn.textContent = '发送验证码';
            }
        }, 1000);
        
        // 模拟API延迟
        await simulateApiDelay();
        showNotification('验证码已发送（模拟），请输入：123456', 'success');
    });
    
    // 提交注册
    submitRegisterBtn.addEventListener('click', async function() {
        const phone = registerPhoneInput.value.trim();
        const code = verificationCodeInput.value.trim();
        const password = registerPasswordInput.value.trim();
        
        // 表单验证
        if (!validatePhone(phone)) {
            showNotification('请输入有效的手机号', 'error');
            return;
        }
        
        if (code !== '123456') { // 模拟验证码验证
            showNotification('验证码错误', 'error');
            return;
        }
        
        if (!validatePassword(password)) {
            showNotification('密码长度至少8位', 'error');
            return;
        }
        
        // 检查手机号是否已注册
        const existingUser = users.find(user => user.phone === phone);
        if (existingUser) {
            showNotification('该手机号已注册', 'error');
            return;
        }
        
        // 模拟API延迟
        await simulateApiDelay();
        
        // 创建新用户
        const newUser = {
            id: Date.now().toString(),
            phone,
            password, // 实际项目中应该加密存储
            username: `用户${phone.slice(-4)}`,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        saveUsersToLocalStorage();
        
        // 自动登录新用户
        saveUserToLocalStorage(newUser);
        
        // 关闭注册模态框
        registerModal.style.display = 'none';
        
        // 更新UI状态
        initAuthStatus();
        
        showNotification('注册成功', 'success');
        
        // 清空表单
        registerPhoneInput.value = '';
        verificationCodeInput.value = '';
        registerPasswordInput.value = '';
    });
}

// 绑定登录事件
function bindLoginEvents() {
    const loginModal = document.getElementById('loginModal');
    const loginPhoneInput = document.getElementById('loginPhone');
    const loginPasswordInput = document.getElementById('loginPassword');
    const submitLoginBtn = document.getElementById('submitLoginBtn');
    
    // 提交登录
    submitLoginBtn.addEventListener('click', async function() {
        const phone = loginPhoneInput.value.trim();
        const password = loginPasswordInput.value.trim();
        
        // 表单验证
        if (!validatePhone(phone)) {
            showNotification('请输入有效的手机号', 'error');
            return;
        }
        
        if (!password) {
            showNotification('请输入密码', 'error');
            return;
        }
        
        // 模拟API延迟
        await simulateApiDelay();
        
        // 查找用户
        const user = users.find(u => u.phone === phone && u.password === password);
        
        if (user) {
            // 登录成功
            saveUserToLocalStorage(user);
            
            // 关闭登录模态框
            loginModal.style.display = 'none';
            
            // 更新UI状态
            initAuthStatus();
            
            showNotification('登录成功', 'success');
            
            // 清空表单
            loginPhoneInput.value = '';
            loginPasswordInput.value = '';
        } else {
            showNotification('手机号或密码错误', 'error');
        }
    });
}

// 用户退出登录
function logoutUser() {
    clearUserFromLocalStorage();
    initAuthStatus();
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

// 更新用户信息
function updateUserInfo(userId, updates) {
    const userIndex = users.findIndex(user => user.id === userId);
    if (userIndex !== -1) {
        users[userIndex] = { ...users[userIndex], ...updates };
        saveUsersToLocalStorage();
        
        // 如果更新的是当前登录用户，同步更新本地存储
        const currentUser = getUserFromLocalStorage();
        if (currentUser && currentUser.id === userId) {
            saveUserToLocalStorage(users[userIndex]);
        }
        
        return true;
    }
    return false;
}

// 获取用户信息
function getUserInfo(userId) {
    return users.find(user => user.id === userId);
}

// 暴露必要的函数给外部使用
window.updateUserInfo = updateUserInfo;
window.getUserInfo = getUserInfo;
window.initUserModule = initUserModule;
window.logoutUser = logoutUser;