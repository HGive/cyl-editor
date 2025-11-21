import { configureStore } from '@reduxjs/toolkit';
import formReducer from '@/redux/slices/formSlice'
import cylEditorReducer from '@/redux/slices/editorSlice';

const store = configureStore({
  reducer: {
    form: formReducer,
    cylEditor: cylEditorReducer,
  },
});

// 타입 export 추가
export const RootState = store.getState;
export const AppDispatch = store.dispatch;

export default store;