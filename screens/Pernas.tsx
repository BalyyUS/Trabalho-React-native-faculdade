import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export default function Pernas() {
  return (
    <View style={styles.container}>
      
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.content}>
        <TouchableOpacity>
          
        </TouchableOpacity>
        <Text style={styles.title}>Exercício de Pernas</Text>
      </View>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },

  topBorder: { height: 50, backgroundColor: 'red' },
  topBorder2: { height: 50, backgroundColor: 'blue' },

  bottomBorder: { height: 50, backgroundColor: 'red' },
  bottomBorder2: { height: 50, backgroundColor: 'blue' },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    marginBottom: 10,
  },

  title: {
    color: 'white',
    fontSize: 18,
    marginTop: 10,
  },
});
