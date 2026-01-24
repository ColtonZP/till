import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from ".";

export const selectBill100 = createSelector(
  (state: RootState) => state.app.bill100,
  (value) => ({ value, total: value * 100 }),
);

export const selectBill50 = createSelector(
  (state: RootState) => state.app.bill50,
  (value) => ({ value, total: value * 50 }),
);

export const selectBill20 = createSelector(
  (state: RootState) => state.app.bill20,
  (value) => ({ value, total: value * 20 }),
);

export const selectBill10 = createSelector(
  (state: RootState) => state.app.bill10,
  (value) => ({ value, total: value * 10 }),
);

export const selectBill5 = createSelector(
  (state: RootState) => state.app.bill5,
  (value) => ({ value, total: value * 5 }),
);

export const selectBill1 = createSelector(
  (state: RootState) => state.app.bill1,
  (value) => ({ value, total: value * 1 }),
);

const calcCents = (value: number, amount: number) =>
  (value * (amount * 1000)) / 1000;

export const selectCent25 = createSelector(
  (state: RootState) => state.app.cent25,
  (value) => ({ value, total: calcCents(value, 0.25) }),
);

export const selectCent10 = createSelector(
  (state: RootState) => state.app.cent10,
  (value) => ({ value, total: calcCents(value, 0.1) }),
);

export const selectCent5 = createSelector(
  (state: RootState) => state.app.cent5,
  (value) => ({ value, total: calcCents(value, 0.05) }),
);

export const selectCent1 = createSelector(
  (state: RootState) => state.app.cent1,
  (value) => ({ value, total: calcCents(value, 0.01) }),
);

export const selectRoll25 = createSelector(
  (state: RootState) => state.app.roll25,
  (value) => ({ value, total: value * 10 }),
);

export const selectRoll10 = createSelector(
  (state: RootState) => state.app.roll10,
  (value) => ({ value, total: value * 5 }),
);

export const selectRoll5 = createSelector(
  (state: RootState) => state.app.roll5,
  (value) => ({ value, total: value * 2 }),
);

export const selectRoll1 = createSelector(
  (state: RootState) => state.app.roll1,
  (value) => ({ value, total: calcCents(value, 0.5) }),
);

export const selectTotal = createSelector(
  [
    selectBill100,
    selectBill50,
    selectBill20,
    selectBill10,
    selectBill5,
    selectBill1,
    selectCent25,
    selectCent10,
    selectCent5,
    selectCent1,
    selectRoll25,
    selectRoll10,
    selectRoll5,
    selectRoll1,
  ],
  (...args) =>
    args.reduce((acc, curr) => {
      console.log({ acc, total: curr.total });
      return acc + curr.total * 1000;
    }, 0) / 1000,
);
