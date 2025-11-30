import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

type Props = {
  navigation: StackNavigationProp<any>;
};

export default function Triceps({ navigation }: Props) {
  return (
    <View style={styles.container}>

      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Text style={styles.title}>Exercícios de Triceps</Text>

      <ScrollView contentContainerStyle={styles.content}>

        <TouchableOpacity
          style={styles.buttonRed}
          onPress={() => navigation.navigate('TricepsPulley')}
        >
          <Text style={styles.buttonText}>Tríceps Pulley</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate('TricepsTesta')}
        >
          <Text style={styles.buttonText}>Tríceps Testa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonRed}
          onPress={() => navigation.navigate('TricepsBanco')}
        >
          <Text style={styles.buttonText}>Triceps no Banco</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate('TricepsCoice')}
        >
          <Text style={styles.buttonText}>Coice (Kickback)</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonRed}
          onPress={() => navigation.navigate('TricepsFrances')}
        >
          <Text style={styles.buttonText}>Tríceps Francês</Text>
        </TouchableOpacity>

      </ScrollView>

      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e0e0e0ff' },

  topBorder: {
     height: 50,
      backgroundColor: 'red'
     },

  topBorder2: {
  height: 50,
  backgroundColor: 'blue'
  },

  bottomBorder: {
     height: 50,
     backgroundColor: 'red' 
    },

  bottomBorder2: {
   height: 50,
   backgroundColor: 'blue'
     },

  content: {
    paddingVertical: 20,
    alignItems: 'center',
    gap: 15,
  },

  buttonRed: {
    backgroundColor: 'red',
    paddingVertical: 25,
    width: 250,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonBlue: {
    backgroundColor: 'blue',
    paddingVertical: 25,
    width: 250,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    color: 'black',
    textAlign: 'center',
    marginTop: 20,
  },
});
