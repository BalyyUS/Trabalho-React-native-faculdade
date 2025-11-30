import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type Props = {
  navigation: StackNavigationProp<RootStackParamList>;
};

export default function Costas({ navigation }: Props) {
  return (
    <View style={styles.container}>
      
      {/* Faixas de cima */}
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      <Text style={styles.title}>Exercícios de Costas</Text>

      <View style={styles.content}>
        
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("BarraFixa")}
        >
          <Text style={styles.buttonText}>Barra Fixa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonblue}
          onPress={() => navigation.navigate("RemadaBaixa")}
        >
          <Text style={styles.buttonText}>Remada Baixa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("RemadaCurvada")}
        >
          <Text style={styles.buttonText}>Remada Curvada</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonblue}
          onPress={() => navigation.navigate("LevantamentoTerra")}
        >
          <Text style={styles.buttonText}>Levantamento Terra</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Pulldown")}
        >
          <Text style={styles.buttonText}>Pulldown</Text>
        </TouchableOpacity>

      </View>

      {/* Faixas de baixo */}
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

  title: {
    fontSize: 24,
    color: 'black',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    fontWeight: 'bold',
  },

  content: {
      paddingVertical: 60,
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
  buttonblue:{
     backgroundColor: 'blue',
    paddingVertical: 25,
    width: 250,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});
