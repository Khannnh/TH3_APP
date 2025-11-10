import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>BÀI THỰC HÀNH BUỔI 3</Text>
      
      {/* Các nút bấm chuyển trang */}
      <Link href="../bai1" style={styles.link}>
        <Text style={styles.linkText}>Bài 1: Danh thiếp</Text>
      </Link>
      
      <Link href="../bai2" style={styles.link}>
        <Text style={styles.linkText}>Bài 2: Điểm Trung Bình</Text>
      </Link>
      
      <Link href="../bai3" style={styles.link}>
        <Text style={styles.linkText}>Bài 3: Đổi Màu Nền</Text>
      </Link>
      
      <Link href="../bai4" style={styles.link}>
        <Text style={styles.linkText}>Bài 4: Todo List</Text>
      </Link>
      <Link href = "../bai5" style={styles.link}>
        <Text style={styles.linkText}>Bài 5:Dự báo thời Tiết</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  link: {
    width: '100%',
    backgroundColor: '#a7b621ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    textAlign: 'center', 
  },
  linkText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});