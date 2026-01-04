import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    courses : [],
    wishList : [],
    cart : [],
    orders : [],
}

const courseSlice = createSlice({
    name : 'courses', 
    initialState ,
    reducers : {
        addCourse : (state , action) => {
            state.courses = action.payload ; 
        },
        HandleWishList : (state , action) => {
        const CourseIdx = state.wishList.findIndex((item)=>item.id === action.payload.id)
        if(CourseIdx >= 0){
            state.wishList.splice(CourseIdx , 1) ; 
        }else{
            state.wishList.push(action.payload) ; 
        }
        },
        handleCart : (state , action) => {
            const CourseIdx = state.cart.findIndex((item)=>item.id === action.payload.id)
            if(CourseIdx >= 0){
                state.cart.splice(CourseIdx , 1) ; 
            }else{
                state.cart.push(action.payload) ; 
            }
        },
        removeFromCart : (state , action) => {
            const isPresnet = state.cart.findIndex((item)=>item.id === action.payload)
            if(isPresnet >= 0){
                state.cart.splice(isPresnet , 1) ; 
            }

        },
        removeFromWishList : (state , action) => {
        const isPresnet = state.wishList.findIndex((item)=>item.id === action.payload)
        if(isPresnet >= 0){
            state.wishList.splice(isPresnet , 1) ; 
        }
        },
        addFromWishList : (state , action) => {
            const courseToAdd = action.payload;
            const isPresentInCart = state.cart.some((item) => item.id === courseToAdd.id);
            const wishListIndex = state.wishList.findIndex((item) => item.id === courseToAdd.id);

            if (wishListIndex !== -1) {
                // Remove the course from the wishlist
                state.wishList.splice(wishListIndex, 1);
            }
            if (!isPresentInCart) {
                // Add to cart only if it's not already there
                state.cart.push(courseToAdd);
            }
        },
        resetAllCart : (state) => {
            state.orders.push(...state.cart) ; 
            state.cart = [] ; 
        }

    }
})

export const {addCourse , HandleWishList , handleCart , removeFromCart , removeFromWishList , addFromWishList , resetAllCart}  = courseSlice.actions ; 
export default courseSlice.reducer ;