// 青食圈 - 模拟数据
// 用于演示和测试功能的模拟数据

// 用户数据
const mockUsers = [
    {
        id: 1,
        username: 'health_fan',
        email: 'health@example.com',
        password: '123456', // 实际应用中应该是加密的
        profile: {
            name: '健康达人',
            age: 28,
            gender: 'female',
            height: 165,
            weight: 55,
            goal: 'maintain',
            activityLevel: 'moderate',
            avatar: 'https://picsum.photos/seed/user1/200/200.jpg'
        }
    },
    {
        id: 2,
        username: 'food_lover',
        email: 'food@example.com',
        password: '123456',
        profile: {
            name: '美食爱好者',
            age: 35,
            gender: 'male',
            height: 175,
            weight: 80,
            goal: 'lose',
            activityLevel: 'light',
            avatar: 'https://picsum.photos/seed/user2/200/200.jpg'
        }
    }
];

// 饮食计划数据
const mockDietPlans = [
    {
        id: 1,
        userId: 1,
        createdDate: '2023-12-01',
        meals: [
            {
                type: 'breakfast',
                foods: [
                    { name: '燕麦粥', calories: 150, protein: 5, carbs: 27, fat: 3 },
                    { name: '煮鸡蛋', calories: 70, protein: 6, carbs: 0, fat: 5 },
                    { name: '全麦面包', calories: 80, protein: 3, carbs: 15, fat: 1 }
                ]
            },
            {
                type: 'lunch',
                foods: [
                    { name: '鸡胸肉沙拉', calories: 250, protein: 30, carbs: 10, fat: 8 },
                    { name: '糙米饭', calories: 150, protein: 3, carbs: 32, fat: 1 }
                ]
            },
            {
                type: 'dinner',
                foods: [
                    { name: '清蒸鱼', calories: 200, protein: 35, carbs: 0, fat: 6 },
                    { name: '蔬菜汤', calories: 80, protein: 2, carbs: 15, fat: 1 },
                    { name: '红薯', calories: 120, protein: 2, carbs: 27, fat: 0 }
                ]
            }
        ],
        totalCalories: 1100,
        advice: '您的饮食计划已根据您的健康目标定制，请保持规律饮食，适量运动。'
    },
    {
        id: 2,
        userId: 2,
        createdDate: '2023-12-02',
        meals: [
            {
                type: 'breakfast',
                foods: [
                    { name: '全麦面包', calories: 120, protein: 4, carbs: 22, fat: 2 },
                    { name: '牛奶', calories: 100, protein: 8, carbs: 12, fat: 2 },
                    { name: '香蕉', calories: 105, protein: 1, carbs: 27, fat: 0 }
                ]
            },
            {
                type: 'lunch',
                foods: [
                    { name: '瘦牛肉', calories: 250, protein: 35, carbs: 0, fat: 12 },
                    { name: '西兰花', calories: 55, protein: 4, carbs: 11, fat: 1 },
                    { name: '糙米饭', calories: 150, protein: 3, carbs: 32, fat: 1 }
                ]
            },
            {
                type: 'dinner',
                foods: [
                    { name: '烤鸡胸肉', calories: 200, protein: 37, carbs: 0, fat: 5 },
                    { name: '蔬菜沙拉', calories: 80, protein: 2, carbs: 15, fat: 1 }
                ]
            }
        ],
        totalCalories: 1060,
        advice: '您的饮食计划已根据减重目标定制，请控制总热量摄入，增加运动量。'
    }
];

// 社区帖子数据
const mockPosts = [
    {
        id: 1,
        userId: 1,
        username: 'health_fan',
        avatar: 'https://picsum.photos/seed/user1/200/200.jpg',
        content: '今天尝试了新的健康食谱，味道超赞！分享一下我的减脂餐：鸡胸肉配藜麦和烤蔬菜，营养均衡又美味。大家有什么好的减脂食谱推荐吗？',
        images: ['https://picsum.photos/seed/meal1/400/300.jpg'],
        tags: ['减脂', '健康饮食', '食谱分享'],
        likes: 12,
        comments: [
            {
                id: 1,
                userId: 2,
                username: 'food_lover',
                avatar: 'https://picsum.photos/seed/user2/200/200.jpg',
                content: '看起来很棒！能分享一下具体的制作方法吗？',
                timestamp: '2023-12-01 14:30'
            },
            {
                id: 2,
                userId: 1,
                username: 'health_fan',
                avatar: 'https://picsum.photos/seed/user1/200/200.jpg',
                content: '当然！鸡胸肉用橄榄油和黑胡椒腌制后烤制，藜麦提前煮好，蔬菜用少量橄榄油烤制15分钟即可。',
                timestamp: '2023-12-01 15:45'
            }
        ],
        timestamp: '2023-12-01 10:30',
        liked: false
    },
    {
        id: 2,
        userId: 2,
        username: 'food_lover',
        avatar: 'https://picsum.photos/seed/user2/200/200.jpg',
        content: '坚持健康饮食一个月了，体重下降了3公斤，感觉整个人都轻松了很多！分享一下我的早餐：全麦面包、牛奶和水果，简单又营养。坚持就是胜利！💪',
        images: ['https://picsum.photos/seed/breakfast1/400/300.jpg'],
        tags: ['减重成功', '健康早餐', '坚持'],
        likes: 25,
        comments: [
            {
                id: 3,
                userId: 1,
                username: 'health_fan',
                avatar: 'https://picsum.photos/seed/user1/200/200.jpg',
                content: '太棒了！恭喜你的进步！坚持真的很重要，我也在努力中。',
                timestamp: '2023-12-02 09:15'
            }
        ],
        timestamp: '2023-12-02 08:00',
        liked: true
    },
    {
        id: 3,
        userId: 1,
        username: 'health_fan',
        avatar: 'https://picsum.photos/seed/user1/200/200.jpg',
        content: '今天学习了一个新的营养知识：蛋白质和碳水化合物的合理搭配可以提高饱腹感，帮助控制食欲。我的午餐就是这样搭配的，感觉下午不再想吃零食了！',
        images: ['https://picsum.photos/seed/lunch1/400/300.jpg'],
        tags: ['营养知识', '饮食搭配', '饱腹感'],
        likes: 18,
        comments: [],
        timestamp: '2023-12-03 12:30',
        liked: false
    }
];

// 商城商品数据
const mockProducts = [
    {
        id: 1,
        name: '有机燕麦片',
        description: '100%纯天然有机燕麦片，富含膳食纤维，有助于降低胆固醇，是健康早餐的理想选择。',
        price: 28.9,
        originalPrice: 35.9,
        image: 'https://picsum.photos/seed/product1/300/300.jpg',
        category: '谷物',
        rating: 4.8,
        reviews: 256,
        stock: 100,
        nutrition: {
            calories: 389,
            protein: 16.9,
            carbs: 66.3,
            fat: 6.9
        }
    },
    {
        id: 2,
        name: '特级初榨橄榄油',
        description: '地中海地区进口特级初榨橄榄油，富含单不饱和脂肪酸，有助于心血管健康。',
        price: 68.0,
        originalPrice: 88.0,
        image: 'https://picsum.photos/seed/product2/300/300.jpg',
        category: '油脂',
        rating: 4.9,
        reviews: 189,
        stock: 50,
        nutrition: {
            calories: 884,
            protein: 0,
            carbs: 0,
            fat: 100
        }
    },
    {
        id: 3,
        name: '有机藜麦',
        description: '南美安第斯山脉原产地有机藜麦，完全蛋白质来源，含有全部九种人体必需氨基酸。',
        price: 45.0,
        originalPrice: 55.0,
        image: 'https://picsum.photos/seed/product3/300/300.jpg',
        category: '谷物',
        rating: 4.7,
        reviews: 142,
        stock: 75,
        nutrition: {
            calories: 368,
            protein: 14.1,
            carbs: 64.2,
            fat: 6.1
        }
    },
    {
        id: 4,
        name: '混合坚果',
        description: '精选核桃、杏仁、腰果等多种坚果，富含健康脂肪和蛋白质，是理想的健康零食。',
        price: 35.9,
        originalPrice: 42.9,
        image: 'https://picsum.photos/seed/product4/300/300.jpg',
        category: '坚果',
        rating: 4.6,
        reviews: 312,
        stock: 80,
        nutrition: {
            calories: 607,
            protein: 20.0,
            carbs: 20.0,
            fat: 54.0
        }
    },
    {
        id: 5,
        name: '有机奇亚籽',
        description: '高纤维、高蛋白的超级食物，富含Omega-3脂肪酸，有助于消化和心血管健康。',
        price: 39.9,
        originalPrice: 48.0,
        image: 'https://picsum.photos/seed/product5/300/300.jpg',
        category: '种子',
        rating: 4.8,
        reviews: 178,
        stock: 60,
        nutrition: {
            calories: 486,
            protein: 16.5,
            carbs: 42.1,
            fat: 30.7
        }
    },
    {
        id: 6,
        name: '天然蜂蜜',
        description: '100%纯天然蜂蜜，未经过滤和加热，保留了所有天然酶和营养成分。',
        price: 32.0,
        originalPrice: 40.0,
        image: 'https://picsum.photos/seed/product6/300/300.jpg',
        category: '甜味剂',
        rating: 4.9,
        reviews: 224,
        stock: 90,
        nutrition: {
            calories: 304,
            protein: 0.3,
            carbs: 82.4,
            fat: 0
        }
    }
];

// 初始化模拟数据到本地存储
function initMockData() {
    // 如果本地存储中没有数据，则使用模拟数据初始化
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(mockUsers));
    }
    
    if (!localStorage.getItem('dietPlans')) {
        localStorage.setItem('dietPlans', JSON.stringify(mockDietPlans));
    }
    
    if (!localStorage.getItem('posts')) {
        localStorage.setItem('posts', JSON.stringify(mockPosts));
    }
    
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(mockProducts));
    }
    
    // 初始化购物车
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    
    // 设置当前登录用户（默认为第一个用户）
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(mockUsers[0]));
    }
}

// 导出模拟数据
window.mockData = {
    users: mockUsers,
    dietPlans: mockDietPlans,
    posts: mockPosts,
    products: mockProducts,
    initMockData
};