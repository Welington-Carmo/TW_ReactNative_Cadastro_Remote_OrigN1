import { db, schemas } from "@/src/database";
import { ProdutoSchema } from "@/src/validations/produto.schema";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { Alert } from "react-native";

export const createProdutoThunk = createAsyncThunk(
  "produtos/create",
  async (data: ProdutoSchema, { rejectWithValue }) => {
    try {
      await db.insert(schemas.produto).values({
        clienteId: data.clienteId,
        nome: data.nome,
        dataCadastro: new Date().toISOString(),
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Ocorreu um erro ao criar o produto";
      Alert.alert("Erro", message);
      throw rejectWithValue(message);
    }
  }
);

export const getProdutosByClientThunk = createAsyncThunk(
  "produtos/getByClient",
  async (id: number, { rejectWithValue }) => {
    try {
      const produtos = await db.query.produto.findMany({
        where(fields, operators) {
          return operators.eq(fields.clienteId, id)
        }
      });
      return produtos;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Ocorreu um erro ao buscar os produtos";
      Alert.alert("Erro", message);
      throw rejectWithValue(message);
    }
  } 
)

