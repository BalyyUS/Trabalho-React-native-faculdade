import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
};

export default function Ombro({ navigation }: Props) {
  return (
    <View style={styles.container}>
      {/* Faixas superiores */}
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Text style={styles.title}>Exercícios de Ombro</Text>

      <View style={styles.content}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Desenvolvimento")}
        >
          <Text style={styles.buttonText}>Desenvolvimento</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("ElevacaoLateral")}
        >
          <Text style={styles.buttonText}>Elevação Lateral</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("ElevacaoFrontal")}
        >
          <Text style={styles.buttonText}>Elevação Frontal</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonBlue}
          onPress={() => navigation.navigate("RemadaAlta")}
        >
          <Text style={styles.buttonText}>Remada Alta</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("CrucifixoInverso")}
        >
          <Text style={styles.buttonText}>Crucifixo Inverso</Text>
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
