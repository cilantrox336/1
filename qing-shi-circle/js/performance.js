// 性能优化JavaScript - 添加到app.js

// 1. 防抖函数
function debounce(func, wait) {
    let timeout;
    return function(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(context, args), wait);
    };
}

// 2. 节流函数
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 3. 懒加载图片
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// 4. 优化滚动事件
const optimizedScrollHandler = throttle(function() {
    // 滚动相关的逻辑
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('navbar-scrolled');
    } else {
        header.classList.remove('navbar-scrolled');
    }
}, 100);

// 5. 优化搜索功能
const optimizedSearch = debounce(function(query) {
    // 搜索逻辑
    if (query.length < 2) return;
    
    // 这里可以添加实际的搜索API调用
    console.log('搜索:', query);
}, 300);

// 6. 优化表单提交
function optimizeFormSubmission(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 添加加载状态
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '提交中...';
        submitBtn.disabled = true;
        
        // 模拟提交
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            // 显示成功消息
            showNotification('提交成功', 'success');
        }, 1000);
    });
}

// 7. 优化模态框性能
function optimizeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    // 使用事件委托
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modalId);
        }
    });
    
    // 优化键盘事件
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal(modalId);
        }
    });
}

// 8. 优化列表渲染
function renderListOptimized(containerId, items, renderItem) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // 使用DocumentFragment减少重排
    const fragment = document.createDocumentFragment();
    
    items.forEach(item => {
        const element = renderItem(item);
        fragment.appendChild(element);
    });
    
    // 清空容器并添加新内容
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
    
    container.appendChild(fragment);
}

// 9. 优化通知系统
function showNotificationOptimized(message, type = 'info') {
    // 检查是否已有相同类型的通知
    const existingNotification = document.querySelector(`.notification.${type}`);
    if (existingNotification) {
        existingNotification.textContent = message;
        return;
    }
    
    // 创建新通知
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // 添加样式
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px',
        borderRadius: '4px',
        zIndex: '1001',
        color: 'white',
        backgroundColor: type === 'success' ? '#4CAF50' : 
                         type === 'error' ? '#f44336' : 
                         type === 'warning' ? '#ff9800' : '#2196F3',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    // 触发动画
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // 自动移除
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// 10. 优化本地存储操作
function storageOptimized() {
    // 压缩数据
    function compress(data) {
        return JSON.stringify(data);
    }
    
    // 解压数据
    function decompress(data) {
        return JSON.parse(data);
    }
    
    // 设置存储
    function setItem(key, value) {
        try {
            localStorage.setItem(key, compress(value));
            return true;
        } catch (e) {
            console.error('存储失败:', e);
            return false;
        }
    }
    
    // 获取存储
    function getItem(key) {
        try {
            const value = localStorage.getItem(key);
            return value ? decompress(value) : null;
        } catch (e) {
            console.error('读取失败:', e);
            return null;
        }
    }
    
    return { setItem, getItem };
}

// 11. 优化页面加载
function optimizePageLoad() {
    // 预加载关键资源
    function preloadResources() {
        const criticalResources = [
            // 添加关键资源URL
        ];
        
        criticalResources.forEach(url => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.href = url;
            link.as = 'script'; // 或 'style', 'image' 等
            document.head.appendChild(link);
        });
    }
    
    // 延迟加载非关键资源
    function deferNonCriticalResources() {
        window.addEventListener('load', function() {
            // 加载非关键资源
            lazyLoadImages();
        });
    }
    
    return { preloadResources, deferNonCriticalResources };
}

// 12. 优化错误处理
function handleErrors() {
    window.addEventListener('error', function(e) {
        console.error('全局错误:', e.error);
        showNotificationOptimized('发生了一个错误，请刷新页面重试', 'error');
    });
    
    window.addEventListener('unhandledrejection', function(e) {
        console.error('未处理的Promise拒绝:', e.reason);
        showNotificationOptimized('请求失败，请稍后重试', 'error');
    });
}

// 13. 优化性能监控
function performanceMonitor() {
    // 页面加载时间
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`页面加载时间: ${loadTime.toFixed(2)}ms`);
    });
    
    // 监控长任务
    if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.duration > 50) {
                    console.warn('长任务检测:', entry);
                }
            }
        });
        
        observer.observe({ entryTypes: ['longtask'] });
    }
}

// 14. 优化网络请求
function optimizeNetworkRequests() {
    // 请求缓存
    const cache = new Map();
    
    async function fetchWithCache(url) {
        if (cache.has(url)) {
            return cache.get(url);
        }
        
        try {
            const response = await fetch(url);
            const data = await response.json();
            cache.set(url, data);
            return data;
        } catch (error) {
            console.error('请求失败:', error);
            throw error;
        }
    }
    
    return { fetchWithCache };
}

// 15. 初始化所有优化
function initializeOptimizations() {
    // 初始化懒加载
    lazyLoadImages();
    
    // 添加滚动事件
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // 初始化错误处理
    handleErrors();
    
    // 初始化性能监控
    performanceMonitor();
    
    // 初始化页面加载优化
    const { preloadResources, deferNonCriticalResources } = optimizePageLoad();
    preloadResources();
    deferNonCriticalResources();
    
    // 初始化网络请求优化
    const { fetchWithCache } = optimizeNetworkRequests();
    
    // 暴露全局函数
    window.showNotification = showNotificationOptimized;
    window.storage = storageOptimized();
    window.fetchWithCache = fetchWithCache;
    
    console.log('性能优化已初始化');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initializeOptimizations);