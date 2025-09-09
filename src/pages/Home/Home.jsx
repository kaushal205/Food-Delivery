import React,{useState} from 'react'
import './Home.css'
import Head from '../../components/Header/Head'
import ExploreM from '../../components/ExploreMenu/ExploreM'
import FoodD from '../../components/FoodDiaplay/FoodD'
import AppD from '../../components/AppDownload/AppD'



const Home = () => {
   const [category,setCategory] = useState("All");
  return (
    <div>
        <Head/>
        <ExploreM category={category} setCategory={setCategory}/>
        <FoodD category={category}/>
        <AppD/>
        
    </div>
  )
}
export default Home
