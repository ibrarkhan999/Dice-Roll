import { StyleSheet, Text, View, Image, TouchableOpacity, } from 'react-native';
import React, { useState } from 'react';
import HapticFeedback from "react-native-haptic-feedback";
import One from './images/1.png';
import Two from './images/2.png';
import Three from './images/3.png';
import Four from './images/4.png';
import Five from './images/5.png';
import Six from './images/6.png';

export default function RollDice() {
  const diceImages = [One, Two, Three, Four, Five, Six];
  const [dice, setDice] = useState(One);

  const rollDice = () => {
    const randomIndex = Math.floor(Math.random() * diceImages.length);

    setDice(diceImages[randomIndex]);
    HapticFeedback.trigger("impactLight");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎲 Roll the Dice!</Text>
      <Image source={dice} style={styles.diceImage} />
      <TouchableOpacity onPress={rollDice} style={styles.button}>
        <Text style={styles.buttonText}>Roll</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  title: {
    fontSize: 24,
    color: '#c98181ff',
    marginBottom: 20,
  },
  diceImage: {
    width: 200,
    height: 200,
    marginBottom: 20,
    backgroundColor:'red',
    borderRadius:10
  },
  button: {
    backgroundColor: '#af1e1eff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
    width:200,
    alignItems:'center',
    height:50,

  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight:'700'
  },
});
