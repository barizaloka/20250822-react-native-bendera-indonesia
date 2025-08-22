import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  const [text, setText] = useState("Aku Cinta Indonesia");
  // const text = "Aku Cinta Indonesia";

  useEffect(() => {
    
  }, [text]);

  return (
    <View style={styles.layar}>
      <View style={styles.border}>
        <View style={styles.merah}></View>
        <View style={styles.putih}></View>
      </View>
      <Text>{text}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  border: {
    borderWidth: 5,
    borderColor: 'black'
  },
  merah: {
    backgroundColor: 'red', 
    width: 500,
    height: 100,
  },
  putih: {
    backgroundColor: 'white',
    width: 500,
    height: 100,
  }
});
