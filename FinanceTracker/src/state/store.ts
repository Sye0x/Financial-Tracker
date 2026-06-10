import { configureStore } from "@reduxjs/toolkit";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

const storage = {
  getItem: (key: string) => {
    return Promise.resolve(localStorage.getItem(key));
  },
  setItem: (key: string, value: string) => {
    localStorage.setItem(key, value);
    return Promise.resolve(value);
  },
  removeItem: (key: string) => {
    localStorage.removeItem(key);
    return Promise.resolve();
  },
};
import { combineReducers } from "redux";

import budgetReducer from "./budget/budgetSlice";
import userReducer from "./user/userSlice";
import expenseSummaryReducer from "./expense/expenseSlice";
import savingSummaryReducer from "./saving/savingSlice";
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["budget", "expenseSummary", "savingSummary", "user"],
};

const appReducer = combineReducers({
  budget: budgetReducer,
  user: userReducer,
  expenseSummary: expenseSummaryReducer,
  savingSummary: savingSummaryReducer,
});

const rootReducer = (state: any, action: any) => {
  if (action.type === "user/logout") {
    storage.removeItem("persist:root");
    state = undefined;
  }

  return appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
