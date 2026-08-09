import { configureStore } from "@reduxjs/toolkit";  
import { productApi } from "../services/productApi";
import { baseApi } from "../services/baseApi";
import { cartSlice } from "../features/cart/cartSlice";
import { authSlice } from "../features/auth/authSlice";
import { counterSlice } from "../features/counter/counterSlice";



const makeStore = configureStore({
    reducer: {
        [counterSlicer.reducerPath]: counterSlice.reducer,
        [cartSlice.reducerPath]: cartSlice.reducer,
        [baseApi.reducerPath]: baseApi.reducer,
        [authSlice.reducerPath]: authSlice.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(baseApi.middleware),

});

export default makeStore;



