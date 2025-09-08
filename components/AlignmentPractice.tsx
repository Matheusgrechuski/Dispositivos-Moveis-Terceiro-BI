import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const AlignmentPractice = () => {
  const [justify, setJustify] = useState<
    'flex-start' | 'center' | 'flex-end'
  >('center');
  const [align, setAlign] = useState<
    'flex-start' | 'center' | 'flex-end'
  >('center');

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.title}>justifyContent: {justify}</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => setJustify('flex-start')}>
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setJustify('center')}>
          <Text style={styles.buttonText}>Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setJustify('flex-end')}>
          <Text style={styles.buttonText}>End</Text>
        </TouchableOpacity>
      </View>
      
      <Text style={styles.title}>alignItems: {align}</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => setAlign('flex-start')}>
          <Text style={styles.buttonText}>Start</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setAlign('center')}>
          <Text style={styles.buttonText}>Center</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setAlign('flex-end')}>
          <Text style={styles.buttonText}>End</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.boxContainer, { justifyContent: justify, alignItems: align }]}>
        <View style={styles.box} />
        <View style={styles.box} />
        <View style={styles.box} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    padding: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    padding: 8,
    backgroundColor: '#4a90e2',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
  },
  boxContainer: {
    height: 200,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ccc',
    marginTop: 10,
    flexDirection: 'row',
  },
  box: {
    width: 50,
    height: 50,
    backgroundColor: '#d0021b',
    margin: 5,
  },
});

export default AlignmentPractice;