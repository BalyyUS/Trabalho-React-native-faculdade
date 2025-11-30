import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import styles from '../styles';

export default function Supino() {
  return (
    <View style={[styles.SupinoContainer, { pointerEvents: 'auto' }]}>
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.contentsupino}>
        <TouchableOpacity>
          <Image
            source={require('../supino na barra.gif')}
            style={styles.image}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />
    </View>
  );
}
