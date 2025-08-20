import React, { useState } from "react";
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Tipo para cada livro
type Livro = {
  id: number;
  titulo: string;
  autor: string;
};

export default function CadastroLivros() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [proximoId, setProximoId] = useState(1);

  function adicionarLivro() {
    if (!titulo.trim() || !autor.trim()) {
      Alert.alert("Campos obrigatórios", "Preencha o título e o autor.");
      return;
    }

    const novoLivro: Livro = {
      id: proximoId,
      titulo: titulo.trim(),
      autor: autor.trim(),
    };

    setLivros((prev) => [...prev, novoLivro]);
    setProximoId((id) => id + 1);
    setTitulo("");
    setAutor("");
  }

  function removerLivro(id: number) {
    setLivros((prev) => prev.filter((livro) => livro.id !== id));
  }

  const CardLivro = ({ item }: { item: Livro }) => (
    <View style={styles.card}>
      <Text style={styles.cardTexto}>
        📖 {item.titulo}{"\n"}✍️ {item.autor}
      </Text>
      <TouchableOpacity
        style={styles.btnRemover}
        onPress={() => removerLivro(item.id)}
      >
        <Text style={{ color: "#fff" }}>Remover</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>📚 Cadastro de Livros</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Título do livro"
          value={titulo}
          onChangeText={setTitulo}
          style={styles.input}
        />
        <TextInput
          placeholder="Autor"
          value={autor}
          onChangeText={setAutor}
          style={styles.input}
        />
        <TouchableOpacity style={styles.btnAdicionar} onPress={adicionarLivro}>
          <Text style={{ color: "#fff" }}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={livros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <CardLivro item={item} />}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum livro cadastrado.</Text>}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fefefe" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },

  form: {
    marginBottom: 20,
    backgroundColor: "#f0f0f0",
    padding: 12,
    borderRadius: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 10,
  },
  btnAdicionar: {
    backgroundColor: "#4f46e5",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },

  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  cardTexto: {
    fontSize: 16,
    marginBottom: 8,
  },
  btnRemover: {
    backgroundColor: "#e53935",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  vazio: {
    textAlign: "center",
    marginTop: 40,
    color: "#999",
  },
});