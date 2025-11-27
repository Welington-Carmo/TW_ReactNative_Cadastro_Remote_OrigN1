import { ProdutoDto } from "@/src/@DTO/ProdutoDto";
import { createSlice } from "@reduxjs/toolkit";
import { getProdutosByClientThunk } from "./thunk";

const initialState = {
    loading: false,
    list: [] as ProdutoDto[],
}

export const produtosSlice = createSlice({
    name: 'produtos',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getProdutosByClientThunk.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(getProdutosByClientThunk.rejected, (state) => {
            state.loading = false;
        });
        builder.addCase(getProdutosByClientThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.list = action.payload ?? [];
        });
    }
})

export const { } = produtosSlice.actions