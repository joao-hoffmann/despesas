// screens/HomeScreen.js
import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList,
  Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [despesas, setDespesas] = useState([]);

  // Carregar despesas ao abrir a tela
  useEffect(() => {
    carregarDespesas();
  }, []);

  // Recarregar quando a tela receber foco
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregarDespesas();
    });
    return unsubscribe;
  }, [navigation]);

  const carregarDespesas = async () => {
    try {
      const despesasSalvas = await AsyncStorage.getItem('despesas');
      if (despesasSalvas) {
        setDespesas(JSON.parse(despesasSalvas));
      }
    } catch (error) {
      console.error('Erro ao carregar despesas:', error);
    }
  };

  const calcularTotal = () => {
    return despesas.reduce((total, despesa) => total + despesa.valor, 0);
  };

  const excluirDespesa = (id) => {
    Alert.alert(
      'Excluir Despesa',
      'Tem certeza que deseja excluir esta despesa?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const novasDespesas = despesas.filter(despesa => despesa.id !== id);
              await AsyncStorage.setItem('despesas', JSON.stringify(novasDespesas));
              setDespesas(novasDespesas);
            } catch (error) {
              console.error('Erro ao excluir despesa:', error);
            }
          }
        }
      ]
    );
  };

  const renderDespesa = ({ item }) => (
    <TouchableOpacity 
      style={styles.despesaCard}
      onLongPress={() => excluirDespesa(item.id)}
    >
      <Text style={styles.despesaTitulo}>{item.titulo}</Text>
      <Text style={styles.despesaValor}>R$ {item.valor.toFixed(2)}</Text>
      <Text style={styles.despesaCategoria}>{item.categoria}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Controle de Despesas</Text>
      
      <TouchableOpacity 
        style={styles.novaDespesaBtn}
        onPress={() => navigation.navigate('Form')}
      >
        <Text style={styles.novaDespesaText}>+ Nova Despesa</Text>
      </TouchableOpacity>

      <View style={styles.linha} />

      {despesas.length === 0 ? (
        <Text style={styles.semDespesas}>Nenhuma despesa cadastrada</Text>
      ) : (
        <>
          <Text style={styles.total}>Total: R$ {calcularTotal().toFixed(2)}</Text>
          <FlatList
            data={despesas}
            renderItem={renderDespesa}
            keyExtractor={item => item.id}
            style={styles.lista}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
    </View>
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
    marginBottom: 20,
  },
  novaDespesaBtn: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  novaDespesaText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linha: {
    height: 1,
    backgroundColor: '#ddd',
    marginBottom: 20,
  },
  semDespesas: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 50,
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  lista: {
    flex: 1,
  },
  despesaCard: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  despesaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  despesaValor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginBottom: 3,
  },
  despesaCategoria: {
    fontSize: 14,
    color: '#666',
  },
});

useEffect(() => {
  // Dados iniciais para teste
  const inicializarDados = async () => {
    try {
      const despesasSalvas = await AsyncStorage.getItem('despesas');
      if (!despesasSalvas) {
        const despesasIniciais = [
          {
            id: '1',
            titulo: 'Supermercado',
            valor: 150.50,
            categoria: 'Alimentação',
            data: new Date().toISOString()
          },
          {
            id: '2',
            titulo: 'Combustível',
            valor: 80.00,
            categoria: 'Transporte',
            data: new Date().toISOString()
          }
        ];
        await AsyncStorage.setItem('despesas', JSON.stringify(despesasIniciais));
        setDespesas(despesasIniciais);
      } else {
        setDespesas(JSON.parse(despesasSalvas));
      }
    } catch (error) {
      console.error('Erro ao carregar despesas:', error);
    }
  };

  inicializarDados();
}, []);