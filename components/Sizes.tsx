import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const imageRatio = 16 / 9;
const responsiveImageHeight = width / imageRatio;

const Sizes = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Seção A: Tamanhos Fixos (Ícones/Botões)</Text>
      <View style={styles.fixedContainer}>
        <View style={styles.fixedBox} />
        <View style={styles.fixedBox} />
        <View style={styles.fixedBox} />
      </View>
      
      <Text style={styles.sectionTitle}>Seção B: Tamanho Dinâmico (Imagem Responsiva)</Text>
      <Image
        source={{ uri: 'https://via.placeholder.com/600x400' }}
        style={{ width: width - 40, height: responsiveImageHeight, alignSelf: 'center' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  fixedContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  fixedBox: {
    width: 50,
    height: 50,
    backgroundColor: '#50e3c2',
  },
});

export default Sizes;