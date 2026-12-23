import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer, { loginUser, logoutUser, sessionEnded } from './slices/authSlice';
import publicContentReducer from './slices/publicSlice';
import adminReducer from './slices/adminSlice';
import workspaceReducer from './slices/workspaceSlice';

const reducers = combineReducers({
    auth: authReducer,
    publicContent: publicContentReducer,
    admin: adminReducer,
    workspace: workspaceReducer,
});

export const store = configureStore({
  devTools: false,
  reducer(state: ReturnType<typeof reducers> | undefined, action) {
    if (logoutUser.fulfilled.match(action) || loginUser.fulfilled.match(action) || sessionEnded.match(action)) {
      state = undefined;
    }
    return reducers(state, action);
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
