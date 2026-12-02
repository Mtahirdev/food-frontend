import { createSlice } from "@reduxjs/toolkit";
import products from "../../app/products.js";
import toast from "react-hot-toast";

const MAX_QTY = 20;

const saveCart = (cartarr) => {
  try {
    localStorage.setItem("cartarr", JSON.stringify(cartarr));
  } catch (e) {
    console.error("Could not save cart", e);
  }
};

// Build the cart list from ids, keeping existing quantities
const buildCart = (ids, oldList = []) =>
  products
    .filter((p) => ids.includes(p.id))
    .map((p) => {
      const existing = oldList.find((x) => x.id === p.id);
      return { ...p, qyt: existing ? existing.qyt : 1 };
    });

const cartslice = createSlice({
  name: "cartsetup",
  initialState: { cartarr: [], fetchcartarr: [] },
  reducers: {
    setCartItem: (state, action) => {
      const id = action.payload;
      if (state.cartarr.includes(id)) {
        toast.error("Already in cart");
      } else {
        state.cartarr.push(id);
        saveCart(state.cartarr);
        toast.success("Added to cart successfully");
      }
    },

    FetchCartItem: (state) => {
      state.fetchcartarr = buildCart(state.cartarr, state.fetchcartarr);
    },

    DeleteCartItem: (state, action) => {
      state.cartarr = state.cartarr.filter((id) => id !== action.payload);
      state.fetchcartarr = state.fetchcartarr.filter(
        (item) => item.id !== action.payload,
      );
      saveCart(state.cartarr);
      toast.success("Deleted from cart successfully");
    },

    FetchCartLocalStroage: (state) => {
      try {
        const data = JSON.parse(localStorage.getItem("cartarr")) || [];
        state.cartarr = data;
        state.fetchcartarr = buildCart(data);
      } catch (error) {
        state.cartarr = [];
        state.fetchcartarr = [];
      }
    },

    Clearcart: (state) => {
      state.cartarr = [];
      state.fetchcartarr = [];
      saveCart([]);
      toast.success("Cart cleared successfully");
    },

    increment: (state, action) => {
      state.fetchcartarr = state.fetchcartarr.map((ele) => {
        if (ele.id !== action.payload) return ele;
        if (ele.category === "deal") {
          toast.error("Quantity can't be increased on deals");
          return ele;
        }
        return { ...ele, qyt: Math.min(MAX_QTY, ele.qyt + 1) };
      });
    },

    decrement: (state, action) => {
      state.fetchcartarr = state.fetchcartarr.map((ele) =>
        ele.id === action.payload && ele.qyt > 1
          ? { ...ele, qyt: ele.qyt - 1 }
          : ele,
      );
    },
  },
});

export default cartslice.reducer;

export const {
  setCartItem,
  FetchCartItem,
  DeleteCartItem,
  FetchCartLocalStroage,
  Clearcart,
  increment,
  decrement,
} = cartslice.actions;
