import styled from "./navbar.module.css"
import Buttoncomponent from "../buttoncomponent/Buttoncomponent";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { Link } from "react-router-dom";
import { useElearningWebContext } from "../../context/ElearningWebContext";

function Navbar(){
  const navigate = useNavigate();
  const {getCartCount}=useElearningWebContext();
  const cartItemCount = getCartCount();
    return(
      <div className={styled.navbar}>
      <div>       <Buttoncomponent
      text="ثبت‌ نام"
      onClick={()=>navigate("/signup")}
      variant="signupButton"
    />
      <Buttoncomponent
        text="ورود"
        onClick={() => navigate("/login")}
        variant="loginbutton"
      />
      </div>
      <div className={styled.leftbox}>
      <img className={styled.logo}src={logo} alt="Logo" />
      <Link  className={styled.link} to="/shopping-cart">
      <div className={styled.iconcontainar} >
         <FontAwesomeIcon icon={faCartShopping}   className={styled.icon}/>
         <span className={styled.number}>{cartItemCount}</span>
      </div>
      </Link>
   
     
   </div>

      </div>
     
    );
  }

  export default Navbar;