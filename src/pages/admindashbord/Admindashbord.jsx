import React from 'react'
import { useEffect,useState } from 'react';
import axios   from 'axios';
import Admincourse from '../../components/admincourse/Admincourse';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faEdit, faPlus } from '@fortawesome/free-solid-svg-icons';
import styled from "./admindashbord.module.css"
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';

function Admindashbord() {
  const navigate=useNavigate();

    const [course, setCourse] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:5029/api/Courses")
          .then(response =>{ 
          
            setCourse(response.data.$values);
            console.log(response.data.$values);
          })
          .catch(error => console.error("Error fetching courses:", error));
      }, []);
       // متد حذف دوره
  const handleDelete = (courseId) => {
    axios.delete(`http://localhost:5029/api/Courses/${courseId}`)
      .then(response => {
        // پس از موفقیت‌آمیز بودن حذف، دوره از state حذف می‌شود
        setCourse(course.filter(c => c.id !== courseId));
      })
      .catch(error => console.error("Error deleting course:", error));
  };
  return (
    <>
    <Navbar/>
     {course.map(course => (
      <Admincourse key={course.id} course={course} onDelete={handleDelete} />  
      ))}

         <button className={styled.addbutton} onClick={()=>{navigate('/addcourse')}}>
        <FontAwesomeIcon icon={faPlus} style={{ color: '#fff', fontSize: '28px' }} />
      </button>
      <Footer/>
    </>
   
  )
}

export default Admindashbord