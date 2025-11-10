import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Image, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';

export default function Bai5() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  // Thay API KEY của bạn vào đây
  const API_KEY = '144fd485cfd342f1282c4b1e82446243'; 

  const getWeather = async () => {
    if (!city.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên thành phố');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=vi`
      );
      setWeather(response.data);
    } catch (error) {
      Alert.alert('Lỗi', 'Không tìm thấy thành phố hoặc lỗi mạng');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dự báo thời tiết 🌤️</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên thành phố (VD: Hanoi)"
          value={city}
          onChangeText={setCity}
        />
        <Button title="Xem" onPress={getWeather} />
      </View>

      {loading && <ActivityIndicator size="large" color="#4d4de6ff" />}

      {weather && (
        <View style={styles.weatherInfo}>
          <Text style={styles.cityName}>{weather.name}, {weather.sys.country}</Text>
          <Image
            style={styles.icon}
            source={{ uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png` }}
          />
          <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
          <Text style={styles.desc}>{weather.weather[0].description}</Text>
          <View style={styles.details}>
            <Text>Độ ẩm: {weather.main.humidity}%</Text>
            <Text>Gió: {weather.wind.speed} m/s</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: '#E0F7FA', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', marginBottom: 20, width: '100%' },
  input: { flex: 1, backgroundColor: 'white', borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 10, marginRight: 10, fontSize: 16 },
  weatherInfo: { alignItems: 'center', backgroundColor: 'white', padding: 20, borderRadius: 15, width: '90%', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, elevation: 5 },
  cityName: { fontSize: 28, fontWeight: 'bold' },
  icon: { width: 150, height: 150 },
  temp: { fontSize: 50, fontWeight: 'bold', color: '#FF5722' },
  desc: { fontSize: 20, textTransform: 'capitalize', marginBottom: 10, color: 'gray' },
  details: { flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginTop: 10 },
});