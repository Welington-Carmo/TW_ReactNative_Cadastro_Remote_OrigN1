import Button from "@/src/components/Button";
import Input from "@/src/components/Input";
import ProductCard from "@/src/components/productCard";
import { useAppDispatch, useAppSelector } from "@/src/store";
import { createProdutoThunk, getProdutosByClientThunk } from "@/src/store/produtos/thunk";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const Produtos = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const produtos = useAppSelector((state) => state.product.list);
  const loading = useAppSelector((state) => state.product.loading);

  const [nome, setNome] = useState("");

  const handleCreateProduct = async () => {
    if (!nome || !id) return;
    setNome("");
    await dispatch(createProdutoThunk({
      clienteId: Number(id),
      nome,
    }));

    await dispatch(getProdutosByClientThunk(Number(id)));
  }

  useEffect(() => {
    if (id) {
      dispatch(getProdutosByClientThunk(Number(id)));
    }
  }, [id]);

  if (!id ) return null;
  

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.label}>Novo produto</Text>
        <Input
          value={nome}
          onChangeText={setNome}
          placeholder="Nome do produto" />
        
        <Button label={loading ? "Salvando..." : "Criar Produto"} onPress={handleCreateProduct} />
      </ScrollView>
      <View style={styles.listView}>
        <Text style={[styles.label, {alignSelf: "center", marginBottom: 10}]}>Histórico</Text>
        <FlatList
        data={produtos}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard nome={item.nome} />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          () => 
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <Text style={{ fontSize: 18, fontWeight: "medium" }}>Lista vazia</Text>
            </View>
        }
      />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: 16,
  },
  content: {
    gap: 10,
  },
  label: {
    fontSize: 22,
    fontWeight: "medium",
  },
  listContent: {
    flex: 1,
    gap: 5,
  },
  listView: {
    paddingHorizontal: 16,
    height: "60%"
  }
})

export default Produtos