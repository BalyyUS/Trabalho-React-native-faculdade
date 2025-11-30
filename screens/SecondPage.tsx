import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';

type Props = {
  navigation: StackNavigationProp<any>;
};

export default function SecondPage({ navigation }: Props) {
  return (
    <View style={styles.container}>

      {/* Faixas superiores */}
      <View style={styles.topBorder} />
      <View style={styles.topBorder2} />

      {/* Conteúdo */}
      <View style={styles.content}>

        {/* Peito */}
        <View style={styles.contentBotao}>
          <TouchableOpacity
            style={styles.buttonRed}
            onPress={() => navigation.navigate('Peito')}
          >
            <Text style={styles.buttonText}>Peito 🏋️‍♂️</Text>
          </TouchableOpacity>
        </View>

        {/* Costas */}
        <View style={styles.contentBotao}>
          <TouchableOpacity
            style={styles.buttonBlue}
            onPress={() => navigation.navigate('Costas')}
          >
            <Text style={styles.buttonText}>Costas 🏋️‍♂️</Text>
          </TouchableOpacity>
        </View>

        {/* Braço */}
        <View style={styles.contentBotao}>
          <TouchableOpacity
            style={styles.buttonRed}
            onPress={() => navigation.navigate('Biceps')}
          >
            <Text style={styles.buttonText}>Biceps 🏋️‍♂️</Text>
          </TouchableOpacity>
        </View>

        {/* Tríceps */}
        <View style={styles.contentBotao}>
          <TouchableOpacity
            style={styles.buttonBlue}
            onPress={() => navigation.navigate('Triceps')}
          >
            <Text style={styles.buttonText}>Tríceps 💪</Text>
          </TouchableOpacity>
        </View>

        

        {/* Ombro */}
        <View style={styles.contentBotao}>
          <TouchableOpacity
            style={styles.buttonRed}
            onPress={() => navigation.navigate('Ombro')}
          >
            <Text style={styles.buttonText}>Ombro 🏋️</Text>
          </TouchableOpacity>
        </View>

      </View>

      {/* Faixas inferiores */}
      <View style={styles.bottomBorder} />
      <View style={styles.bottomBorder2} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e0e0e0ff',
  },

  topBorder: {
    height: 50,
    backgroundColor: 'red',
  },
  topBorder2: {
    height: 50,
    backgroundColor: 'blue',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  contentBotao: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingVertical: 5,
  },

  buttonRed: {
    backgroundColor: '#ff0000',
    paddingVertical: 25,
    paddingHorizontal: 65,
    borderRadius: 8,
  },
  buttonBlue: {
    backgroundColor: 'blue',
    paddingVertical: 25,
    paddingHorizontal: 60,
    borderRadius: 8,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  bottomBorder: {
    height: 50,
    backgroundColor: 'red',
  },
  bottomBorder2: {
    height: 50,
    backgroundColor: 'blue',
  },
});
