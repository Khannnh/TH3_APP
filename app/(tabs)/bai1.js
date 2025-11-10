import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function Bai1() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i0.wp.com/blog.youthall.com/wp-content/uploads/2025/05/blog-gorseli.jpg?fit=1200%2C684&quality=89&ssl=1' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Nguyễn Văn A</Text>
        <Text style={styles.job}>Lập trình viên React Native</Text>
        <Text style={styles.contact}>email@example.com</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffffff', alignItems: 'center', justifyContent: 'center' },
  card: {
    backgroundColor: '#d9f8fcff', padding: 20, borderRadius: 15, alignItems: 'center', width: '80%',
    shadowColor: '#000', shadowOpacity: 0.25, shadowRadius: 3.84, elevation: 5
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 15 },
  name: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  job: { fontSize: 18, color: 'gray', marginBottom: 10 },
  contact: { fontSize: 14, color: '#333' },
});