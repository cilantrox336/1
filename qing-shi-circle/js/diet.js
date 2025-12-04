// 饮食计划模块

// 模拟饮食计划数据存储
let dietPlans = [];

// 初始化饮食计划模块
function initDietPlanModule() {
    // 从本地存储加载饮食计划数据
    loadDietPlansFromLocalStorage();
    
    // 绑定生成饮食计划事件
    bindGeneratePlanEvents();
    
    // 绑定饮食计划交互事件
    bindDietPlanEvents();
    
    // 显示用户当前的饮食计划（如果有）
    displayCurrentDietPlan();
    
    console.log('饮食计划模块初始化完成');
}

// 从本地存储加载饮食计划数据
function loadDietPlansFromLocalStorage() {
    const dietPlansJson = localStorage.getItem('dietPlans');
    if (dietPlansJson) {
        dietPlans = JSON.parse(dietPlansJson);
    }
}

// 保存饮食计划数据到本地存储
function saveDietPlansToLocalStorage() {
    localStorage.setItem('dietPlans', JSON.stringify(dietPlans));
}

// 绑定生成饮食计划事件
function bindGeneratePlanEvents() {
    const generatePlanBtn = document.getElementById('generatePlanBtn');
    
    if (generatePlanBtn) {
        generatePlanBtn.addEventListener('click', async function() {
            const user = getUserFromLocalStorage();
            if (!user) {
                showNotification('请先登录', 'error');
                return;
            }
            
            // 检查用户是否已填写身高、体重等基本信息
            if (!user.height || !user.weight || !user.goal) {
                showNotification('请先完善个人资料', 'error');
                // 显示个人资料模态框
                showProfileModal();
                return;
            }
            
            // 显示加载状态
            generatePlanBtn.disabled = true;
            generatePlanBtn.textContent = '生成中...';
            
            // 模拟API延迟
            await simulateApiDelay(2000);
            
            // 生成饮食计划
            const dietPlan = generateDietPlan(user);
            
            // 保存饮食计划
            dietPlans.push(dietPlan);
            saveDietPlansToLocalStorage();
            
            // 显示饮食计划
            displayDietPlan(dietPlan);
            
            // 恢复按钮状态
            generatePlanBtn.disabled = false;
            generatePlanBtn.textContent = '生成饮食计划';
            
            showNotification('饮食计划生成成功', 'success');
        });
    }
}

// 绑定饮食计划交互事件
function bindDietPlanEvents() {
    // 查看饮食计划详情
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('view-plan-btn')) {
            const planId = e.target.getAttribute('data-plan-id');
            const plan = dietPlans.find(p => p.id === planId);
            
            if (plan) {
                showDietPlanDetail(plan);
            }
        }
    });
    
    // 删除饮食计划
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('delete-plan-btn')) {
            const planId = e.target.getAttribute('data-plan-id');
            
            if (confirm('确定要删除这个饮食计划吗？')) {
                // 从数组中移除计划
                dietPlans = dietPlans.filter(p => p.id !== planId);
                saveDietPlansToLocalStorage();
                
                // 更新UI
                displayCurrentDietPlan();
                
                showNotification('饮食计划已删除', 'success');
            }
        }
    });
    
    // 查看食物详情
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('food-item')) {
            const foodId = e.target.getAttribute('data-food-id');
            showFoodDetail(foodId);
        }
    });
}

// 生成饮食计划
function generateDietPlan(user) {
    const goal = user.goal || 'maintain';
    const height = user.height || 170;
    const weight = user.weight || 65;
    
    // 计算BMI
    const bmi = (weight / Math.pow(height / 100, 2)).toFixed(1);
    
    // 根据目标和BMI计算每日所需卡路里
    let dailyCalories = 2000; // 基础值
    
    if (goal === 'lose_weight') {
        dailyCalories = Math.max(1200, dailyCalories - 500);
    } else if (goal === 'gain_muscle') {
        dailyCalories = dailyCalories + 300;
    }
    
    // 创建饮食计划
    const dietPlan = {
        id: Date.now().toString(),
        userId: user.id,
        goal: goal,
        bmi: bmi,
        dailyCalories: dailyCalories,
        createdAt: new Date().toISOString(),
        meals: generateMeals(dailyCalories, goal),
        recommendations: generateRecommendations(goal, bmi)
    };
    
    return dietPlan;
}

// 生成餐食
function generateMeals(dailyCalories, goal) {
    // 分配卡路里到三餐
    const breakfastCalories = Math.round(dailyCalories * 0.3);
    const lunchCalories = Math.round(dailyCalories * 0.4);
    const dinnerCalories = Math.round(dailyCalories * 0.3);
    
    // 根据目标选择食物类型
    let foodType = 'balanced';
    if (goal === 'lose_weight') {
        foodType = 'low_calorie';
    } else if (goal === 'gain_muscle') {
        foodType = 'high_protein';
    }
    
    // 生成三餐
    return {
        breakfast: generateMeal('早餐', breakfastCalories, foodType),
        lunch: generateMeal('午餐', lunchCalories, foodType),
        dinner: generateMeal('晚餐', dinnerCalories, foodType)
    };
}

// 生成单餐
function generateMeal(mealName, calories, foodType) {
    // 模拟食物数据库
    const foodDatabase = {
        breakfast: {
            balanced: [
                { name: '燕麦粥', calories: 150, protein: 5, carbs: 27, fat: 3, unit: '碗', quantity: 1 },
                { name: '全麦面包', calories: 80, protein: 3, carbs: 15, fat: 1, unit: '片', quantity: 2 },
                { name: '煮鸡蛋', calories: 70, protein: 6, carbs: 1, fat: 5, unit: '个', quantity: 1 },
                { name: '牛奶', calories: 120, protein: 8, carbs: 12, fat: 5, unit: '杯', quantity: 1 },
                { name: '香蕉', calories: 100, protein: 1, carbs: 27, fat: 0, unit: '根', quantity: 1 }
            ],
            low_calorie: [
                { name: '燕麦粥', calories: 150, protein: 5, carbs: 27, fat: 3, unit: '碗', quantity: 1 },
                { name: '水煮蛋', calories: 70, protein: 6, carbs: 1, fat: 5, unit: '个', quantity: 1 },
                { name: '脱脂牛奶', calories: 80, protein: 8, carbs: 12, fat: 0, unit: '杯', quantity: 1 },
                { name: '苹果', calories: 80, protein: 0, carbs: 21, fat: 0, unit: '个', quantity: 1 }
            ],
            high_protein: [
                { name: '燕麦粥', calories: 150, protein: 5, carbs: 27, fat: 3, unit: '碗', quantity: 1 },
                { name: '煮鸡蛋', calories: 70, protein: 6, carbs: 1, fat: 5, unit: '个', quantity: 2 },
                { name: '牛奶', calories: 120, protein: 8, carbs: 12, fat: 5, unit: '杯', quantity: 1 },
                { name: '蛋白粉', calories: 120, protein: 25, carbs: 3, fat: 1, unit: '勺', quantity: 1 }
            ]
        },
        lunch: {
            balanced: [
                { name: '糙米饭', calories: 200, protein: 4, carbs: 45, fat: 1, unit: '碗', quantity: 1 },
                { name: '鸡胸肉', calories: 165, protein: 31, carbs: 0, fat: 4, unit: '块', quantity: 1 },
                { name: '西兰花', calories: 50, protein: 4, carbs: 10, fat: 1, unit: '份', quantity: 1 },
                { name: '番茄', calories: 30, protein: 1, carbs: 7, fat: 0, unit: '个', quantity: 1 },
                { name: '橄榄油', calories: 40, protein: 0, carbs: 0, fat: 4, unit: '勺', quantity: 1 }
            ],
            low_calorie: [
                { name: '糙米饭', calories: 100, protein: 2, carbs: 23, fat: 0, unit: '半碗', quantity: 1 },
                { name: '鸡胸肉', calories: 165, protein: 31, carbs: 0, fat: 4, unit: '块', quantity: 1 },
                { name: '西兰花', calories: 50, protein: 4, carbs: 10, fat: 1, unit: '份', quantity: 2 },
                { name: '番茄', calories: 30, protein: 1, carbs: 7, fat: 0, unit: '个', quantity: 1 },
                { name: '柠檬汁', calories: 10, protein: 0, carbs: 3, fat: 0, unit: '勺', quantity: 1 }
            ],
            high_protein: [
                { name: '糙米饭', calories: 200, protein: 4, carbs: 45, fat: 1, unit: '碗', quantity: 1 },
                { name: '鸡胸肉', calories: 330, protein: 62, carbs: 0, fat: 7, unit: '块', quantity: 2 },
                { name: '西兰花', calories: 50, protein: 4, carbs: 10, fat: 1, unit: '份', quantity: 1 },
                { name: '坚果', calories: 100, protein: 3, carbs: 4, fat: 9, unit: '把', quantity: 1 }
            ]
        },
        dinner: {
            balanced: [
                { name: '红薯', calories: 150, protein: 3, carbs: 34, fat: 0, unit: '个', quantity: 1 },
                { name: '鱼肉', calories: 200, protein: 40, carbs: 0, fat: 4, unit: '块', quantity: 1 },
                { name: '菠菜', calories: 30, protein: 3, carbs: 4, fat: 0, unit: '份', quantity: 1 },
                { name: '胡萝卜', calories: 40, protein: 1, carbs: 9, fat: 0, unit: '根', quantity: 1 },
                { name: '橄榄油', calories: 40, protein: 0, carbs: 0, fat: 4, unit: '勺', quantity: 1 }
            ],
            low_calorie: [
                { name: '紫薯', calories: 100, protein: 2, carbs: 23, fat: 0, unit: '个', quantity: 1 },
                { name: '鱼肉', calories: 200, protein: 40, carbs: 0, fat: 4, unit: '块', quantity: 1 },
                { name: '菠菜', calories: 30, protein: 3, carbs: 4, fat: 0, unit: '份', quantity: 2 },
                { name: '胡萝卜', calories: 40, protein: 1, carbs: 9, fat: 0, unit: '根', quantity: 1 }
            ],
            high_protein: [
                { name: '紫薯', calories: 150, protein: 3, carbs: 34, fat: 0, unit: '个', quantity: 1 },
                { name: '鱼肉', calories: 300, protein: 60, carbs: 0, fat: 6, unit: '块', quantity: 1.5 },
                { name: '菠菜', calories: 30, protein: 3, carbs: 4, fat: 0, unit: '份', quantity: 1 },
                { name: '坚果', calories: 100, protein: 3, carbs: 4, fat: 9, unit: '把', quantity: 1 }
            ]
        }
    };
    
    // 获取对应餐食和类型的食物列表
    const foodList = foodDatabase[mealName][foodType];
    
    // 随机选择食物，直到达到目标卡路里
    const selectedFoods = [];
    let totalCalories = 0;
    
    // 确保每种餐食至少有3-5种食物
    const minFoods = 3;
    const maxFoods = 5;
    
    // 随机选择食物数量
    const foodCount = Math.floor(Math.random() * (maxFoods - minFoods + 1)) + minFoods;
    
    // 复制食物列表，避免修改原数组
    const availableFoods = [...foodList];
    
    // 随机选择食物
    for (let i = 0; i < foodCount && availableFoods.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * availableFoods.length);
        const food = availableFoods.splice(randomIndex, 1)[0];
        
        // 根据目标卡路里调整食物数量
        const targetCalories = calories / foodCount;
        const adjustedQuantity = Math.max(0.5, Math.min(2, targetCalories / food.calories));
        
        selectedFoods.push({
            ...food,
            quantity: adjustedQuantity,
            calories: Math.round(food.calories * adjustedQuantity),
            protein: Math.round(food.protein * adjustedQuantity),
            carbs: Math.round(food.carbs * adjustedQuantity),
            fat: Math.round(food.fat * adjustedQuantity)
        });
        
        totalCalories += selectedFoods[selectedFoods.length - 1].calories;
    }
    
    // 计算总营养素
    const totalProtein = selectedFoods.reduce((sum, food) => sum + food.protein, 0);
    const totalCarbs = selectedFoods.reduce((sum, food) => sum + food.carbs, 0);
    const totalFat = selectedFoods.reduce((sum, food) => sum + food.fat, 0);
    
    return {
        name: mealName,
        foods: selectedFoods,
        totalCalories: totalCalories,
        totalProtein: totalProtein,
        totalCarbs: totalCarbs,
        totalFat: totalFat
    };
}

// 生成饮食建议
function generateRecommendations(goal, bmi) {
    const recommendations = {
        lose_weight: [
            '控制总热量摄入，保持热量赤字',
            '增加蔬菜和水果的摄入，提供饱腹感',
            '选择低GI食物，稳定血糖',
            '适量运动，提高代谢率',
            '多喝水，每天至少8杯水'
        ],
        gain_muscle: [
            '增加蛋白质摄入，每公斤体重1.5-2克',
            '适量增加碳水化合物，提供训练能量',
            '训练后及时补充蛋白质和碳水',
            '保证充足睡眠，促进肌肉恢复',
            '定期进行力量训练'
        ],
        maintain: [
            '保持均衡饮食，各类营养素适量摄入',
            '控制食物份量，避免过量',
            '定期运动，保持健康体重',
            '多喝水，保持身体水分平衡',
            '规律作息，保持良好生活习惯'
        ],
        health: [
            '多吃蔬菜水果，摄入丰富维生素',
            '选择全谷物食品，增加膳食纤维',
            '减少加工食品，选择天然食物',
            '适量摄入优质蛋白质',
            '保持饮食多样性，避免单一饮食'
        ]
    };
    
    // 根据BMI添加额外建议
    let bmiAdvice = '';
    if (bmi < 18.5) {
        bmiAdvice = '您的BMI偏低，建议适当增加营养摄入，保持健康体重';
    } else if (bmi >= 18.5 && bmi < 24) {
        bmiAdvice = '您的BMI正常，继续保持健康的生活方式';
    } else if (bmi >= 24 && bmi < 28) {
        bmiAdvice = '您的BMI偏高，建议控制饮食，增加运动';
    } else {
        bmiAdvice = '您的BMI过高，建议咨询专业营养师，制定减重计划';
    }
    
    return {
        goal: recommendations[goal] || recommendations.maintain,
        bmi: bmiAdvice
    };
}

// 显示用户当前的饮食计划
function displayCurrentDietPlan() {
    const user = getUserFromLocalStorage();
    if (!user) return;
    
    // 获取用户最新的饮食计划
    const userPlans = dietPlans.filter(plan => plan.userId === user.id);
    const latestPlan = userPlans.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0];
    
    const dietPlanContainer = document.getElementById('dietPlanContainer');
    if (!dietPlanContainer) return;
    
    if (latestPlan) {
        displayDietPlan(latestPlan);
    } else {
        // 显示提示信息
        dietPlanContainer.innerHTML = `
            <div class="empty-state">
                <h3>您还没有饮食计划</h3>
                <p>点击"生成饮食计划"按钮，获取个性化的饮食建议</p>
                <button id="generatePlanBtn" class="ant-btn ant-btn-primary">生成饮食计划</button>
            </div>
        `;
        
        // 重新绑定生成按钮事件
        bindGeneratePlanEvents();
    }
}

// 显示饮食计划
function displayDietPlan(dietPlan) {
    const dietPlanContainer = document.getElementById('dietPlanContainer');
    if (!dietPlanContainer) return;
    
    // 格式化创建日期
    const createdDate = new Date(dietPlan.createdAt).toLocaleDateString();
    
    // 获取目标文本
    const goalText = {
        lose_weight: '减脂',
        gain_muscle: '增肌',
        maintain: '保持身材',
        health: '健康养生'
    };
    
    // 生成饮食计划HTML
    const planHTML = `
        <div class="diet-plan-card">
            <div class="plan-header">
                <h3>个性化饮食计划</h3>
                <div class="plan-meta">
                    <span class="plan-goal">目标：${goalText[dietPlan.goal] || '保持身材'}</span>
                    <span class="plan-date">创建日期：${createdDate}</span>
                </div>
            </div>
            
            <div class="plan-summary">
                <div class="summary-item">
                    <span class="summary-label">BMI</span>
                    <span class="summary-value">${dietPlan.bmi}</span>
                </div>
                <div class="summary-item">
                    <span class="summary-label">每日卡路里</span>
                    <span class="summary-value">${dietPlan.dailyCalories} kcal</span>
                </div>
            </div>
            
            <div class="plan-meals">
                <div class="meal-section">
                    <h4>早餐 (${dietPlan.meals.breakfast.totalCalories} kcal)</h4>
                    <div class="meal-foods">
                        ${dietPlan.meals.breakfast.foods.map(food => `
                            <div class="food-item" data-food-id="${food.name}">
                                <div class="food-name">${food.name}</div>
                                <div class="food-quantity">${food.quantity} ${food.unit}</div>
                                <div class="food-calories">${food.calories} kcal</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="meal-nutrition">
                        <div class="nutrition-item">
                            <span class="nutrition-label">蛋白质</span>
                            <span class="nutrition-value">${dietPlan.meals.breakfast.totalProtein}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">碳水</span>
                            <span class="nutrition-value">${dietPlan.meals.breakfast.totalCarbs}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">脂肪</span>
                            <span class="nutrition-value">${dietPlan.meals.breakfast.totalFat}g</span>
                        </div>
                    </div>
                </div>
                
                <div class="meal-section">
                    <h4>午餐 (${dietPlan.meals.lunch.totalCalories} kcal)</h4>
                    <div class="meal-foods">
                        ${dietPlan.meals.lunch.foods.map(food => `
                            <div class="food-item" data-food-id="${food.name}">
                                <div class="food-name">${food.name}</div>
                                <div class="food-quantity">${food.quantity} ${food.unit}</div>
                                <div class="food-calories">${food.calories} kcal</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="meal-nutrition">
                        <div class="nutrition-item">
                            <span class="nutrition-label">蛋白质</span>
                            <span class="nutrition-value">${dietPlan.meals.lunch.totalProtein}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">碳水</span>
                            <span class="nutrition-value">${dietPlan.meals.lunch.totalCarbs}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">脂肪</span>
                            <span class="nutrition-value">${dietPlan.meals.lunch.totalFat}g</span>
                        </div>
                    </div>
                </div>
                
                <div class="meal-section">
                    <h4>晚餐 (${dietPlan.meals.dinner.totalCalories} kcal)</h4>
                    <div class="meal-foods">
                        ${dietPlan.meals.dinner.foods.map(food => `
                            <div class="food-item" data-food-id="${food.name}">
                                <div class="food-name">${food.name}</div>
                                <div class="food-quantity">${food.quantity} ${food.unit}</div>
                                <div class="food-calories">${food.calories} kcal</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="meal-nutrition">
                        <div class="nutrition-item">
                            <span class="nutrition-label">蛋白质</span>
                            <span class="nutrition-value">${dietPlan.meals.dinner.totalProtein}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">碳水</span>
                            <span class="nutrition-value">${dietPlan.meals.dinner.totalCarbs}g</span>
                        </div>
                        <div class="nutrition-item">
                            <span class="nutrition-label">脂肪</span>
                            <span class="nutrition-value">${dietPlan.meals.dinner.totalFat}g</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="plan-recommendations">
                <h4>饮食建议</h4>
                <ul>
                    ${dietPlan.recommendations.goal.map(rec => `<li>${rec}</li>`).join('')}
                </ul>
                <p class="bmi-advice">${dietPlan.recommendations.bmi}</p>
            </div>
            
            <div class="plan-actions">
                <button class="view-plan-btn ant-btn ant-btn-default" data-plan-id="${dietPlan.id}">查看详情</button>
                <button class="delete-plan-btn ant-btn ant-btn-danger" data-plan-id="${dietPlan.id}">删除计划</button>
                <button id="generatePlanBtn" class="ant-btn ant-btn-primary">生成新计划</button>
            </div>
        </div>
    `;
    
    dietPlanContainer.innerHTML = planHTML;
    
    // 重新绑定事件
    bindGeneratePlanEvents();
    bindDietPlanEvents();
}

// 显示饮食计划详情
function showDietPlanDetail(plan) {
    // 这里可以实现一个更详细的模态框显示饮食计划
    // 目前简化处理，直接显示通知
    showNotification('饮食计划详情功能开发中', 'info');
}

// 显示食物详情
function showFoodDetail(foodId) {
    // 这里可以实现一个食物详情模态框
    // 目前简化处理，直接显示通知
    showNotification(`食物"${foodId}"详情功能开发中`, 'info');
}

// 暴露必要的函数给外部使用
window.initDietPlanModule = initDietPlanModule;