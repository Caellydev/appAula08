import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import estilo from './components/estiloApp'; // Corrigido caminho

const request = async (callback) => {
  try {
    const response = await fetch('https://potterapi-fedeperin.vercel.app/'); // Corrigido "people"
    const parsed = await response.json();
    callback(parsed.results);
  } catch (error) {
    console.error('Erro na requisição:', error);
  }
};

export default function App() {
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    request(setRegistros);
  }, []);

  return (
    <View style={estilo.container}>
      <View>
        <Text style={estilo.superior}>StarWars</Text> {/* Corrigido Text */}
      </View>

      <FlatList
        data={registros}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Text style={estilo.item}>
            Nome: {item.name}{'\n'}
            Peso: {item.mass}
          </Text>
        )}
      />
    </View>
  );
}
