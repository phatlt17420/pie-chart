import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import PieChart from 'react-native-pie-chart'; // Giả định là phiên bản 4.x.x

// Định nghĩa dữ liệu để truyển vào; // yêu cầu dữ liệu đầu vào là mảng obj gồm value và color
const dataValues = [20, 30, 50];
const dataColors = ['#F44336', '#2196F3', '#FFEB3B'];
const labels = ['Ăn uống', 'Thuê nhà', 'Tiết kiệm'];

// yêu cầu dữ liệu đầu vào là mảng obj gồm value và color
const SERIES_API = dataValues.map((value, index) => ({
  value: value,
  color: dataColors[index],
}));


const MyNewPieChart = () => {
  const chartWidthAndHeight = 300;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Biểu đồ Pie</Text>
      <PieChart
        widthAndHeight={chartWidthAndHeight} //BẮT BUỘC. Kích thước (pixel) của biểu đồ.
        series={SERIES_API} //thuộc tính bắt buộc: [{ value: number, color: string }, ...]
      />



      <View style={styles.legendContainer}>
        {dataValues.map((value, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.colorBox, { backgroundColor: dataColors[index] }]} />
            <Text>
              {value}% ({labels[index]})
            </Text>
          </View>
        ))}
      </View>


    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  legendContainer: {
    marginTop: 30,
    width: '80%',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  colorBox: {
    width: 15,
    height: 15,
    marginRight: 10,
    borderRadius: 3,
  },
});
export default MyNewPieChart;