
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ExpenseItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.container}>
      <View style={{flex:1}}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.meta}>{item.category} • {item.date}</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.amount}>R$ {item.amount}</Text>
        <View style={styles.buttons}>
          <TouchableOpacity onPress={() => onEdit(item)} style={styles.btnSmall}>
            <Text style={styles.btnText}>Editar</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => onDelete(item)} style={[styles.btnSmall, {backgroundColor:'#ff6b6b'}]}>
            <Text style={styles.btnText}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection:'row', padding:12, backgroundColor:'#fff', borderRadius:8, elevation:1, marginBottom:10, alignItems:'center' },
  title: { fontSize:16, fontWeight:'600' },
  meta: { color:'#666', marginTop:4 },
  amount: { fontSize:14, fontWeight:'700', marginBottom:6 },
  right: { alignItems:'flex-end', marginLeft:10 },
  buttons: { flexDirection:'row' },
  btnSmall: { paddingHorizontal:10, paddingVertical:6, backgroundColor:'#2f95dc', borderRadius:6, marginLeft:6 },
  btnText: { color:'#fff', fontWeight:'600' }
});
