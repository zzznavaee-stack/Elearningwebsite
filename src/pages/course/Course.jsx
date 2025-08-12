import { useParams } from "react-router-dom";
import Navbar from "../../components/navbar/Navbar";
import courseimg from "../../assets/images/courseimg.png"
import styled from "./course.module.css"
import { useEffect, useState } from "react";
import axios from "axios";
import Vidio from "../../components/vidio/Vidio";
import Footer from "../../components/footer/Footer";
import { useElearningWebContext } from "../../context/ElearningWebContext";
import { ToastContainer, toast } from 'react-toastify';



const Course = () => {
  const params=useParams();
  const { addToCart ,cart} = useElearningWebContext(); 
  const [course,setCourse]=useState({});
  const [vidios,setVidios]=useState([]);
  useEffect(()=>{
    axios.get(`http://localhost:5029/api/Courses/${params.id}`).then(result=>{
     // setCourse(result.data.$values);
     //console.log("course");
     //console.log(result.data.$values)
     
      setVidios(result.data.videos.$values);
      //console.log(result.data.videos.$values)
      
    }).catch(error=>{
      console.log(error);
    })
    console.log(cart,params.id);
    console.log("cart:", cart);

  },[])
    // تابع برای افزودن دوره به سبد خرید
    const handleAddToCart = () => {
      addToCart(params.id);  // ارسال فقط شناسه دوره به تابع addToCart
      toast('کالا به سبد خرید افزوده شد', {
        className: styled.customToast,
        icon: <i className={`fas fa-check ${styled.customToastIcon}`} />,
        progressClassName: styled.customToastProgressBar,
      });
    };
  return (
   <>
      <Navbar />  
   <img src={courseimg} alt="courseimage" className={styled.courseimg} />
   <h1 className={styled.coursetitle}>{course.title}</h1>
   <p className={styled.coursedescription}>{course.description}</p>

   <div className={styled.vidiowrapper}>
      {vidios.map(vidio => (
      <Vidio key={vidio.id} vidio={vidio} />  
      ))}
   </div>
     <button className={styled.addbutton} onClick={handleAddToCart}>
     
        <p>افزودن به سبد خرید</p>
      </button>
      <ToastContainer />
  <Footer />
    </>

  );
};

export default Course;
