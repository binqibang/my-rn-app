/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, useColorScheme, View, Text, TextInput } from 'react-native';
import React, { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';


  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <Text style={styles.title}>Hello, world!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#d4e2e9ff',
  },
  title: {
    fontSize: 40,
    textAlign: 'center',
    margin: 20,
  },
});

export default App;
