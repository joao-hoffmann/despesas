// screens/FormScreen.js
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  ScrollView 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function FormScreen({ navigation }) {
  const [titulo, setTitulo] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');

  const gerarId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const validarFormulario = () => {
    if (!titulo.trim()) {
      Alert.alert('Erro', 'Digite um título para a despesa');
      return false;
    }

    if (!valor || isNaN(parseFloat(valor)) || parseFloat(valor) <= 0) {
      Alert.alert('Erro', 'Digite um valor válido (ex: 50.00)');
      return false;
    }

    if (!categoria.trim()) {
      Alert.alert('Erro', 'Digite uma categoria para a despesa');
      return false;
    }

    return true;
  };

  const salvarDespesa = async () => {
    if (!validarFormulario()) {
      return;
    }

    try {
      const novaDespesa = {
        id: gerarId(),
        titulo: titulo.trim(),
        valor: parseFloat(valor),
        categoria: categoria.trim(),
        data: new Date().toISOString()
      };

      // Buscar despesas existentes
      const despesasSalvas = await AsyncStorage.getItem('despesas');
      const despesas = despesasSalvas ? JSON.parse(despesasSalvas) : [];
      
      // Adicionar nova despesa
      despesas.push(novaDespesa);
      
      // Salvar no AsyncStorage
      await AsyncStorage.setItem('despesas', JSON.stringify(despesas));
      
      Alert.alert('Sucesso', 'Despesa salva com sucesso!');
      
      // Limpar formulário e voltar
      setTitulo('');
      setValor('');
      setCategoria('');
      navigation.navigate('Home');
      
    } catch (error) {
      console.error('Erro ao salvar despesa:', error);
      Alert.alert('Erro', 'Não foi possível salvar a despesa');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nova Despesa</Text>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite o título da despesa"
          value={titulo}
          onChangeText={setTitulo}
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Valor</Text>
        <TextInput
          style={styles.input}
          placeholder="50.00"
          value={valor}
          onChangeText={setValor}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.formGroup}>
        <Text style={styles.label}>Categoria</Text>
        <TextInput
          style={styles.input}
          placeholder="Alimentação"
          value={categoria}
          onChangeText={setCategoria}
        />
      </View>

      <View style={styles.linha} />

      <TouchableOpacity style={styles.salvarBtn} onPress={salvarDespesa}>
        <Text style={styles.salvarText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.cancelarBtn} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelarText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  linha: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 20,
  },
  salvarBtn: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  salvarText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelarBtn: {
    backgroundColor: '#8E8E93',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  cancelarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});