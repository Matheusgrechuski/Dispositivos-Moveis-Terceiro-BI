
import React, { Component } from 'react';
import { Text, View, StyleSheet } from 'react-native';

interface GreetingProps {
  name: string;
  size: number;
}

class Greeting extends Component<GreetingProps> {
  render() {
    const { name, size } = this.props;

    return (
      <View style={styles.container}>
        <Text style={[styles.text, { fontSize: size }]}>
          Olá, {name}!
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    marginVertical: 5,
  },
  text: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Greeting;

