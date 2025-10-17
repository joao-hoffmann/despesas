// App.js - VERSÃO SIMPLIFICADA COM DELETE FUNCIONANDO
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList,
  Alert,
  ScrollView 
} from 'react-native';

export default function App() {
  const [telaAtual, setTelaAtual] = useState('home');
  
  // Usando IDs numéricos simples para garantir que o delete funcione
  const [despesas, setDespesas] = useState([
    {
      id: '1',
      titulo: 'Supermercado',
      valor: 150.50,
      categoria: 'Alimentação',
      data: '17/10/2025'
    },
    {
      id: '2', 
      titulo: 'Combustível',
      valor: 80.00,
      categoria: 'Transporte',
      data: '17/10/2025'
    }
  ]);

  // Estados do formulário
  const [titulo, setTitulo] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [data, setData] = useState('17/10/2025');

  // Contador simples para IDs
  const [contadorId, setContadorId] = useState(3);

  // Salvar nova despesa
  const salvarDespesa = () => {
    if (!titulo.trim() || !valor || !categoria.trim() || !data.trim()) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    const novaDespesa = {
      id: contadorId.toString(), // ID simples numérico
      titulo: titulo.trim(),
      valor: parseFloat(valor),
      categoria: categoria.trim(),
      data: data
    };

    // Adicionar à lista e incrementar contador
    setDespesas([...despesas, novaDespesa]);
    setContadorId(contadorId + 1);
    
    // Limpar formulário
    setTitulo('');
    setValor('');
    setCategoria('');
    setData('17/10/2025');
    
    // Voltar para home
    Alert.alert('Sucesso', 'Despesa salva com sucesso!');
    setTelaAtual('home');
  };

  // EXCLUIR DESPESA - VERSÃO SIMPLES E FUNCIONAL
  const excluirDespesa = (idParaExcluir) => {
    console.log('ID para excluir:', idParaExcluir);
    console.log('Despesas antes:', despesas.map(d => d.id));
    
    Alert.alert(
      'Excluir Despesa',
      'Tem certeza que deseja excluir esta despesa?',
      [
        { 
          text: 'Cancelar', 
          style: 'cancel' 
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => {
            // FILTRO DIRETO E SIMPLES
            const novasDespesas = despesas.filter(despesa => despesa.id !== idParaExcluir);
            console.log('Despesas depois:', novasDespesas.map(d => d.id));
            
            // ATUALIZAR ESTADO DIRETAMENTE
            setDespesas(novasDespesas);
            Alert.alert('Sucesso', 'Despesa excluída!');
          }
        }
      ]
    );
  };

  // Calcular total
  const calcularTotal = () => {
    return despesas.reduce((total, despesa) => total + despesa.valor, 0);
  };

  // TELA HOME
  if (telaAtual === 'home') {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Controle de Despesas</Text>
        
        <TouchableOpacity 
          style={styles.novaDespesaBtn}
          onPress={() => setTelaAtual('form')}
        >
          <Text style={styles.novaDespesaText}>+ Nova Despesa</Text>
        </TouchableOpacity>

        <View style={styles.linha} />

        {despesas.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.semDespesas}>Nenhuma despesa cadastrada</Text>
          </View>
        ) : (
          <>
            <Text style={styles.total}>Total: R$ {calcularTotal().toFixed(2)}</Text>
            <FlatList
              data={despesas}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <View style={styles.despesaCard}>
                  <View style={styles.cardHeader}>
                    <Text style={styles.despesaTitulo}>{item.titulo}</Text>
                    <TouchableOpacity 
                      style={styles.excluirBtn}
                      onPress={() => excluirDespesa(item.id)}
                    >
                      <Text style={styles.excluirText}>×</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.despesaValor}>R$ {item.valor.toFixed(2)}</Text>
                  <Text style={styles.despesaCategoria}>{item.categoria}</Text>
                  <Text style={styles.despesaData}>{item.data}</Text>
                </View>
              )}
              style={styles.lista}
            />
          </>
        )}
      </View>
    );
  }

  // TELA FORM
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Nova Despesa</Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor (ex: 50.00)"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Categoria (ex: Alimentação)"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        style={styles.input}
        placeholder="Data (ex: 17/10/2025)"
        value={data}
        onChangeText={setData}
      />

      <View style={styles.linha} />

      <TouchableOpacity 
        style={styles.salvarBtn} 
        onPress={salvarDespesa}
      >
        <Text style={styles.salvarText}>Salvar</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.cancelarBtn} 
        onPress={() => setTelaAtual('home')}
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
    marginTop: 40,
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
    marginVertical: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  semDespesas: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
  },
  total: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  despesaTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  despesaValor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginBottom: 5,
  },
  despesaCategoria: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  despesaData: {
    fontSize: 12,
    color: '#999',
  },
  excluirBtn: {
    backgroundColor: '#FF3B30',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  excluirText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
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
    backgroundColor: '#666',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

