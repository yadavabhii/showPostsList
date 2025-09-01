import { configureStore } from '@reduxjs/toolkit';
import { postsSlice } from './PostListStore';

const store = configureStore({
  reducer: {
    posts: postsSlice
  }
});

export default store;