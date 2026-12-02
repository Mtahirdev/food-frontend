import { createSlice, current } from "@reduxjs/toolkit";
import products from "../../app/products.js";
import toast from "react-hot-toast";

let cartslice = createSlice({
  initialState: { cartarr: [], fetchcartarr: [] },
  name: "cartsetup",
  reducers: {
    setCartItem: (state, action) => {
      let id = action.payload;
      if (state.cartarr.includes(id)) {
        console.log("ke masla wa");
        toast.error("Already in cart");
      } else {
        state.cartarr.push(id);
        let data = localStorage.setItem(
          "cartarr",
          JSON.stringify(state.cartarr),
        );
        toast.success("Add to cart successfully");
      }
    },
    FetchCartItem: (state, action) => {
      let arr = products.filter((ele, index) => {
        return state.cartarr.includes(ele.id);
      });
      arr = arr.map((ele) => {
        return { ...ele, qyt: 1 };
      });
      console.log(arr);
      state.fetchcartarr = arr;
    },
    DeleteCartItem: (state, action) => {
      let arr = state.cartarr.filter((ele, index) => {
        return ele !== action.payload;
      });
      console.log(arr);

      state.cartarr = arr;
      let data = localStorage.setItem("cartarr", JSON.stringify(state.cartarr));
      toast.success("Delete from cart successfully");
    },
    FetchCartLocalStroage: (state, action) => {
      try {
        let data = JSON.parse(localStorage.getItem("cartarr"));
        state.cartarr = data;
        let arr = products.filter((ele, index) => {
          return state.cartarr.includes(ele.id);
        });
        arr = arr.map((ele) => {
          return { ...ele, qyt: 1 };
        });
        console.log(arr);
        state.fetchcartarr = arr;
      } catch (error) {
        state.fetchcartarr = [];
        state.cartarr = [];
      }
    },
    Clearcart: (state, action) => {
      state.cartarr = [];
      let data = localStorage.setItem("cartarr", JSON.stringify(state.cartarr));
      toast.success("Cart clear successfully");
    },
    increment: (state, action) => {
      let arr = state.fetchcartarr.map((ele) => {
        if (ele.category == "deal") {
          toast.error("Increment on deal stoped");
          return { ...ele, qyt: 1 };
        }
        if (ele.id === action.payload && ele.qyt > 0) {
          return { ...ele, qyt: ele.qyt + 1 };
        }
      });
      state.fetchcartarr = arr;
    },
    decrement: (state, action) => {
      let arr = state.fetchcartarr.map((ele) => {
        if (ele.id === action.payload) {
          if (ele.qyt === 1) {
            return { ...ele, qyt: 1 };
          } else {
            return { ...ele, qyt: ele.qyt - 1 };
          }
        }
      });
      state.fetchcartarr = arr;
    },
  },
});

export default cartslice.reducer;

export let {
  setCartItem,
  FetchCartItem,
  DeleteCartItem,
  FetchCartLocalStroage,
  Clearcart,
  increment,
  decrement,
} = cartslice.actions;
