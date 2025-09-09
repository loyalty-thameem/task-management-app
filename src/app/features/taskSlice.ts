import { createSlice,  } from "@reduxjs/toolkit";

export interface taskEntry {
  id: string;
  name:string;
  categories: string;
  description: string;
  done?: boolean;
}

interface taskState {
  entries: taskEntry[];
}

const initialState: taskState = {
  entries: [],
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addtask(state, action) {
      state.entries.push(action.payload);
    },
    updatetask(state, action) {
      const index = state.entries.findIndex(e => e.id === action.payload.id);
      if (index !== -1) state.entries[index] = action.payload;
    },
    deletetask(state, action) {
      state.entries = state.entries.filter(e => e.id !== action.payload);
    },
    toggletaskdone(state, action) {
      const task = state.entries.find(e => e.id === action.payload);
      if (task) task.done = !task.done;
    }
    
  },
});

export const { addtask, updatetask, deletetask,toggletaskdone } = taskSlice.actions;
export default taskSlice.reducer;
