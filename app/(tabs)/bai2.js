import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';

export default function Bai2() {
  const [toan, setToan] = useState('');
  const [ly, setLy] = useState('');
  const [hoa, setHoa] = useState('');
  const [diemTB, setDiemTB] = useState(null);

  const tinhDiemTB = () => {
    const t = parseFloat(toan); const l = parseFloat(ly); const h = parseFloat(hoa);
    if (isNaN(t) || isNaN(l) || isNaN(h)) { Alert.alert("Lỗi", "Nhập đúng số đi bạn ơi!"); return; }
    setDiemTB(((t*2 + l + h) / 4).toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tính Điểm Trung Bình</Text>
      <TextInput style={styles.input} placeholder="Điểm Toán" keyboardType="numeric" onChangeText={setToan} />
      <TextInput style={styles.input} placeholder="Điểm Lý" keyboardType="numeric" onChangeText={setLy} />
      <TextInput style={styles.input} placeholder="Điểm Hóa" keyboardType="numeric" onChangeText={setHoa} />
      <Button title="Tính ngay" onPress={tinhDiemTB} />
      {diemTB && <Text style={styles.result}>Điểm TB: {diemTB}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5, fontSize: 18 },
  result: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginTop: 30, color: 'blue' },
});