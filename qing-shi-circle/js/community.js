// 社区互动模块
(function() {
    // 模拟数据
    let posts = [];
    let currentUser = null;
    
    // DOM元素
    let postsList;
    let createPostBtn;
    let postModal;
    let postContent;
    let postImage;
    let uploadImageBtn;
    let postTags;
    let submitPostBtn;
    
    // 初始化函数
    function initCommunityModule() {
        // 获取DOM元素
        postsList = document.getElementById('postsList');
        createPostBtn = document.getElementById('createPostBtn');
        postModal = document.getElementById('postModal');
        postContent = document.getElementById('postContent');
        postImage = document.getElementById('postImage');
        uploadImageBtn = document.getElementById('uploadImageBtn');
        postTags = document.getElementById('postTags');
        submitPostBtn = document.getElementById('submitPostBtn');
        
        // 绑定事件
        if (createPostBtn) {
            createPostBtn.addEventListener('click', showPostModal);
        }
        
        if (submitPostBtn) {
            submitPostBtn.addEventListener('click', submitPost);
        }
        
        if (uploadImageBtn) {
            uploadImageBtn.addEventListener('click', () => {
                postImage.click();
            });
        }
        
        if (postImage) {
            postImage.addEventListener('change', handleImageUpload);
        }
        
        // 模态框关闭按钮
        const closeButtons = document.querySelectorAll('#postModal .close');
        closeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                postModal.style.display = 'none';
            });
        });
        
        // 点击模态框外部关闭
        window.addEventListener('click', (e) => {
            if (e.target === postModal) {
                postModal.style.display = 'none';
            }
        });
        
        // 加载用户信息
        loadCurrentUser();
        
        // 加载帖子数据
        loadPosts();
        
        // 渲染帖子列表
        renderPosts();
    }
    
    // 加载当前用户信息
    function loadCurrentUser() {
        const userStr = localStorage.getItem('currentUser');
        if (userStr) {
            currentUser = JSON.parse(userStr);
        }
    }
    
    // 加载帖子数据
    function loadPosts() {
        const savedPosts = localStorage.getItem('communityPosts');
        if (savedPosts) {
            posts = JSON.parse(savedPosts);
        } else {
            // 初始化一些示例帖子
            posts = [
                {
                    id: 1,
                    userId: '13800138000',
                    username: '健康达人',
                    avatar: 'https://picsum.photos/seed/user1/100/100.jpg',
                    content: '今天的早餐：全麦面包配牛油果和煎蛋，营养均衡又美味！大家早上好！',
                    image: 'https://picsum.photos/seed/breakfast/600/400.jpg',
                    tags: ['#健康早餐', '#营养均衡'],
                    likes: 15,
                    comments: [
                        {
                            id: 1,
                            userId: '13900139000',
                            username: '美食爱好者',
                            avatar: 'https://picsum.photos/seed/user2/100/100.jpg',
                            content: '看起来好好吃！请问面包是自制的吗？',
                            createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
                        }
                    ],
                    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString()
                },
                {
                    id: 2,
                    userId: '13900139000',
                    username: '美食爱好者',
                    avatar: 'https://picsum.photos/seed/user2/100/100.jpg',
                    content: '分享一个减脂期的晚餐：烤鸡胸肉配烤蔬菜，低卡高蛋白，饱腹感强！',
                    image: 'https://picsum.photos/seed/dinner/600/400.jpg',
                    tags: ['#减脂餐', '#低卡高蛋白'],
                    likes: 23,
                    comments: [],
                    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString()
                }
            ];
            savePosts();
        }
    }
    
    // 保存帖子数据
    function savePosts() {
        localStorage.setItem('communityPosts', JSON.stringify(posts));
    }
    
    // 渲染帖子列表
    function renderPosts() {
        if (!postsList) return;
        
        if (posts.length === 0) {
            postsList.innerHTML = `
                <div class="empty-posts">
                    <h3>还没有动态</h3>
                    <p>成为第一个分享健康饮食心得的人吧！</p>
                </div>
            `;
            return;
        }
        
        postsList.innerHTML = '';
        
        // 按时间倒序排列
        const sortedPosts = [...posts].sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        });
        
        sortedPosts.forEach(post => {
            const postElement = createPostElement(post);
            postsList.appendChild(postElement);
        });
    }
    
    // 创建帖子元素
    function createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'post-card ant-card';
        
        const isLiked = currentUser && post.likedBy && post.likedBy.includes(currentUser.phone);
        
        postDiv.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.username}" class="post-avatar">
                <div class="post-user-info">
                    <h4 class="post-username">${post.username}</h4>
                    <span class="post-time">${formatTime(post.createdAt)}</span>
                </div>
            </div>
            <div class="post-content">
                <p>${post.content}</p>
                ${post.image ? `<img src="${post.image}" alt="配图" class="post-image">` : ''}
                ${post.tags && post.tags.length > 0 ? `
                    <div class="post-tags">
                        ${post.tags.map(tag => `<span class="post-tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="post-actions">
                <button class="post-action-btn like-btn ${isLiked ? 'liked' : ''}" data-post-id="${post.id}">
                    <span class="action-icon">${isLiked ? '❤️' : '🤍'}</span>
                    <span class="action-count">${post.likes}</span>
                </button>
                <button class="post-action-btn comment-btn" data-post-id="${post.id}">
                    <span class="action-icon">💬</span>
                    <span class="action-count">${post.comments.length}</span>
                </button>
                <button class="post-action-btn share-btn" data-post-id="${post.id}">
                    <span class="action-icon">🔄</span>
                    <span class="action-count">分享</span>
                </button>
            </div>
            <div class="post-comments" id="comments-${post.id}" style="display: none;">
                <div class="comments-list">
                    ${post.comments.map(comment => `
                        <div class="comment">
                            <img src="${comment.avatar}" alt="${comment.username}" class="comment-avatar">
                            <div class="comment-content">
                                <h5 class="comment-username">${comment.username}</h5>
                                <p class="comment-text">${comment.content}</p>
                                <span class="comment-time">${formatTime(comment.createdAt)}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="comment-input-container">
                    <input type="text" class="comment-input ant-input" placeholder="写下你的评论..." data-post-id="${post.id}">
                    <button class="comment-submit-btn ant-btn ant-btn-primary" data-post-id="${post.id}">发送</button>
                </div>
            </div>
        `;
        
        // 绑定点赞按钮事件
        const likeBtn = postDiv.querySelector('.like-btn');
        if (likeBtn) {
            likeBtn.addEventListener('click', () => toggleLike(post.id));
        }
        
        // 绑定评论按钮事件
        const commentBtn = postDiv.querySelector('.comment-btn');
        if (commentBtn) {
            commentBtn.addEventListener('click', () => toggleComments(post.id));
        }
        
        // 绑定分享按钮事件
        const shareBtn = postDiv.querySelector('.share-btn');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => sharePost(post.id));
        }
        
        // 绑定评论提交事件
        const commentSubmitBtn = postDiv.querySelector('.comment-submit-btn');
        if (commentSubmitBtn) {
            commentSubmitBtn.addEventListener('click', () => submitComment(post.id));
        }
        
        // 绑定评论输入框回车事件
        const commentInput = postDiv.querySelector('.comment-input');
        if (commentInput) {
            commentInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    submitComment(post.id);
                }
            });
        }
        
        return postDiv;
    }
    
    // 显示发布动态模态框
    function showPostModal() {
        if (!currentUser) {
            showNotification('请先登录后再发布动态', 'warning');
            return;
        }
        
        // 重置表单
        postContent.value = '';
        postTags.value = '';
        postImage.value = '';
        
        // 显示模态框
        postModal.style.display = 'block';
    }
    
    // 处理图片上传
    function handleImageUpload(e) {
        const file = e.target.files[0];
        if (file) {
            // 这里只是模拟，实际应用中需要上传到服务器
            showNotification('图片已选择（仅演示）', 'success');
        }
    }
    
    // 提交帖子
    function submitPost() {
        if (!currentUser) {
            showNotification('请先登录后再发布动态', 'warning');
            return;
        }
        
        const content = postContent.value.trim();
        const tags = postTags.value.trim();
        
        if (!content) {
            showNotification('请输入动态内容', 'warning');
            return;
        }
        
        // 创建新帖子
        const newPost = {
            id: Date.now(),
            userId: currentUser.phone,
            username: currentUser.username || '用户',
            avatar: 'https://picsum.photos/seed/' + currentUser.phone + '/100/100.jpg',
            content: content,
            image: postImage.files.length > 0 ? 'https://picsum.photos/seed/post' + Date.now() + '/600/400.jpg' : null,
            tags: tags ? tags.split(' ').filter(tag => tag.startsWith('#')) : [],
            likes: 0,
            likedBy: [],
            comments: [],
            createdAt: new Date().toISOString()
        };
        
        // 添加到帖子列表
        posts.unshift(newPost);
        savePosts();
        
        // 重新渲染
        renderPosts();
        
        // 关闭模态框
        postModal.style.display = 'none';
        
        // 显示成功提示
        showNotification('动态发布成功！', 'success');
    }
    
    // 切换点赞状态
    function toggleLike(postId) {
        if (!currentUser) {
            showNotification('请先登录后再点赞', 'warning');
            return;
        }
        
        const post = posts.find(p => p.id === postId);
        if (!post) return;
        
        if (!post.likedBy) {
            post.likedBy = [];
        }
        
        const userIndex = post.likedBy.indexOf(currentUser.phone);
        
        if (userIndex === -1) {
            // 点赞
            post.likedBy.push(currentUser.phone);
            post.likes++;
        } else {
            // 取消点赞
            post.likedBy.splice(userIndex, 1);
            post.likes--;
        }
        
        savePosts();
        renderPosts();
    }
    
    // 切换评论区显示
    function toggleComments(postId) {
        const commentsDiv = document.getElementById(`comments-${postId}`);
        if (!commentsDiv) return;
        
        if (commentsDiv.style.display === 'none') {
            commentsDiv.style.display = 'block';
        } else {
            commentsDiv.style.display = 'none';
        }
    }
    
    // 提交评论
    function submitComment(postId) {
        if (!currentUser) {
            showNotification('请先登录后再评论', 'warning');
            return;
        }
        
        const post = posts.find(p => p.id === postId);
        if (!post) return;
        
        const commentInput = document.querySelector(`.comment-input[data-post-id="${postId}"]`);
        if (!commentInput) return;
        
        const content = commentInput.value.trim();
        if (!content) {
            showNotification('请输入评论内容', 'warning');
            return;
        }
        
        // 创建新评论
        const newComment = {
            id: Date.now(),
            userId: currentUser.phone,
            username: currentUser.username || '用户',
            avatar: 'https://picsum.photos/seed/' + currentUser.phone + '/100/100.jpg',
            content: content,
            createdAt: new Date().toISOString()
        };
        
        // 添加到评论列表
        post.comments.push(newComment);
        savePosts();
        
        // 重新渲染
        renderPosts();
        
        // 重新打开评论区
        setTimeout(() => {
            toggleComments(postId);
        }, 100);
    }
    
    // 分享帖子
    function sharePost(postId) {
        const post = posts.find(p => p.id === postId);
        if (!post) return;
        
        // 模拟分享功能
        if (navigator.share) {
            navigator.share({
                title: '轻食圈 - ' + post.username + '的动态',
                text: post.content,
                url: window.location.href
            }).catch(err => console.log('分享失败', err));
        } else {
            // 复制链接到剪贴板
            const dummy = document.createElement('input');
            document.body.appendChild(dummy);
            dummy.value = window.location.href;
            dummy.select();
            document.execCommand('copy');
            document.body.removeChild(dummy);
            
            showNotification('链接已复制到剪贴板', 'success');
        }
    }
    
    // 格式化时间
    function formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        // 小于1分钟
        if (diff < 60 * 1000) {
            return '刚刚';
        }
        
        // 小于1小时
        if (diff < 60 * 60 * 1000) {
            return Math.floor(diff / (60 * 1000)) + '分钟前';
        }
        
        // 小于1天
        if (diff < 24 * 60 * 60 * 1000) {
            return Math.floor(diff / (60 * 60 * 1000)) + '小时前';
        }
        
        // 小于7天
        if (diff < 7 * 24 * 60 * 60 * 1000) {
            return Math.floor(diff / (24 * 60 * 60 * 1000)) + '天前';
        }
        
        // 超过7天显示具体日期
        return date.toLocaleDateString();
    }
    
    // 暴露初始化函数
    window.initCommunityModule = initCommunityModule;
})();