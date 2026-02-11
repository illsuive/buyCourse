import {useEffect} from 'react';
import { useDispatch  , useSelector} from 'react-redux';
import { addCourse } from './store/courserSlice.js'

 const api = "https://mocki.io/v1/4817fde2-247c-4695-9a85-3913874ded08"

const FetchCourseData = () => {
    const { courses }  = useSelector((state)=>state.courses)    
    const dispatch = useDispatch()

    // fucntion call
    const getData = async () => {
        if(courses.length > 0 ) return ; 
        try {
            const response = await fetch(api)
            const data = await response.json()
            dispatch(addCourse(data))
        }catch(error){
            console.log(error)
        }

        return ;
    }

    // useEffect 
    useEffect(()=>{
        getData()
    }, [dispatch , courses.length ])

    return courses ; 
}

export default FetchCourseData ;

export const isCourseAvailable = (id) =>{
    const { wishList }  = useSelector((state)=>state.courses)    
    const CourseIdx = wishList.findIndex((item)=>item.id === id)
    console.log(wishList , CourseIdx);
    
    // if(CourseIdx >= 0){
    //     return true ; 
    // }
    // return false ; 
}