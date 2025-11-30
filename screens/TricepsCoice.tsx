import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function TricepsCoice() {
  return (
    <View style={styles.container}>

      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.content}>
        <Image
                  source={require('../assets/image34.gif')}
                  style={styles.image}
                />
        <Text style={styles.title}>Coice (Kickback)</Text>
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

  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  image: { width: 260, height: 260, borderRadius: 12 },
  title: { color: 'black', fontSize: 20, marginTop: 10 },
});
