import Banner from "../../Components/Banner/Banner";
import TrendingBlog from "../../Components/TrendingBlogs/TrendingBlog";
import blogs from "../../Components/Utils/MockData";
import './CategoryBlogs.css';
import { useState,useEffect } from "react";
import { useParams } from "react-router-dom";
function CategoryBlogs() {
    const [currentCategory, setCurrentCategory] = useState('Programming')
    const {category}=useParams();
    console.log('Line 11:',category)
    useEffect(()=>{
        if(category){
            setCurrentCategory(category)
        }
    },[])
    
    return (
        <>
        <Banner/>
        
   
    <div className="trending-blogs-section">
        <h1>
            {currentCategory}
          
        </h1>
        <div className="all-trending-blogs d-flex justify-content-between flex-wrap row-gap-5 g-2">
            {
                blogs.map(blog=>blog.category==currentCategory &&
                    <TrendingBlog blog={blog}/>

                )
            }
                    
            
               
                
                
        </div>

    </div>
        
            
        </>
    )
}
export default CategoryBlogs;