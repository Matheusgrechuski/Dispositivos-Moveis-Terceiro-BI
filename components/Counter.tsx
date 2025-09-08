import React, { Component } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';

interface CounterState {
  count: number;
}

class Counter extends Component<{}, CounterState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  decrement = () => {
    this.setState({ count: this.state.count - 1 });
  };

  render() {
    return (
      <View style={styles.container}>
        <Button title="-1" onPress={this.decrement} />
        <Text style={styles.countText}>{this.state.count}</Text>
        <Button title="+1" onPress={this.increment} />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '80%',
    marginVertical: 20,
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  countText: {
    fontSize: 36,
    fontWeight: 'bold',
  },
});

export default Counter;