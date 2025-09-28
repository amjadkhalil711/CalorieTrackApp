import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Modal,
  FlatList,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

// قائمة الأطعمة المقترحة
const suggestedFoods = [
  // الفواكه
  { name: 'تفاحة', calories: 95, category: 'فاكهة' },
  { name: 'موزة', calories: 105, category: 'فاكهة' },
  { name: 'برتقالة', calories: 62, category: 'فاكهة' },
  { name: 'عنب (كوب)', calories: 104, category: 'فاكهة' },
  { name: 'فراولة (كوب)', calories: 53, category: 'فاكهة' },
  { name: 'مانجو (نصف كوب)', calories: 50, category: 'فاكهة' },
  { name: 'كيوي', calories: 42, category: 'فاكهة' },
  { name: 'بطيخ (شريحة)', calories: 30, category: 'فاكهة' },
  { name: 'كمثرى', calories: 101, category: 'فاكهة' },
  { name: 'خوخ', calories: 68, category: 'فاكهة' },

  // الخضروات
  { name: 'خيار', calories: 15, category: 'خضار' },
  { name: 'جزر (حبة متوسطة)', calories: 25, category: 'خضار' },
  { name: 'طماطم', calories: 22, category: 'خضار' },
  { name: 'خس (ورقة)', calories: 5, category: 'خضار' },
  { name: 'بروكلي (كوب)', calories: 31, category: 'خضار' },
  { name: 'سبانخ (كوب)', calories: 7, category: 'خضار' },

  // الأطعمة العربية الشائعة
  { name: 'خبز عربي (رغيف صغير)', calories: 160, category: 'أساسي' },
  { name: 'أرز أبيض (كوب مطبوخ)', calories: 205, category: 'أساسي' },
  { name: 'دجاج مشوي (صدر)', calories: 165, category: 'بروتين' },
  { name: 'لحم بقري مشوي (100 جرام)', calories: 250, category: 'بروتين' },
  { name: 'سمك مشوي (100 جرام)', calories: 150, category: 'بروتين' },
  { name: 'حمص (نصف كوب)', calories: 130, category: 'بقوليات' },
  { name: 'عدس مطبوخ (كوب)', calories: 230, category: 'بقوليات' },
  { name: 'فول مدمس (نصف كوب)', calories: 180, category: 'بقوليات' },
  { name: 'زبادي (كوب)', calories: 149, category: 'ألبان' },
  { name: 'جبن قريش (100 جرام)', calories: 100, category: 'ألبان' },
  { name: 'زيت زيتون (ملعقة كبيرة)', calories: 120, category: 'دهون' },
  { name: 'تمر (حبة)', calories: 23, category: 'سكريات' },
  { name: 'عسل (ملعقة كبيرة)', calories: 64, category: 'سكريات' },
  { name: 'تبولة (صحن)', calories: 150, category: 'مقبلات' },
  { name: 'فتوش (صحن)', calories: 200, category: 'مقبلات' },
  { name: 'مقلوبة (صحن متوسط)', calories: 450, category: 'طبق رئيسي' },
  { name: 'ملوخية (صحن)', calories: 120, category: 'طبق رئيسي' },
  { name: 'كبة مقلية (قطعة)', calories: 200, category: 'مقليات' },
  { name: 'سمبوسة (قطعة)', calories: 150, category: 'مقليات' },
  { name: 'بقلاوة (قطعة)', calories: 200, category: 'حلويات' },
  { name: 'كنافة (قطعة)', calories: 300, category: 'حلويات' },
];

export default function App() {
  const [dailyGoal, setDailyGoal] = useState(0);
  const [dailyGoalInput, setDailyGoalInput] = useState('');
  const [foods, setFoods] = useState([]);
  const [foodNameInput, setFoodNameInput] = useState('');
  const [totalCalories, setTotalCalories] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [infoMessage, setInfoMessage] = useState('');

  // تحميل البيانات عند بدء التطبيق
  useEffect(() => {
    loadData();
  }, []);

  // حساب إجمالي السعرات عند تغيير قائمة الأطعمة
  useEffect(() => {
    const total = foods.reduce((sum, food) => sum + food.calories, 0);
    setTotalCalories(total);
  }, [foods]);

  // تحميل البيانات من التخزين المحلي
  const loadData = async () => {
    try {
      const savedData = await AsyncStorage.getItem('calorieTrackData');
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        setFoods(parsedData.foods || []);
        setDailyGoal(parsedData.dailyGoal || 0);
        setDailyGoalInput(parsedData.dailyGoal ? parsedData.dailyGoal.toString() : '');
      }
    } catch (error) {
      console.error('خطأ في تحميل البيانات:', error);
    }
  };

  // حفظ البيانات في التخزين المحلي
  const saveData = async (newFoods = foods, newDailyGoal = dailyGoal) => {
    try {
      const dataToSave = {
        foods: newFoods,
        dailyGoal: newDailyGoal
      };
      await AsyncStorage.setItem('calorieTrackData', JSON.stringify(dataToSave));
    } catch (error) {
      console.error('خطأ في حفظ البيانات:', error);
    }
  };

  // تحديد الهدف اليومي
  const setGoal = () => {
    const goalValue = parseInt(dailyGoalInput, 10);
    if (isNaN(goalValue) || goalValue <= 0) {
      Alert.alert('خطأ', 'يرجى إدخال قيمة صحيحة وهدف أكبر من صفر للسعرات الحرارية.');
      return;
    }
    setDailyGoal(goalValue);
    saveData(foods, goalValue);
  };

  // إضافة طعام
  const addFood = () => {
    const name = foodNameInput.trim();
    if (name === '') {
      Alert.alert('خطأ', 'يرجى إدخال اسم طعام أو اختياره من القائمة.');
      return;
    }

    const foundFood = suggestedFoods.find(item => 
      item.name.toLowerCase() === name.toLowerCase()
    );

    if (foundFood) {
      const newFoods = [...foods, { name: foundFood.name, calories: foundFood.calories }];
      setFoods(newFoods);
      setFoodNameInput('');
      setInfoMessage(`تم إضافة "${foundFood.name}" بـ ${foundFood.calories} سعرة حرارية`);
      saveData(newFoods, dailyGoal);
      
      // إخفاء الرسالة بعد 3 ثواني
      setTimeout(() => setInfoMessage(''), 3000);
    } else {
      Alert.prompt(
        'إدخال السعرات',
        `لم يتم العثور على "${name}" في القائمة. يرجى إدخال عدد السعرات الحرارية:`,
        [
          { text: 'إلغاء', style: 'cancel' },
          {
            text: 'إضافة',
            onPress: (calories) => {
              const caloriesValue = parseInt(calories, 10);
              if (isNaN(caloriesValue) || caloriesValue <= 0) {
                Alert.alert('خطأ', 'يرجى إدخال عدد سعرات حرارية موجب وصحيح.');
                return;
              }
              const newFoods = [...foods, { name, calories: caloriesValue }];
              setFoods(newFoods);
              setFoodNameInput('');
              setInfoMessage(`تم إضافة "${name}" بـ ${caloriesValue} سعرة حرارية`);
              saveData(newFoods, dailyGoal);
              
              // إخفاء الرسالة بعد 3 ثواني
              setTimeout(() => setInfoMessage(''), 3000);
            }
          }
        ],
        'plain-text'
      );
    }
  };

  // حذف طعام
  const deleteFood = (index) => {
    Alert.alert(
      'تأكيد الحذف',
      'هل تريد حذف هذا الطعام؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: () => {
            const newFoods = foods.filter((_, i) => i !== index);
            setFoods(newFoods);
            saveData(newFoods, dailyGoal);
          }
        }
      ]
    );
  };

  // اختيار طعام من القائمة المقترحة
  const selectSuggestedFood = (food) => {
    setFoodNameInput(food.name);
    setInfoMessage(`تم اختيار "${food.name}". سيتم إضافة ${food.calories} سعرة حرارية عند الضغط على "إضافة".`);
    setShowSuggestions(false);
  };

  // حساب نسبة التقدم
  const getProgressPercentage = () => {
    if (dailyGoal === 0) return 0;
    return Math.min((totalCalories / dailyGoal) * 100, 100);
  };

  // تحديد لون شريط التقدم
  const getProgressColor = () => {
    const percentage = getProgressPercentage();
    if (percentage >= 100) return '#F44336'; // أحمر
    if (percentage > 75) return '#FFC107'; // أصفر
    return '#4CAF50'; // أخضر
  };

  return (
    <ImageBackground 
      source={require('./assets/background.jpg')} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.3)" />
        
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* العنوان الرئيسي */}
          <View style={styles.header}>
            <Text style={styles.title}>CalorieTrack</Text>
            <Text style={styles.subtitle}>عدّاد السعرات الذكي الخاص بك</Text>
          </View>

          {/* قسم الهدف اليومي */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>هدفك اليومي للسعرات الحرارية</Text>
            <View style={styles.goalInput}>
              <TextInput
                style={styles.input}
                placeholder="أدخل هدف السعرات (مثال: 2000)"
                placeholderTextColor="#999"
                value={dailyGoalInput}
                onChangeText={setDailyGoalInput}
                keyboardType="numeric"
              />
              <TouchableOpacity style={styles.button} onPress={setGoal}>
                <Text style={styles.buttonText}>تحديد الهدف</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.currentGoal}>
              هدف اليوم: {dailyGoal === 0 ? 'لم يتم تحديد الهدف' : `${dailyGoal} سعرة حرارية`}
            </Text>
          </View>

          {/* قسم إضافة الطعام */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>أضف وجبة لتتبعها</Text>
            <View style={styles.addFoodContainer}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                placeholder="اسم الطعام (اختر من القائمة أو اكتب)"
                placeholderTextColor="#999"
                value={foodNameInput}
                onChangeText={setFoodNameInput}
              />
              <TouchableOpacity style={styles.button} onPress={addFood}>
                <Text style={styles.buttonText}>إضافة</Text>
              </TouchableOpacity>
            </View>
            {infoMessage ? (
              <Text style={styles.infoMessage}>{infoMessage}</Text>
            ) : null}
          </View>

          {/* زر إظهار القائمة المقترحة */}
          <View style={styles.section}>
            <TouchableOpacity 
              style={styles.suggestionsButton} 
              onPress={() => setShowSuggestions(true)}
            >
              <Text style={styles.buttonText}>إظهار قائمة الأطعمة المقترحة</Text>
            </TouchableOpacity>
          </View>

          {/* قائمة الأطعمة المضافة */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>وجبات اليوم</Text>
            {foods.length === 0 ? (
              <Text style={styles.emptyMessage}>لم تتم إضافة أي وجبات بعد</Text>
            ) : (
              foods.map((food, index) => (
                <View key={index} style={styles.foodItem}>
                  <View style={styles.foodInfo}>
                    <Text style={styles.foodName}>{food.name}</Text>
                    <Text style={styles.foodCalories}>({food.calories} سعرة)</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.deleteButton} 
                    onPress={() => deleteFood(index)}
                  >
                    <Text style={styles.deleteButtonText}>حذف</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
            <Text style={styles.totalCalories}>
              إجمالي السعرات: {totalCalories}
            </Text>
          </View>

          {/* قسم التقدم */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>التقدم</Text>
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View 
                  style={[
                    styles.progressFill, 
                    { 
                      width: `${getProgressPercentage()}%`,
                      backgroundColor: getProgressColor()
                    }
                  ]} 
                />
              </View>
              <Text style={[styles.progressText, { color: getProgressColor() }]}>
                {getProgressPercentage().toFixed(0)}%
              </Text>
            </View>
          </View>

          {/* إعلان بنري */}
          <View style={styles.adBanner}>
            <Text style={styles.adText}>هنا قد يعرض إعلان بنري.</Text>
          </View>
        </ScrollView>

        {/* نافذة القائمة المقترحة */}
        <Modal
          visible={showSuggestions}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowSuggestions(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>قائمة الأطعمة المقترحة</Text>
                <TouchableOpacity 
                  style={styles.closeButton}
                  onPress={() => setShowSuggestions(false)}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={suggestedFoods}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity 
                    style={styles.suggestionItem}
                    onPress={() => selectSuggestedFood(item)}
                  >
                    <View style={styles.suggestionInfo}>
                      <Text style={styles.suggestionName}>{item.name}</Text>
                      <Text style={styles.suggestionCategory}>{item.category}</Text>
                    </View>
                    <Text style={styles.suggestionCalories}>{item.calories} سعرة</Text>
                  </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)', // طبقة شفافة فوق الخلفية
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    borderBottomWidth: 3,
    borderBottomColor: '#6A1B9A',
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6A1B9A',
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#78909C',
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'rgba(230, 239, 239, 0.95)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e8eaf6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A1B9A',
    marginBottom: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#00BCD4',
    paddingBottom: 8,
  },
  goalInput: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  addFoodContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#78909C',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  button: {
    backgroundColor: '#6A1B9A',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  suggestionsButton: {
    backgroundColor: '#00BCD4',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  currentGoal: {
    fontSize: 16,
    color: '#263238',
    textAlign: 'center',
  },
  infoMessage: {
    fontSize: 14,
    color: '#4CAF50',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 5,
  },
  emptyMessage: {
    fontSize: 16,
    color: '#78909C',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#00BCD4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
  },
  foodCalories: {
    fontSize: 14,
    color: '#6A1B9A',
    marginTop: 2,
  },
  deleteButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  totalCalories: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF5722',
    textAlign: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 2,
    borderTopColor: '#78909C',
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 30,
    backgroundColor: '#e0e0e0',
    borderRadius: 15,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#78909C',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    borderRadius: 15,
  },
  progressText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  adBanner: {
    backgroundColor: '#6A1B9A',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  adText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    width: width * 0.9,
    maxHeight: height * 0.8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#6A1B9A',
    paddingBottom: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6A1B9A',
  },
  closeButton: {
    backgroundColor: '#F44336',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  suggestionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  suggestionInfo: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
  },
  suggestionCategory: {
    fontSize: 14,
    color: '#78909C',
    marginTop: 2,
  },
  suggestionCalories: {
    fontSize: 14,
    color: '#6A1B9A',
    fontWeight: 'bold',
  },
});

