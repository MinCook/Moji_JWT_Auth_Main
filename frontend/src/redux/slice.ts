import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Todo {
  name: string;
  priority: string;
}

interface FilterState {
  todos: Todo[];
}

const initialState: FilterState = {
  todos: [],
};


const filterSlice = createSlice({
  name: "todoFilter",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.push(action.payload);
    },
  },
});

export const { addTodo } = filterSlice.actions;
export default filterSlice.reducer;
