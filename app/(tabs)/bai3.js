import React, { useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Bai3() {
  const [bgColor, setBgColor] = useState('rgb(255,255,255)');
  const doiMau = () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    setBgColor(`rgb(${r},${g},${b})`);
  };

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <Text style={styles.text}>Màu hiện tại: {bgColor}</Text>
      <Button title="Đổi màu ngẫu nhiên" onPress={doiMau} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 20, marginBottom: 20, padding: 10, backgroundColor: 'white' }
});