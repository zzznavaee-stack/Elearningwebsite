import styled from "./buttoncomponent.module.css"

const Buttoncomponent = ({ text, onClick, variant }) => {
    return (
      <button 
        onClick={onClick} 
        className={styled[variant]} // استفاده از کلاس CSS با نام متغیر variant
      >
        {text}
      </button>
    );
  };


export default Buttoncomponent;