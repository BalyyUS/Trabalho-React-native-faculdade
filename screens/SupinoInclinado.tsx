import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function SupinoInclinado() {
  return (
    <View style={styles.container}>
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.content}>
        <Image
                    source={require('../assets/supino inclinado.gif')}
                    style={styles.image}
                  />
        <Text style={styles.title}>Supino Inclinado</Text>
      </View>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0e0e0ff' },

  topBorder: { height: 50, backgroundColor: 'red' },
  topBorder2: { height: 50, backgroundColor: 'blue' },

  bottomBorder: { height: 50, backgroundColor: 'red' },
  bottomBorder2: { height: 50, backgroundColor: 'blue' },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: 'black',
    fontSize: 22,
  },
    image: {
    width: 250,
    height: 250,
    borderRadius: 12,
    marginBottom: 10,
  },
});
