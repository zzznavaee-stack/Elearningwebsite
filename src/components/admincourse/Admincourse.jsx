import React from 'react'
import styled from './admincourse.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faEdit, faPlus } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';


function Admincourse(props) {
    const { course, onDelete } = props;
    const navigate=useNavigate();
  return (
   <>
    <div className={styled.wrapper}>
        <h2 className={styled.title}>{props.course.title}</h2>

        <div className={styled.buttongroup}>
      
      <button className={styled.editbutton}  >
      <FontAwesomeIcon icon={faEdit} style={{ color: '#4D96FF', fontSize: '28px' }} onClick={()=>{navigate(`/edit-course/${course.id}`)}}/>
      </button>
      <button className={styled.trashbutton} onClick={() => onDelete(course.id)} >
      <FontAwesomeIcon icon={faTrash} style={{ color: '#fd7272', fontSize: '28px' }} />
     </button>
   
        </div>
    </div>
 
   </>
  )
}

export default Admincourse