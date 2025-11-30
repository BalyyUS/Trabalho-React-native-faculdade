import React from 'react';
import { View, Image, Text, } from 'react-native';
import styles from '../styles';

export default function Roscadireta() {
  return (
    <View style={[styles.SupinoContainer, { pointerEvents: 'auto' }]}>
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.contentBraço}>
        
          <Image
            source={require('../assets/Roscadireta.gif')}
            style={styles.image}
          />
        <Text style={styles.title}>Rosca Direta</Text>
      </View>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />
    </View>
  );
}
