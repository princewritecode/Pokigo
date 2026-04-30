import { configureStore } from "@reduxjs/toolkit";
// Note: We usually name the imported reducer based on what it manages
import cartReducer from './pokeslice';

const appStore = configureStore({
    reducer: {
        // 'cart' is the key you will use in useSelector (e.g., state.cart.items)
        cart: cartReducer,
        // You can add more reducers here as your app grows
    },
});

export default appStore;