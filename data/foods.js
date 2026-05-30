// Danh sách thực phẩm với thông tin dinh dưỡng (trên 100g)
const FOODS_DATABASE = {
  // Cơm, mì, bánh
  'Cơm trắng': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, unit: 'g' },
  'Mỳ sợi': { calories: 138, protein: 3.6, carbs: 28, fat: 0.3, fiber: 1.8, unit: 'g' },
  'Bánh mì': { calories: 265, protein: 9, carbs: 49, fat: 3.3, fiber: 2.7, unit: 'g' },
  
  // Thịt
  'Thịt gà (ngực)': { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, unit: 'g' },
  'Thịt heo': { calories: 242, protein: 27, carbs: 0, fat: 14, fiber: 0, unit: 'g' },
  'Cá': { calories: 100, protein: 20, carbs: 0, fat: 1.3, fiber: 0, unit: 'g' },
  
  // Rau
  'Rau cải xoăn': { calories: 49, protein: 3.3, carbs: 9, fat: 0.6, fiber: 2.2, unit: 'g' },
  'Cà chua': { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, fiber: 1.2, unit: 'g' },
  'Bắp cải': { calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1, fiber: 2.4, unit: 'g' },
  'Cà rốt': { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8, unit: 'g' },
  
  // Trái cây
  'Táo': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, unit: 'g' },
  'Chuối': { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, unit: 'g' },
  'Cam': { calories: 47, protein: 0.7, carbs: 12, fat: 0.3, fiber: 2.4, unit: 'g' },
  
  // Sữa và sản phẩm từ sữa
  'Sữa': { calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, fiber: 0, unit: 'ml' },
  'Phô mai': { calories: 402, protein: 25, carbs: 1.3, fat: 33, fiber: 0, unit: 'g' },
  
  // Trứng
  'Trứng gà': { calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, unit: 'quả' },
  
  // Hạt và dầu
  'Dầu ô liu': { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0, unit: 'ml' },
  'Hạnh nhân': { calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12.5, unit: 'g' },
};

// Danh sách các đơn vị
const UNITS = ['g', 'ml', 'quả', 'muỗng cà phê', 'muỗng canh', 'chén'];
