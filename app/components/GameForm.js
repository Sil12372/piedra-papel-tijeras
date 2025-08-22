import React from 'react';
import { View, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Text, Stack } from "@react-native-material/core";
import useGameLogic from '../hooks/useGameLogic';

export default function GameForm() {
  const { playerChoice, computerChoice, result, score, play } = useGameLogic();

  return (
    <Stack style={styles.container}>
      <Text variant="h6" style={styles.title}>Piedra, Papel, Tijeras</Text>
      
      <View style={styles.scoreContainer}>
        <Text>Jugador: {score.player}</Text>
        <Text>Computadora: {score.computer}</Text>
      </View>

      <View style={styles.choiceContainer}>
        {playerChoice && <Image style={styles.choiceImage} source={getImage(playerChoice)} />}
        {computerChoice && <Image style={styles.choiceImage} source={getImage(computerChoice)} />}
      </View>

      <Text style={styles.result}>{result}</Text>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.button} onPress={() => play('piedra')}>
          <Image style={styles.icon} source={require('../assets/piedra.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => play('papel')}>
          <Image style={styles.icon} source={require('../assets/papel.png')} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => play('tijera')}>
          <Image style={styles.icon} source={require('../assets/tijera.png')} />
        </TouchableOpacity>
      </View>
    </Stack>
  );
}

function getImage(choice) {
  if (choice === 'piedra') return require('../assets/piedra.png');
  if (choice === 'papel') return require('../assets/papel.png');
  if (choice === 'tijera') return require('../assets/tijera.png');
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    alignItems: 'center',
  },
  title: {
    marginBottom: 10,
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  choiceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  choiceImage: {
    width: 60,
    height: 60,
    marginHorizontal: 10,
  },
  result: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#ccc',
    margin: 10,
    padding: 10,
    borderRadius: 8,
  },
  icon: {
    width: 50,
    height: 50,
  },
});
