import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const produto = sqliteTable("Produtos", {
    id: integer("Id").primaryKey({ autoIncrement: true }),
    clienteId: integer("ClienteId").notNull(),
    nome: text("Nome").notNull(),
    dataCadastro: text("DataCadastro").notNull(),
});
