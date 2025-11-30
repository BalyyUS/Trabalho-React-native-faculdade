import React from 'react';
import { View, Text,Image, TouchableOpacity } from 'react-native';
import styles from '../styles';
import { StackNavigationProp } from '@react-navigation/stack';

type Props = {
  navigation: StackNavigationProp<any>;
};

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={[styles.container, { pointerEvents: 'auto' }]}>
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <View style={styles.content}>
       
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('SecondPage')}
        >
          <Text style={styles.buttonText}>Exercicios 🏋️‍♂️</Text>
        </TouchableOpacity>
      </View>
 <Image
                            source={require('../logo.jpg')}
                            style={styles.imagelogo}
                        />
      <View style={styles.bottomBorder} />
     
      <View style={styles.bottomBorder2} />
    </View>
  );
}
