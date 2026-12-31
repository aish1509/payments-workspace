import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { paymentsApi } from '../api/paymentsApi';
import { listViewReducer } from '../features/payments/listViewSlice';

export function createStore() {
  return configureStore({
    reducer: {
      listView: listViewReducer,
      [paymentsApi.reducerPath]: paymentsApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(paymentsApi.middleware),
  });
}

type Store = ReturnType<typeof createStore>;

export const useAppDispatch = useDispatch.withTypes<Store['dispatch']>();
export const useAppSelector = useSelector.withTypes<ReturnType<Store['getState']>>();
