import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { PaymentStatus } from '../../types/payment';

export type StatusFilter = PaymentStatus | 'all';
export type SortKey = 'payee' | 'nextDate' | 'amount';

export interface ListView {
  search: string;
  status: StatusFilter;
  sortKey: SortKey;
  sortDirection: 'ascending' | 'descending';
  selectedIds: string[];
}

const initialState: ListView = {
  search: '',
  status: 'all',
  sortKey: 'nextDate',
  sortDirection: 'ascending',
  selectedIds: [],
};

/**
 * How the payments list is being viewed. It lives in the store so the filters
 * are still there when someone comes back from a payment's details.
 */
const listViewSlice = createSlice({
  name: 'listView',
  initialState,
  reducers: {
    // Changing what's on screen clears the selection, so a bulk action
    // can never touch a payment that has been filtered out of sight.
    searchChanged(state, action: PayloadAction<string>) {
      state.search = action.payload;
      state.selectedIds = [];
    },
    statusChanged(state, action: PayloadAction<StatusFilter>) {
      state.status = action.payload;
      state.selectedIds = [];
    },
    filtersCleared(state) {
      state.search = '';
      state.status = 'all';
      state.selectedIds = [];
    },
    sorted(state, action: PayloadAction<SortKey>) {
      const isSameColumn = state.sortKey === action.payload;
      const wasAscending = state.sortDirection === 'ascending';
      state.sortKey = action.payload;
      state.sortDirection = isSameColumn && wasAscending ? 'descending' : 'ascending';
    },
    paymentToggled(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.selectedIds = state.selectedIds.includes(id)
        ? state.selectedIds.filter((selectedId) => selectedId !== id)
        : [...state.selectedIds, id];
    },
    selectionChanged(state, action: PayloadAction<string[]>) {
      state.selectedIds = action.payload;
    },
  },
});

export const {
  searchChanged,
  statusChanged,
  filtersCleared,
  sorted,
  paymentToggled,
  selectionChanged,
} = listViewSlice.actions;

export const listViewReducer = listViewSlice.reducer;
