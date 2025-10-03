import React, {useState,useEffect} from 'react'
import { StyleSheet, Text, View, Button } from 'react-native';

export default function Contador(){
    const [count, setCount] = useState(0);
    useEffect(()=>{
        if(count==5){
            console.log("Contador atingiu o meio do caminho")
        } 
    },[count]);
    return(
        <View style={styles.container}>
            <Text style={styles.text}>Contador:</Text>
            <Text style={styles.value}>{count}</Text>
            <View style={styles.button}>
                <Button title='+' onPress={()=>
                    setCount(count+1)
                }/>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        justifyContent: 'center',
        alignItems: 'centerd',
        backgroundColor: '#ddf1c0e4',
        width: 300,
        height: 200,
        borderRadius: 10,
        padding: 20
    },
    text:{
        fontWeight: 'bold',
        marginBottom:10,
        fontSize:20
    },
    button:{
        marginTop:20
    },
    value:{
        fontSize:18
    }
})