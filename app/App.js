import React from "react";
import { SafeAreaView, StyleSheet } from 'react-native';
import { AppBar } from "@react-native-material/core";
import GameForm from './components/GameForm';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <AppBar title="Piedra, Papel o Tijeras" />
      <GameForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
});
