import { useData } from "../../context/StateData"
import SearchBox from "../../components/SearchBox/SearchBox"
import Slider from "../../components/Slider/Slider"
import Category from "../../components/Category/Category"
import AboutUs from "../../components/AboutUs/AboutUs"
import Faclities from "../../components/Faclities/Faclities"
import LatestNews from "../../components/LatestNews/LatestNews"
import UniversityStats from "../../components/UniversityStats/UniversityStats"
import CommenQuestions from "../../components/CommenQuetions/CommenQuetions"
import LatestArticles from "../../components/LatestArticles/LatestArticles"
import ComplaintsSuggestions from "../../components/ComplaintsSuggestions/ComplaintsSuggestions"
import { useAPI } from "../../context/API"
import { useEffect } from "react"
const Home=()=>{
    const {menu}=useData();
    const {fetchColleges}=useAPI();
    useEffect(()=>{
fetchColleges();
    },[])
return (
<div className="home">
<Slider/>
<Category/>
<AboutUs/>
<LatestArticles/>
<Faclities/>
<LatestNews/>
<UniversityStats/>
<CommenQuestions/>
<ComplaintsSuggestions/>

{menu && <SearchBox/>}
</div>
)
}
export default Home