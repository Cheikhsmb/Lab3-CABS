import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 16,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 16,
    justifyContent: 'center',
    borderRadius: 4,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  counter: {
    fontSize: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  list: {
    flex: 1,
  },
  todoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  todoText: {
    flex: 1,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  todoTextContent: {
    fontSize: 18,
  },
  completedTodo: {
    backgroundColor: '#e0e0e0',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  deleteButton: {
    backgroundColor: '#ff5252',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    marginLeft: 8,
  },
  deleteText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState('');

  const addTodo = () => {
    if (inputText.trim()) {
      // TODO: Add new todo to the list
      // Each todo should have: id, text, completed
      const newTodo = {
        id:Date.now(),
        text:inputText,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setInputText('');
      
      // TODO: Clear input
    };
  };


  const toggleTodo = (id: number) => {
    // TODO: Toggle the completed status of a todo
    setTodos(
    todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  );
  };

  const deleteTodo = (id: number) => {
    // TODO: Remove todo from list
    setTodos(todos.filter(todo => todo.id !== id));
  };

const renderTodo = ({ item }: { item: Todo }) => (
  <View style={styles.todoItem}>
    <TouchableOpacity 
      style={[styles.todoText, item.completed && styles.completedTodo]}
      onPress={() => toggleTodo(item.id)}
    >
      <Text style={[styles.todoTextContent, item.completed && styles.completedText]}>
        {item.text}
      </Text>
    </TouchableOpacity>
    <TouchableOpacity 
      style={styles.deleteButton}
      onPress={() => deleteTodo(item.id)}
    >
      <Text style={styles.deleteText}>Delete</Text>
    </TouchableOpacity>
  </View>
);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Todo List</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Enter a new todo"
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.counter}>
        Total: {todos.length} | Completed: {todos.filter(t => t.completed).length}
      </Text>

      <FlatList
        data={todos}
        renderItem={renderTodo}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
      />
    </View>
  );
};
export default TodoList;