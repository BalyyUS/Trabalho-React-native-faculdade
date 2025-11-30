import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
};

export default function Peito({ navigation }: Props) {
  return (
    <View style={styles.container}>

      {/* Faixas superiores */}
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Text style={styles.title}>Exercícios de Peito</Text>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SupinoReto")}
        >
          <Text style={styles.buttonText}>Supino Reto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("SupinoInclinado")}
        >
          <Text style={styles.buttonText}>Supino Inclinado</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SupinoDeclinado")}
        >
          <Text style={styles.buttonText}>Supino Declinado</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("Crucifixo")}
        >
          <Text style={styles.buttonText}>Crucifixo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Crossover")}
        >
          <Text style={styles.buttonText}>Crossover alto</Text>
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
    paddingVertical: 50,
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
  },

  title: {
    fontSize: 22,
    color: 'black',
    textAlign: 'center',
    marginTop: 20,
  },
});
