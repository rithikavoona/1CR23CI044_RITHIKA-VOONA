import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,Image} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.textt}>HELLO WORLD!!</Text>
      <Image source={require('./assets/doremon.jpg')} style={styles.image}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#d575b0ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image:{
    height:200,
    width:200,
    alignContent:'center'
  },
  textt:{
    fontSize: 30,
    alignContent:'center'
  }
});
