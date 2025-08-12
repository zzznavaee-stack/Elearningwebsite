import Navbar from "../../components/navbar/Navbar";
import styled from "./home.module.css"
import Buttoncomponent from "../../components/buttoncomponent/Buttoncomponent";
import Course from "../../components/course/Course";
import studentimg from "../../assets/images/student.png"
import number1img from "../../assets/images/number1.png"
import number2img from "../../assets/images/number2.png"
import number3img from "../../assets/images/number3.png"
import pattern1img from "../../assets/images/pattern1.png"
import pattern2img from "../../assets/images/pattern2.png"
import pattern3img from "../../assets/images/pattern3.png"
import { useNavigate , Link} from "react-router-dom";
import {useState, useEffect} from "react"
import axios from "axios"
import Footer from "../../components/footer/Footer";



function Home(){
    const navigate=useNavigate();
    const [course, setCourse] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:5029/api/Courses")
          .then(response =>{ 
           console.log(response.data.$values)
            setCourse(response.data.$values);
          })
          .catch(error => console.error("Error fetching courses:", error));
      }, []);
return(
    <>
    <Navbar/>
    <div className={styled.herosection}>
        <div className={styled.heroimg} >
            <img className={styled.studentimg} src={studentimg} alt="studentimg"  />
            <img className={styled.number1img} src={number1img} alt="number1img"  />
            <img className={styled.number2img} src={number2img} alt="number2img"  />
            <img className={styled.number3img} src={number3img} alt="number3img"  />
            <img className={styled.pattern1img} src={ pattern1img} alt=" pattern1img"  />
            <img className={styled.pattern3img} src={ pattern3img} alt=" pattern3img"  />
            <div className={styled.bigcircle}></div>
            <div className={styled.smallcircle}></div>
        </div>
        <div className={styled.herotext}>

            <p1 className={styled.title}>
            با دوره‌های آموزشی ما
            مهارت‌هات رو به روز کن و آینده‌ات رو بساز!
            </p1>
            <Buttoncomponent
      text="بزن بریم "
      onClick={()=>navigate("/signup")}
      variant="signupButton"
    />
         <img className={styled.pattern4img} src={ pattern1img} alt=" pattern1img"  />  
         <img className={styled.pattern2img} src={ pattern2img} alt=" pattern3img"  /> 
       
        </div>
    </div>
    <div>
        <p2 className={styled.coursetitle}>
            دوره های آموزشی
        </p2>
        <div className={styled.coursewrapper}>
        {course.map(course => (
      <Course key={course.id} course={course} />  
      ))}
        </div>
     
    </div>
    <Footer/>
    </>

);
}
export default Home;
