import { createContext, useContext, useEffect, useState } from "react"
import { login ,signup} from "../services/api";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export const ElearningWebContext=createContext({});
export const useElearningWebContext=()=>{
    return useContext(ElearningWebContext);
}
export function ElearningWebProvider({children}){

    const navigate=useNavigate();

  
  const [isLogin,setIsLogin]=useState(false);
  const [role,setRole]=useState("");
  const [cart, setCart] = useState([]);
  const [courses, setCourses] = useState([]);
    const handleLogin=(username,password)=>{
        let Role;
        login(username,password).finally((data)=>{
            // let token =data.token;
            let token="abcd1234.efgh5678.ijkl91011";
            localStorage.setItem("token",token);
            setIsLogin(true);
            // let role=data.role;
             Role="user"
            setRole(Role);
            localStorage.setItem("role",Role);
         
    
        })
        if(Role==="admin"){
            navigate("/admindashbord");
        }else{
            navigate("/userdashbord")
        }
    
        
      
    }
    const handleSignup=(name, username, password)=>{
      
        signup(name, username, password).finally((data)=>{
          
         return data;
    
        })
    
        navigate("/login");
      
    }
    const handleLogout=()=>{
        setIsLogin(false);
        navigate("/login");
        localStorage.removeItem('token');
    }
        // افزودن کورس به سبد خرید (بدون تکرار)
        const addToCart = (courseId) => {
          
            const course = courses.find((c) => c.id === Number(courseId));
         
              setCart((prevCart) => [...prevCart, course]);
          
            console.log("این تابع اجرا میشود");
          };
          
    
        // حذف کورس از سبد خرید
        const removeFromCart = (courseId) => {
            setCart((prevCart) => prevCart.filter((c) => c.id !== courseId));
        };

            // تابع شمارش تعداد کورس‌های سبد خرید
         const getCartCount = () => cart.length;
       

    useEffect(()=>{
        let token=localStorage.getItem("token");
        if(token){
            setIsLogin(true);
            
        }
        axios.get("http://localhost:5029/api/Courses")
        .then(response =>{ 
         console.log(response.data.$values)
          setCourses(response.data.$values);
        })
        .catch(error => console.error("Error fetching courses:", error));

    },[])
    return(
        <ElearningWebContext.Provider value={{isLogin,handleLogin,handleLogout,handleSignup,cart, courses, addToCart, removeFromCart,getCartCount}}>
           {children}
        </ElearningWebContext.Provider>
    )
}