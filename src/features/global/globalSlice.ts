import { createSlice } from '@reduxjs/toolkit';

interface IState {
  loading: boolean;
  currentTab: string;
  currentMenu: { label: string; key: string; id: string };
  userInfo: any;
}

const initialState: IState = {
  loading: false,
  currentTab: '1',
  currentMenu: { label: '', key: '', id: '' },
  userInfo: null,
};

export const counterSlice = createSlice({
  name: 'global',
  initialState,
  reducers: {
    changeGlobalLoading: (state, action) => {
      state.loading = action.payload;
    },
    changeCurrentTab: (state, action) => {
      state.currentTab = action.payload;
    },
    changeCurrentMenu: (state, action) => {
      state.currentMenu = action.payload;
    },
    updateUserInfo: (state, action) => {
      state.userInfo = action.payload;
    },
  },
});

export const { changeGlobalLoading, changeCurrentTab, changeCurrentMenu, updateUserInfo } =
  counterSlice.actions;

export const getGlobalLoading = (state) => state.global.loading;
export const getCurrentTab = (state) => state.global.currentTab;
export const getCurrentMenu = (state) => state.global.currentMenu;
export const getUserInfo = (state) => state.global.userInfo;

export default counterSlice.reducer;
