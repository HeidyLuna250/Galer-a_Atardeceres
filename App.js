import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Anocheceres from './COMPONENTES/Anocheceres';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.tituloText}>Galería Anocheceres</Text>
      <ScrollView>
      <Anocheceres
      nombre='Anochecer con rayos rojos'
      imagen={require('./IMAGENES/1.jpeg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer y la luna'
      imagen={require('./IMAGENES/2.jpg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer y la ciudad'
      imagen={require('./IMAGENES/3.jpg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer en un rosal'
      imagen={require('./IMAGENES/4.jpg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer celeste'
      imagen={require('./IMAGENES/5.jpg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer con el sol oculto'
      imagen={require('./IMAGENES/6.jpg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer en la calle'
      imagen={require('./IMAGENES/7.jpeg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer en el campo'
      imagen={require('./IMAGENES/8.jpeg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer rojiso'
      imagen={require('./IMAGENES/9.jpeg')}
      ></Anocheceres>
      <Anocheceres
      nombre='Anochecer celestial'
      imagen={require('./IMAGENES/10.jpg')}
      ></Anocheceres>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      paddingTop: 30,
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
  },
  tituloText: {
      fontSize: 25,
      fontWeight: 'bold'
    },

});
