import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  bill100: 0,
  bill50: 0,
  bill20: 0,
  bill10: 0,
  bill5: 0,
  bill1: 0,
  cent25: 0,
  cent10: 0,
  cent5: 0,
  cent1: 0,
  roll25: 0,
  roll10: 0,
  roll5: 0,
  roll1: 0,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    resetState: () => {
      return initialState;
    },

    setValue: (state, action: PayloadAction<Partial<typeof initialState>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { resetState, setValue } = appSlice.actions;

export const appReducer = appSlice.reducer;
