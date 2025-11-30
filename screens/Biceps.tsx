import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
};

export default function Biceps({ navigation }: Props) {
  return (
    <View style={styles.container}>

      {/* Faixas superiores */}
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Text style={styles.title}>Exercícios de Bíceps</Text>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Roscadireta")}
        >
          <Text style={styles.buttonText}>Rosca Direta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonblue}
          onPress={() => navigation.navigate("RoscaMartelo")}
        >
          <Text style={styles.buttonText}>Rosca Martelo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("RoscaAlternada")}
        >
          <Text style={styles.buttonText}>Rosca Alternada</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonblue}
          onPress={() => navigation.navigate("RoscaScott")}
        >
          <Text style={styles.buttonText}>Rosca Scott</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("RoscaConcentrada")}
        >
          <Text style={styles.buttonText}>Rosca Concentrada</Text>
        </TouchableOpacity>
      </View>

      {/* Faixas inferiores */}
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
    paddingVertical: 70,
    alignItems: 'center',
    gap: 15,
  },

  button: {
    backgroundColor: 'red',
    paddingVertical: 25,
    width: 250,
    borderRadius: 10,
    alignItems: 'center',
  },
buttonblue: {
   backgroundColor: 'blue',
    paddingVertical: 25,
    width: 250,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },

  title: {
    fontSize: 22,
    color: 'black',
    textAlign: 'center',
    marginTop: 20,
  },
});
