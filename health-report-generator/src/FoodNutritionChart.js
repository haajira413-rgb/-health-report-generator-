import React, { useState } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tabs,
  Tab,
  Grid,
  TextField,
  IconButton,
  Tooltip,
  Box
} from '@mui/material';
import { 
  Close, 
  Search, 
  FilterList, 
  ArrowUpward, 
  ArrowDownward,
  LocalPizza,
  Fastfood,
  Egg,
  SetMeal,
  RestaurantMenu,
  Cake,
  Icecream,
  BreakfastDining
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer } from 'recharts';

// Food icons mapping
const FOOD_ICONS = {
  // Proteins
  'Chicken breast': <Egg fontSize="small" />,
  'Fish': <SetMeal fontSize="small" />,
  'Eggs': <Egg fontSize="small" />,
  'Tofu': <RestaurantMenu fontSize="small" />,
  'Lentils': <BreakfastDining fontSize="small" />,
  'Red meat': <Fastfood fontSize="small" />,
  'Full-fat dairy': <Icecream fontSize="small" />,
  
  // Carbs
  'Brown rice': <SetMeal fontSize="small" />,
  'Quinoa': <BreakfastDining fontSize="small" />,
  'Whole wheat bread': <LocalPizza fontSize="small" />,
  'Sweet potatoes': <BreakfastDining fontSize="small" />,
  'White rice': <SetMeal fontSize="small" />,
  'Potatoes': <LocalPizza fontSize="small" />,
  
  // Default
  'default': <Fastfood fontSize="small" />
};

// Enhanced nutrition data
const NUTRITION_DATA = {
  // Proteins
  'Chicken breast': { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0 },
  'Fish': { calories: 206, protein: 22, carbs: 0, fat: 13, fiber: 0 },
  'Eggs': { calories: 143, protein: 13, carbs: 0.7, fat: 9.5, fiber: 0 },
  'Tofu': { calories: 76, protein: 8, carbs: 1.9, fat: 4.8, fiber: 0.3 },
  'Lentils': { calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 8 },
  'Red meat': { calories: 250, protein: 26, carbs: 0, fat: 17, fiber: 0 },
  'Full-fat dairy': { calories: 150, protein: 8, carbs: 12, fat: 8, fiber: 0 },
  
  // Carbs
  'Brown rice': { calories: 111, protein: 2.6, carbs: 23, fat: 0.9, fiber: 1.8 },
  'Quinoa': { calories: 120, protein: 4.4, carbs: 21, fat: 1.9, fiber: 2.8 },
  'Whole wheat bread': { calories: 247, protein: 13, carbs: 41, fat: 3.2, fiber: 7 },
  'Sweet potatoes': { calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3 },
  'White rice': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4 },
  'Potatoes': { calories: 77, protein: 2, carbs: 17, fat: 0.1, fiber: 2.2 },
  
  // Fats
  'Avocado': { calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7 },
  'Nuts': { calories: 607, protein: 20, carbs: 21, fat: 54, fiber: 7 },
  'Olive oil': { calories: 884, protein: 0, carbs: 0, fat: 100, fiber: 0 },
  'Flaxseeds': { calories: 534, protein: 18, carbs: 29, fat: 42, fiber: 27 },
  'Peanut butter': { calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6 },
  'Cheese': { calories: 402, protein: 25, carbs: 1.3, fat: 33, fiber: 0 },
  
  // Vegetables
  'Broccoli': { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6 },
  'Spinach': { calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, fiber: 2.2 },
  'Carrots': { calories: 41, protein: 0.9, carbs: 10, fat: 0.2, fiber: 2.8 },
  'Bell peppers': { calories: 31, protein: 1, carbs: 6, fat: 0.3, fiber: 2.1 },
  'Leafy greens': { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2, fiber: 1.6 },
  'Zucchini': { calories: 17, protein: 1.2, carbs: 3.1, fat: 0.3, fiber: 1 },
  'Beets': { calories: 43, protein: 1.6, carbs: 10, fat: 0.2, fiber: 2.8 },
  'Garlic': { calories: 149, protein: 6.4, carbs: 33, fat: 0.5, fiber: 2.1 },
  
  // Fruits
  'Apples': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4 },
  'Berries': { calories: 57, protein: 0.7, carbs: 14, fat: 0.3, fiber: 2.4 },
  'Bananas': { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6 },
  'Oranges': { calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4 },
  'Watermelon': { calories: 30, protein: 0.6, carbs: 8, fat: 0.2, fiber: 0.4 },
  'Kiwi': { calories: 61, protein: 1.1, carbs: 15, fat: 0.5, fiber: 3 }
};

const FoodNutritionChart = ({ open, onClose, foodRecommendations }) => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  
  // Combine all recommended foods
  const allFoods = [
    ...foodRecommendations.proteins.map(food => ({ 
      name: food, 
      category: 'Protein',
      icon: FOOD_ICONS[food] || FOOD_ICONS['default']
    })),
    ...foodRecommendations.carbs.map(food => ({ 
      name: food, 
      category: 'Carbohydrate',
      icon: FOOD_ICONS[food] || FOOD_ICONS['default']
    })),
    ...foodRecommendations.fats.map(food => ({ 
      name: food, 
      category: 'Fat',
      icon: FOOD_ICONS[food] || FOOD_ICONS['default']
    })),
    ...foodRecommendations.vegetables.map(food => ({ 
      name: food, 
      category: 'Vegetable',
      icon: FOOD_ICONS[food] || FOOD_ICONS['default']
    })),
    ...foodRecommendations.fruits.map(food => ({ 
      name: food, 
      category: 'Fruit',
      icon: FOOD_ICONS[food] || FOOD_ICONS['default']
    }))
  ];

  // Filter foods based on search term
  const filteredFoods = allFoods.filter(food => 
    food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    food.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort foods
  const sortedFoods = [...filteredFoods].sort((a, b) => {
    if (sortConfig.key === 'name' || sortConfig.key === 'category') {
      return sortConfig.direction === 'asc' 
        ? a[sortConfig.key].localeCompare(b[sortConfig.key])
        : b[sortConfig.key].localeCompare(a[sortConfig.key]);
    } else {
      const aValue = NUTRITION_DATA[a.name]?.[sortConfig.key] || 0;
      const bValue = NUTRITION_DATA[b.name]?.[sortConfig.key] || 0;
      return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
    }
  });

  // Prepare data for charts
  const chartData = sortedFoods.map(food => ({
    name: food.name,
    calories: NUTRITION_DATA[food.name]?.calories || 0,
    protein: NUTRITION_DATA[food.name]?.protein || 0,
    carbs: NUTRITION_DATA[food.name]?.carbs || 0,
    fat: NUTRITION_DATA[food.name]?.fat || 0
  }));

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ column }) => (
    <span style={{ marginLeft: 5 }}>
      {sortConfig.key === column ? (
        sortConfig.direction === 'asc' ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />
      ) : null}
    </span>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle>
        <Typography variant="h5" gutterBottom>
          Food Nutrition Information (per 100g)
        </Typography>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Search foods..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: <Search color="action" sx={{ mr: 1 }} />
          }}
        />
      </DialogTitle>
      <DialogContent>
        <Tabs 
          value={tabValue} 
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ mb: 2 }}
        >
          <Tab label="Table View" />
          <Tab label="Calories Chart" />
          <Tab label="Protein Chart" />
        </Tabs>
        
        {tabValue === 0 && (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <Button 
                      onClick={() => handleSort('name')}
                      startIcon={<FilterList />}
                      endIcon={<SortIcon column="name" />}
                    >
                      Food
                    </Button>
                  </TableCell>
                  <TableCell>
                    <Button 
                      onClick={() => handleSort('category')}
                      startIcon={<FilterList />}
                      endIcon={<SortIcon column="category" />}
                    >
                      Category
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      onClick={() => handleSort('calories')}
                      endIcon={<SortIcon column="calories" />}
                    >
                      Calories
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      onClick={() => handleSort('protein')}
                      endIcon={<SortIcon column="protein" />}
                    >
                      Protein (g)
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      onClick={() => handleSort('carbs')}
                      endIcon={<SortIcon column="carbs" />}
                    >
                      Carbs (g)
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      onClick={() => handleSort('fat')}
                      endIcon={<SortIcon column="fat" />}
                    >
                      Fat (g)
                    </Button>
                  </TableCell>
                  <TableCell align="right">
                    <Button 
                      onClick={() => handleSort('fiber')}
                      endIcon={<SortIcon column="fiber" />}
                    >
                      Fiber (g)
                    </Button>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedFoods.map((food, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Tooltip title={food.category}>
                          {food.icon}
                        </Tooltip>
                        <span style={{ marginLeft: 8 }}>{food.name}</span>
                      </Box>
                    </TableCell>
                    <TableCell>{food.category}</TableCell>
                    <TableCell align="right">{NUTRITION_DATA[food.name]?.calories || 'N/A'}</TableCell>
                    <TableCell align="right">{NUTRITION_DATA[food.name]?.protein || 'N/A'}</TableCell>
                    <TableCell align="right">{NUTRITION_DATA[food.name]?.carbs || 'N/A'}</TableCell>
                    <TableCell align="right">{NUTRITION_DATA[food.name]?.fat || 'N/A'}</TableCell>
                    <TableCell align="right">{NUTRITION_DATA[food.name]?.fiber || 'N/A'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {tabValue === 1 && (
          <Box sx={{ height: 500, mt: 2 }}>
            <Typography variant="h6" gutterBottom align="center">
              Calories Comparison
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                <YAxis />
                <ChartTooltip />
                <Bar dataKey="calories" fill="#8884d8" name="Calories" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}

        {tabValue === 2 && (
          <Box sx={{ height: 500, mt: 2 }}>
            <Typography variant="h6" gutterBottom align="center">
              Protein Content Comparison
            </Typography>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                <YAxis />
                <ChartTooltip />
                <Bar dataKey="protein" fill="#82ca9d" name="Protein (g)" />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button 
          onClick={onClose} 
          startIcon={<Close />}
          variant="contained"
          color="primary"
          sx={{ mb: 1, mr: 1 }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FoodNutritionChart;