import styled from "./course.module.css"
import courseimg from "../../assets/images/courseimg.png"
import {Link} from "react-router-dom"
const Course = (props) => {
  const path= `/course/${props.course.id}`;
    return (
      <div className={styled.courseCardContainer}>
        {/* Course Image */}
        <div className={styled.courseImage}>
          <img
            src={courseimg}
            alt="Course Thumbnail"
            className={styled.courseImageImg}
          />
          <span className={styled.courseBadge}>Bestseller</span>
        </div>
  
        {/* Course Details */}
        <div className={styled.courseDetails}>
          {/* Title */}
          <h3 className={styled.courseTitle}>{props.course.title }</h3>
  
          {/* Description */}
          <p className={styled.courseDescription}>
          {props.course.description}
          </p>
  
          {/* Price */}
          <div className={styled.coursePriceContainer}>
            <span className={styled.coursePrice}>{props.course.price} تومان</span>
            <Link to={path}>
            <button className={styled.courseButton}>مشاهده دوره</button>
            </Link>
           
      
          
          </div>
        </div>
      </div>
    );
  };
export default Course;