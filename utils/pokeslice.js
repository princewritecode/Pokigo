import { createSlice } from "@reduxjs/toolkit";

const pokSlice = createSlice({
    name: 'pokslice',
    initialState: {
        data: []
    },
    reducers: {
        addPok: (state, action) =>
        {
            state.data.push(action.payload);
        },
        removePok: (state) =>
        {
            state.data.pop();
        }
    }
});

export const { addPok, removePok } = pokSlice.actions;
export default pokSlice.reducer;