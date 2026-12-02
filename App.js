import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [inputText, setinputText] = useState('');
  const [savedText, setSavedText] = useState('Chưa lưu nội dung');

  const Luu = () => {
    if (inputText.trim() !== '') {
      setSavedText('Nội dung đã lưu: ' + inputText.trim());
    }
  };

  const Xoa = () => {
    setinputText('');
    setSavedText('Chưa lưu nội dung');
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 30, fontWeight: 'bold' }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        placeholder="Nhập nội dung..."
        value={inputText}
        onChangeText={setinputText}
        style={{ borderWidth: 1, padding: 10, marginVertical: 20 }}
      />

      <Button title="Lưu" onPress={Luu} />

      <Button title="Xóa" onPress={Xoa} color="red" />

      <Text style={{ marginTop: 15, fontSize: 15 }}>
        {savedText}
      </Text>
    </View>
  );
}
