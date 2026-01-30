import { View, Text, Pressable, StyleSheet } from 'react-native'
import React from 'react'

const Child = (props) => {
  return (
    <View style={styles.container}>
      {props.item.map((item,index) => (
             <View key={item.id}>
                <Text style={styles.item}>{item.name}</Text>
               <Pressable onPress={() => props.deleteItem(item.id) } style={styles.item}>
              <Text style={styles.btnText}>Delete</Text>
               </Pressable>
     
             </View>
           ))}
    </View>
  )
}

export default Child

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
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
})
