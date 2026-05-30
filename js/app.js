// ============= STATE MANAGEMENT =============
class NutritionApp {
  constructor() {
    this.members = this.loadMembers();
    this.meals = this.loadMeals();
    this.selectedMember = this.members.length > 0 ? this.members[0].id : null;
    this.currentWeekStart = this.getWeekStart(new Date());
    this.chart = null;
    this.init();
  }

  // ============= INITIALIZATION =============
  init() {
    this.setupEventListeners();
    this.render();
  }

  setupEventListeners() {
    // Thành viên
    document.getElementById('memberNameInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.addMember();
    });
    document.getElementById('addMemberBtn').addEventListener('click', () => this.addMember());

    // Bữa ăn
    document.getElementById('addMealBtn').addEventListener('click', () => this.addMeal());
    document.getElementById('mealDateInput').addEventListener('change', (e) => {
      this.mealDate = e.target.value;
    });

    // Tabs
    document.querySelectorAll('.tab-button').forEach(btn => {
      btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
    });

    // Navigation tuần
    document.getElementById('prevWeekBtn').addEventListener('click', () => this.previousWeek());
    document.getElementById('nextWeekBtn').addEventListener('click', () => this.nextWeek());
  }

  // ============= MEMBER MANAGEMENT =============
  addMember() {
    const input = document.getElementById('memberNameInput');
    const name = input.value.trim();

    if (!name) {
      alert('Vui lòng nhập tên thành viên');
      return;
    }

    const member = {
      id: Date.now(),
      name: name,
      createdAt: new Date().toISOString()
    };

    this.members.push(member);
    this.saveMembers();
    input.value = '';

    if (this.selectedMember === null) {
      this.selectedMember = member.id;
    }

    this.render();
  }

  deleteMember(memberId) {
    if (confirm('Bạn chắc chắn muốn xóa thành viên này?')) {
      this.members = this.members.filter(m => m.id !== memberId);
      this.meals = this.meals.filter(meal => meal.memberId !== memberId);

      if (this.selectedMember === memberId) {
        this.selectedMember = this.members.length > 0 ? this.members[0].id : null;
      }

      this.saveMembers();
      this.saveMeals();
      this.render();
    }
  }

  selectMember(memberId) {
    this.selectedMember = memberId;
    this.render();
  }

  // ============= MEAL MANAGEMENT =============
  addMeal() {
    if (!this.selectedMember) {
      alert('Vui lòng chọn thành viên trước');
      return;
    }

    const foodName = document.getElementById('foodSelect').value;
    const quantity = parseFloat(document.getElementById('quantityInput').value);
    const date = document.getElementById('mealDateInput').value;

    if (!foodName || !quantity || quantity <= 0 || !date) {
      alert('Vui lòng điền đầy đủ thông tin');
      return;
    }

    const food = FOODS_DATABASE[foodName];
    if (!food) {
      alert('Thực phẩm không tồn tại');
      return;
    }

    const meal = {
      id: Date.now(),
      memberId: this.selectedMember,
      foodName: foodName,
      quantity: quantity,
      date: date,
      calories: (food.calories * quantity) / 100,
      protein: (food.protein * quantity) / 100,
      carbs: (food.carbs * quantity) / 100,
      fat: (food.fat * quantity) / 100,
      fiber: (food.fiber * quantity) / 100,
      createdAt: new Date().toISOString()
    };

    this.meals.push(meal);
    this.saveMeals();

    document.getElementById('foodSelect').value = '';
    document.getElementById('quantityInput').value = '';
    document.getElementById('mealDateInput').value = new Date().toISOString().split('T')[0];

    this.render();
  }

  deleteMeal(mealId) {
    if (confirm('Bạn chắc chắn muốn xóa bữa ăn này?')) {
      this.meals = this.meals.filter(m => m.id !== mealId);
      this.saveMeals();
      this.render();
    }
  }

  // ============= CALCULATION =============
  getDailyNutrition(memberId, date) {
    const memberMeals = this.meals.filter(
      m => m.memberId === memberId && m.date === date
    );

    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      mealCount: memberMeals.length
    };

    memberMeals.forEach(meal => {
      totals.calories += meal.calories;
      totals.protein += meal.protein;
      totals.carbs += meal.carbs;
      totals.fat += meal.fat;
      totals.fiber += meal.fiber;
    });

    return totals;
  }

  getWeeklyNutrition(memberId) {
    const weekEnd = new Date(this.currentWeekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);

    const weekDays = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(this.currentWeekStart);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      weekDays.push({
        date: dateStr,
        dayName: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][date.getDay()],
        nutrition: this.getDailyNutrition(memberId, dateStr)
      });
    }

    return weekDays;
  }

  // ============= DATE UTILS =============
  getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  }

  previousWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() - 7);
    this.render();
  }

  nextWeek() {
    this.currentWeekStart.setDate(this.currentWeekStart.getDate() + 7);
    this.render();
  }

  formatDate(dateStr) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('vi-VN', {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit'
    });
  }

  // ============= RENDERING =============
  render() {
    this.renderMembers();
    this.renderMealForm();
    this.renderMeals();
    this.renderDailyNutrition();
    this.renderWeeklyChart();
  }

  renderMembers() {
    const container = document.getElementById('membersList');
    if (this.members.length === 0) {
      container.innerHTML = '<div class="empty-state">Chưa có thành viên nào</div>';
      return;
    }

    container.innerHTML = this.members.map(member => `
      <div class="member-badge ${this.selectedMember === member.id ? 'active' : 'inactive'}">
        <span onclick="app.selectMember(${member.id})" style="cursor: pointer;">👤 ${member.name}</span>
        <button class="btn btn-danger" onclick="app.deleteMember(${member.id})">Xóa</button>
      </div>
    `).join('');
  }

  renderMealForm() {
    const foodSelect = document.getElementById('foodSelect');
    if (foodSelect.options.length <= 1) {
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = '-- Chọn thực phẩm --';
      foodSelect.appendChild(defaultOption);

      Object.keys(FOODS_DATABASE).sort().forEach(food => {
        const option = document.createElement('option');
        option.value = food;
        option.textContent = food;
        foodSelect.appendChild(option);
      });
    }

    document.getElementById('mealDateInput').value = new Date().toISOString().split('T')[0];
  }

  renderMeals() {
    if (!this.selectedMember) {
      document.getElementById('mealsList').innerHTML = '<div class="empty-state">Vui lòng chọn thành viên</div>';
      return;
    }

    const memberMeals = this.meals
      .filter(m => m.memberId === this.selectedMember)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 50);

    if (memberMeals.length === 0) {
      document.getElementById('mealsList').innerHTML = '<div class="empty-state">Chưa có bữa ăn nào</div>';
      return;
    }

    document.getElementById('mealsList').innerHTML = memberMeals.map(meal => `
      <div class="meal-item">
        <div class="meal-item-header">
          <span class="meal-item-title">🍽️ ${meal.foodName}</span>
          <div>
            <span class="meal-item-date">${this.formatDate(meal.date)}</span>
            <button class="btn btn-danger" onclick="app.deleteMeal(${meal.id})">Xóa</button>
          </div>
        </div>
        <div class="meal-item-nutrition">
          <div class="nutrition-badge">
            <strong>${Math.round(meal.calories)}</strong>
            <span>Calo</span>
          </div>
          <div class="nutrition-badge">
            <strong>${meal.protein.toFixed(1)}g</strong>
            <span>Protein</span>
          </div>
          <div class="nutrition-badge">
            <strong>${meal.carbs.toFixed(1)}g</strong>
            <span>Carbs</span>
          </div>
          <div class="nutrition-badge">
            <strong>${meal.fat.toFixed(1)}g</strong>
            <span>Fat</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  renderDailyNutrition() {
    if (!this.selectedMember) return;

    const today = new Date().toISOString().split('T')[0];
    const nutrition = this.getDailyNutrition(this.selectedMember, today);

    const container = document.getElementById('dailyNutrition');
    container.innerHTML = `
      <div class="nutrition-stat">
        <span class="nutrition-stat-value">${Math.round(nutrition.calories)}</span>
        <span class="nutrition-stat-label">Calo (kcal)</span>
      </div>
      <div class="nutrition-stat">
        <span class="nutrition-stat-value">${nutrition.protein.toFixed(1)}g</span>
        <span class="nutrition-stat-label">Protein</span>
      </div>
      <div class="nutrition-stat">
        <span class="nutrition-stat-value">${nutrition.carbs.toFixed(1)}g</span>
        <span class="nutrition-stat-label">Carbohydrate</span>
      </div>
      <div class="nutrition-stat">
        <span class="nutrition-stat-value">${nutrition.fat.toFixed(1)}g</span>
        <span class="nutrition-stat-label">Fat</span>
      </div>
      <div class="nutrition-stat">
        <span class="nutrition-stat-value">${nutrition.fiber.toFixed(1)}g</span>
        <span class="nutrition-stat-label">Fiber</span>
      </div>
    `;
  }

  renderWeeklyChart() {
    if (!this.selectedMember) return;

    const weeklyData = this.getWeeklyNutrition(this.selectedMember);
    const canvasContainer = document.getElementById('chartContainer');

    const labels = weeklyData.map(d => d.dayName);
    const caloriesData = weeklyData.map(d => Math.round(d.nutrition.calories));
    const proteinData = weeklyData.map(d => d.nutrition.protein.toFixed(1));
    const carbsData = weeklyData.map(d => d.nutrition.carbs.toFixed(1));

    // Destroy old chart if exists
    if (this.chart) {
      this.chart.destroy();
    }

    const canvas = document.createElement('canvas');
    canvasContainer.innerHTML = '';
    canvasContainer.appendChild(canvas);

    this.chart = new Chart(canvas, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Calo',
            data: caloriesData,
            borderColor: '#667eea',
            backgroundColor: 'rgba(102, 126, 234, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: '#667eea'
          },
          {
            label: 'Protein (g)',
            data: proteinData,
            borderColor: '#764ba2',
            backgroundColor: 'rgba(118, 75, 162, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: false,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: '#764ba2'
          },
          {
            label: 'Carbs (g)',
            data: carbsData,
            borderColor: '#f39c12',
            backgroundColor: 'rgba(243, 156, 18, 0.1)',
            borderWidth: 3,
            tension: 0.4,
            fill: false,
            pointRadius: 6,
            pointHoverRadius: 8,
            pointBackgroundColor: '#f39c12'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              font: { size: 12, weight: 'bold' },
              padding: 15,
              usePointStyle: true
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: { font: { size: 11 } }
          },
          x: {
            grid: { display: false },
            ticks: { font: { size: 11, weight: 'bold' } }
          }
        }
      }
    });
  }

  switchTab(tabName) {
    document.querySelectorAll('.tab-button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.toggle('active', content.id === `${tabName}Tab`);
    });
  }

  // ============= STORAGE =============
  saveMembers() {
    localStorage.setItem('nutrition_members', JSON.stringify(this.members));
  }

  loadMembers() {
    const data = localStorage.getItem('nutrition_members');
    return data ? JSON.parse(data) : [];
  }

  saveMeals() {
    localStorage.setItem('nutrition_meals', JSON.stringify(this.meals));
  }

  loadMeals() {
    const data = localStorage.getItem('nutrition_meals');
    return data ? JSON.parse(data) : [];
  }
}

// ============= INITIALIZATION =============
let app;
document.addEventListener('DOMContentLoaded', () => {
  app = new NutritionApp();
});
