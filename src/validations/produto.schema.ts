import * as Yup from "yup";

export const produtoSchema = Yup.object().shape({
  id: Yup.number(),
  clienteId: Yup.number().required("Erro ao vincular produto ao cliente"),
  nome: Yup.string().required("O nome do produto é obrigatório"),
});

export type ProdutoSchema = Yup.InferType<typeof produtoSchema>;