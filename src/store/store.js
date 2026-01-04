import { configureStore } from '@reduxjs/toolkit'
import courseSlice from '../store/courserSlice.js'

const Store = configureStore({
    reducer : {
        courses : courseSlice , 
    }
})

export default Store ;