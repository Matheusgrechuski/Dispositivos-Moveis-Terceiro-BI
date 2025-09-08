import React from 'react';
import { View, StyleSheet, ScrollView, Text } from 'react-native';

import Greeting from './components/Greeting';
import Counter from './components/Counter';
import AlignmentPractice from './components/AlignmentPractice';
import Sizes from './components/Sizes';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Exercício 1: Saudação com Props</Text>
      <Greeting name="Matheus Grechuski" size={24} />

      <Text style={styles.heading}>Exercício 2: Contador (state)</Text>
      <Counter />

      <Text style={styles.heading}>Exercício 3: Alinhamentos na Prática</Text>
      <AlignmentPractice />
      
      <Text style={styles.heading}>Exercício 4: Tamanhos Fixos vs Dinâmicos</Text>
      <Sizes />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    paddingBottom: 5,
  },
});