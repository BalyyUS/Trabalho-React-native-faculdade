import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function LevantamentoTerra() {
  return (
    <View style={styles.container}>
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Image
        source={require('../assets/barbell-deadlift.gif')}
        style={styles.image}
      />

      <Text style={styles.title}>Levantamento Terra</Text>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0e0e0ff', alignItems: 'center' },

  topBorder: { height: 50, width: '100%', backgroundColor: 'red' },
  topBorder2: { height: 50, width: '100%', backgroundColor: 'blue' },

  bottomBorder: { height: 50, width: '100%', backgroundColor: 'red', marginTop: 'auto' },
  bottomBorder2: { height: 50, width: '100%', backgroundColor: 'blue' },

  image: {
    width: 260,
    height: 260,
    marginTop: 30,
    borderRadius: 12,
  },

  title: {
    color: 'black',
    fontSize: 22,
    marginTop: 20,
  },
});
