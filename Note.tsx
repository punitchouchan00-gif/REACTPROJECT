import { View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import React, { useState } from 'react';
import { UseAppDispatch, UseAppSelector } from './Hooks';


const Note = () => {
  const [note, setNote] = useState<string>('');
  const [description, setDescription] = useState<string>('');

  const dispatch = UseAppDispatch();
  const Selecter = UseAppSelector(state => state.notes);

  return (
    <View style={{ flex: 1, backgroundColor: 'white', paddingTop: 50 }}>
      <TextInput
        placeholder="Enter your note here"
        style={{
          height: 70,
          borderColor: 'gray',
          borderWidth: 1,
          margin: 20,
          padding: 10,
          width: 360,
        }}
        value={note}
        onChangeText={setNote}
      />

      <TextInput
        placeholder="Enter your description here"
        style={{
          height: 70,
          borderColor: 'gray',
          borderWidth: 1,
          margin: 20,
          padding: 10,
          width: 360,
        }}
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        onPress={() => {null}}
        style={{
          backgroundColor: 'blue',
          padding: 10,
          margin: 20,
          alignSelf: 'center',
          width: 360,
          height: 50,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        onPressIn={() => dispatch({ type: 'notes/addNote', payload: { title: note, description: description } })}
      >
        <Text style={{ color: 'white' }}>Save Note</Text>
      </TouchableOpacity>
      <FlatList
        data={Selecter}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: 'gray' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.title}</Text>
            <Text style={{ fontSize: 16 }}>{item.description}</Text>
          </View>
        )}
      />  


    </View>
  );
};

export default Note;