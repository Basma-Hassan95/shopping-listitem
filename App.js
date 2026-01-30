import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import  Child  from './component/child';


export default function App() {

  const [name, setName] = useState();

    const [item,setItem] =useState([
      {
        id:1,
        name:'mobile case'
      },
      {
        id:2,
        name:'charger'
      },
      {
        id:3,
        name:'earphone'
      }
    ]);

    const deleteItem = (id) =>{

    setItem(prevItems => prevItems.filter(item => item.id !== id))

    }
  

  
  return (
    <View style={styles.container}>

      <Child item={item} deleteItem={deleteItem}/>
      <TextInput
      placeholder='Enter your item'
      onChangeText={setName}
      style={styles.input}
      />
      <Pressable onPress={() => setItem([...item, {id:item.length+1,name:name}])} style={styles.item}>
        <Text style={styles.btnText}>AddItem</Text>
      </Pressable>

     
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  input:{
    margin: 10,
    height: 40,
    width: 300,
    borderColor: 'gray',
    borderWidth: 1
  },
  item:{
    margin: 10,
    height: 40,
    width: 300,
    backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontSize:20,
  },
  btnText:{
    color:'white',
    fontSize: 20

  }
});
