import React, { useState } from 'react';
import { Container, Typography, Box, TextField, Button, Paper, Grid, Divider } from '@mui/material';
import { Calculate, Restaurant, LocalHospital, FitnessCenter, Print } from '@mui/icons-material';
import { styled } from '@mui/system';
import FoodNutritionChart from './FoodNutritionChart';

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  marginTop: theme.spacing(3),
  borderRadius: '15px',
  boxShadow: '0 8px 32px rgba(0,0,0,0.1)'
}));

const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    height: '',
    weight: '',
    gender: 'male',
    activityLevel: 'moderate',
    healthConditions: [],
    allergies: ''
  });

  const [report, setReport] = useState(null);
  const [errors, setErrors] = useState({});
  const [chartOpen, setChartOpen] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.age || formData.age < 1 || formData.age > 120) newErrors.age = 'Enter valid age (1-120)';
    if (!formData.height || formData.height < 50 || formData.height > 250) newErrors.height = 'Enter valid height (50-250 cm)';
    if (!formData.weight || formData.weight < 20 || formData.weight > 300) newErrors.weight = 'Enter valid weight (20-300 kg)';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateBMI = () => {
    const heightInMeters = formData.height / 100;
    return (formData.weight / (heightInMeters * heightInMeters)).toFixed(1);
  };

  const getBMIStatus = (bmi) => {
    if (bmi < 18.5) return 'Underweight';
    if (bmi >= 18.5 && bmi < 25) return 'Normal weight';
    if (bmi >= 25 && bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const getCalorieNeeds = () => {
    // Harris-Benedict equation
    let bmr;
    if (formData.gender === 'male') {
      bmr = 88.362 + (13.397 * formData.weight) + (4.799 * formData.height) - (5.677 * formData.age);
    } else {
      bmr = 447.593 + (9.247 * formData.weight) + (3.098 * formData.height) - (4.330 * formData.age);
    }

    // Activity level multiplier
    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    };

    return Math.round(bmr * activityMultipliers[formData.activityLevel]);
  };

  const getFoodRecommendations = (bmiStatus) => {
    const recommendations = {
      proteins: [],
      carbs: [],
      fats: [],
      vegetables: [],
      fruits: []
    };

    // Base recommendations
    recommendations.proteins = ['Chicken breast', 'Fish', 'Eggs', 'Tofu', 'Lentils'];
    recommendations.carbs = ['Brown rice', 'Quinoa', 'Whole wheat bread', 'Sweet potatoes'];
    recommendations.fats = ['Avocado', 'Nuts', 'Olive oil', 'Flaxseeds'];
    recommendations.vegetables = ['Broccoli', 'Spinach', 'Carrots', 'Bell peppers'];
    recommendations.fruits = ['Apples', 'Berries', 'Bananas', 'Oranges'];

    // Adjust based on BMI
    if (bmiStatus === 'Underweight') {
      recommendations.proteins.push('Red meat', 'Full-fat dairy');
      recommendations.carbs.push('White rice', 'Potatoes');
      recommendations.fats.push('Peanut butter', 'Cheese');
    } else if (bmiStatus === 'Overweight' || bmiStatus === 'Obese') {
      recommendations.proteins = recommendations.proteins.filter(item => !['Red meat'].includes(item));
      recommendations.carbs = recommendations.carbs.filter(item => !['White rice', 'Potatoes'].includes(item));
      recommendations.fats = recommendations.fats.filter(item => !['Cheese'].includes(item));
      recommendations.vegetables.push('Leafy greens', 'Zucchini');
    }

    // Adjust based on health conditions
    if (formData.healthConditions.includes('diabetes')) {
      recommendations.fruits = recommendations.fruits.filter(fruit => !['Bananas'].includes(fruit));
      recommendations.carbs = recommendations.carbs.filter(carb => !['White rice', 'Potatoes'].includes(carb));
    }

    if (formData.healthConditions.includes('hypertension')) {
      recommendations.vegetables.push('Beets', 'Garlic');
      recommendations.fruits.push('Watermelon', 'Kiwi');
    }

    return recommendations;
  };

  const getHealthTips = (bmiStatus) => {
    const tips = [];

    if (bmiStatus === 'Underweight') {
      tips.push(
        "Eat more frequent, nutrient-dense meals",
        "Include healthy fats like nuts and avocados",
        "Consider strength training to build muscle mass"
      );
    } else if (bmiStatus === 'Normal weight') {
      tips.push(
        "Maintain your current healthy habits",
        "Focus on balanced nutrition",
        "Stay consistent with physical activity"
      );
    } else {
      tips.push(
        "Increase physical activity gradually",
        "Focus on portion control",
        "Reduce intake of processed foods and sugars"
      );
    }

    if (formData.healthConditions.includes('diabetes')) {
      tips.push(
        "Monitor carbohydrate intake",
        "Choose low glycemic index foods",
        "Check blood sugar levels regularly"
      );
    }

    if (formData.healthConditions.includes('hypertension')) {
      tips.push(
        "Reduce sodium intake",
        "Increase potassium-rich foods",
        "Monitor blood pressure regularly"
      );
    }

    return tips;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const bmi = calculateBMI();
    const bmiStatus = getBMIStatus(bmi);
    const calories = getCalorieNeeds();
    const foodRecommendations = getFoodRecommendations(bmiStatus);
    const healthTips = getHealthTips(bmiStatus);

    setReport({
      ...formData,
      bmi,
      bmiStatus,
      calories,
      foodRecommendations,
      healthTips,
      generatedAt: new Date().toLocaleString()
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center" color="primary">
          <FitnessCenter sx={{ verticalAlign: 'middle', mr: 1 }} />
          Health Report Generator
        </Typography>

        {!report ? (
          <StyledPaper>
            <Typography variant="h5" gutterBottom>
              Enter Your Health Details
            </Typography>
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={!!errors.name}
                    helperText={errors.name}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Age (years)"
                    name="age"
                    type="number"
                    value={formData.age}
                    onChange={handleChange}
                    error={!!errors.age}
                    helperText={errors.age}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Height (cm)"
                    name="height"
                    type="number"
                    value={formData.height}
                    onChange={handleChange}
                    error={!!errors.height}
                    helperText={errors.height}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Weight (kg)"
                    name="weight"
                    type="number"
                    value={formData.weight}
                    onChange={handleChange}
                    error={!!errors.weight}
                    helperText={errors.weight}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Gender"
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    SelectProps={{
                      native: true,
                    }}
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </TextField>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    select
                    label="Activity Level"
                    name="activityLevel"
                    value={formData.activityLevel}
                    onChange={handleChange}
                    SelectProps={{
                      native: true,
                    }}
                  >
                    <option value="sedentary">Sedentary (little or no exercise)</option>
                    <option value="light">Lightly active (light exercise 1-3 days/week)</option>
                    <option value="moderate">Moderately active (moderate exercise 3-5 days/week)</option>
                    <option value="active">Active (hard exercise 6-7 days/week)</option>
                    <option value="veryActive">Very active (very hard exercise & physical job)</option>
                  </TextField>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Any known allergies (comma separated)"
                    name="allergies"
                    value={formData.allergies}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body1" gutterBottom>
                    Select any health conditions you have:
                  </Typography>
                  <Grid container spacing={1}>
                    {['diabetes', 'hypertension', 'heart disease', 'thyroid', 'asthma'].map((condition) => (
                      <Grid item key={condition}>
                        <Button
                          variant={formData.healthConditions.includes(condition) ? 'contained' : 'outlined'}
                          onClick={() => {
                            setFormData(prev => ({
                              ...prev,
                              healthConditions: prev.healthConditions.includes(condition)
                                ? prev.healthConditions.filter(c => c !== condition)
                                : [...prev.healthConditions, condition]
                            }));
                          }}
                        >
                          {condition}
                        </Button>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    size="large"
                    fullWidth
                    startIcon={<Calculate />}
                  >
                    Generate Health Report
                  </Button>
                </Grid>
              </Grid>
            </form>
          </StyledPaper>
        ) : (
          <StyledPaper id="report-to-print">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h4" component="h2">
                Health Report for {report.name}
              </Typography>
              <Button
                variant="outlined"
                startIcon={<Print />}
                onClick={handlePrint}
              >
                Print Report
              </Button>
            </Box>
            
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Paper elevation={2} sx={{ p: 2, borderRadius: '10px' }}>
                  <Typography variant="h6" gutterBottom>
                    <LocalHospital color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                    Basic Information
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography><strong>Age:</strong> {report.age} years</Typography>
                  <Typography><strong>Gender:</strong> {report.gender}</Typography>
                  <Typography><strong>Height:</strong> {report.height} cm</Typography>
                  <Typography><strong>Weight:</strong> {report.weight} kg</Typography>
                  <Typography><strong>Activity Level:</strong> {report.activityLevel}</Typography>
                  {report.allergies && (
                    <Typography><strong>Allergies:</strong> {report.allergies}</Typography>
                  )}
                  {report.healthConditions.length > 0 && (
                    <Typography><strong>Health Conditions:</strong> {report.healthConditions.join(', ')}</Typography>
                  )}
                </Paper>

                <Paper elevation={2} sx={{ p: 2, borderRadius: '10px', mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    <LocalHospital color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                    Health Metrics
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography><strong>BMI:</strong> {report.bmi} ({report.bmiStatus})</Typography>
                  <Typography><strong>Daily Calorie Needs:</strong> ~{report.calories} kcal</Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} md={6}>
                <Paper elevation={2} sx={{ p: 2, borderRadius: '10px' }}>
                  <Typography variant="h6" gutterBottom>
                    <Restaurant color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                    Food Recommendations
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography><strong>Proteins:</strong> {report.foodRecommendations.proteins.join(', ')}</Typography>
                  <Typography><strong>Carbohydrates:</strong> {report.foodRecommendations.carbs.join(', ')}</Typography>
                  <Typography><strong>Healthy Fats:</strong> {report.foodRecommendations.fats.join(', ')}</Typography>
                  <Typography><strong>Vegetables:</strong> {report.foodRecommendations.vegetables.join(', ')}</Typography>
                  <Typography><strong>Fruits:</strong> {report.foodRecommendations.fruits.join(', ')}</Typography>
                </Paper>

                <Paper elevation={2} sx={{ p: 2, borderRadius: '10px', mt: 2 }}>
                  <Typography variant="h6" gutterBottom>
                    <LocalHospital color="primary" sx={{ verticalAlign: 'middle', mr: 1 }} />
                    Health Tips
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <ul>
                    {report.healthTips.map((tip, index) => (
                      <li key={index}><Typography>{tip}</Typography></li>
                    ))}
                  </ul>
                </Paper>
              </Grid>
            </Grid>

            <Box sx={{ mt: 3, textAlign: 'right' }}>
              <Typography variant="caption">
                Report generated on: {report.generatedAt}
              </Typography>
            </Box>

            {report && (

        <Button
  variant="outlined"
  startIcon={<Restaurant />}
  onClick={() => setChartOpen(true)}
  sx={{ ml: 2 }}
>
  View Nutrition Chart
</Button>
)}


{report && (
  <FoodNutritionChart
    open={chartOpen}
    onClose={() => setChartOpen(false)}
    foodRecommendations={report.foodRecommendations}
  />
)}

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Button
                variant="contained"
                color="secondary"
                onClick={() => setReport(null)}
              >
                Create New Report
              </Button>
            </Box>
          </StyledPaper>
        )}

      </Box>
    </Container>
  );
};

export default App;