import React, { useState } from 'react';
import { Alert, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Bai4() {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (task.length > 0) {
      setTodos([...todos, { id: Date.now().toString(), text: task }]);
      setTask('');
    }
  };

  // Hàm hiển thị hộp thoại xác nhận
  const confirmDelete = (id) => {
    Alert.alert(
      "Xác nhận xóa",
      "Bạn có chắc muốn xóa công việc này?",
      [
        { text: "Hủy", style: "cancel" },
        { text: "Xóa", style: "destructive", onPress: () => handleDelete(id) }
      ]
    );
  };

  // Hàm xóa thực sự
  const handleDelete = (id) => setTodos(todos.filter(t => t.id !== id));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      <View style={styles.inputRow}>
        <TextInput 
            style={styles.input} 
            placeholder="Thêm việc mới..." 
            value={task} 
            onChangeText={setTask} 
        />
        <Button title="Thêm" onPress={handleAdd} />
      </View>

    <FlatList
      data={todos}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={styles.item}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onLongPress={() => confirmDelete(item.id)} 
            delayLongPress={500}
          >
            <Text style={styles.itemText}>{item.text}</Text>
          </TouchableOpacity>
          <TouchableOpacity 
              style={styles.deleteBtn}
              onPress={() => confirmDelete(item.id)}
          >
            <Text style={{color:'white', fontWeight:'bold'}}>X</Text>
          </TouchableOpacity>
        </View>
      )}
    />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  inputRow: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 5, padding: 10, marginRight: 10 },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, backgroundColor: '#f9f9f9', marginBottom: 10, borderRadius: 5, alignItems: 'center' },
  itemText: { fontSize: 16, flex: 1 }, 
  deleteBtn: { backgroundColor: 'red', width: 30, height: 30, borderRadius: 15, justifyContent: 'center', alignItems: 'center' }
});