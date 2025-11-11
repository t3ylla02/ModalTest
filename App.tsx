import React, { useState } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      {}
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Main Screen</Text>
      
      {}
      <Pressable onPress={() => setModalVisible(true)}>
        <Text style={{ color: 'blue', fontSize: 18 }}>Show modal message</Text>
      </Pressable>

      {}
      <Modal
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 20, marginBottom: 20 }}>Modal Screen</Text>
          <Text style={{ marginBottom: 20 }}>This is modal screen!</Text>
          
          {}
          <Pressable onPress={() => setModalVisible(false)}>
            <Text style={{ color: 'red', fontSize: 18 }}>Close</Text>
          </Pressable>
        </View>
      </Modal>

    </View>
  );
}