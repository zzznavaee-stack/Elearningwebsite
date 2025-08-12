
import "./index.css"
import {BrowserRouter,Route,Routes} from "react-router-dom"
import Home from "./pages/home/Home"
import Signup from "./pages/signup/Signup"
import Login from "./pages/login/Login"
import { ElearningWebProvider } from "./context/ElearningWebContext"
import UserDashbord from "./userdashbord/UserDashbord"
import Admindashbord from "./pages/admindashbord/Admindashbord"
import Course from "../src/pages/course/Course"
import Addcourse from "./pages/addcourse/Addcourse"
import EditCourse from "./pages/editcourse/EditCourse"
import ShoppingCart from "./pages/shoppingcart/ShoppingCart"
import SalesPieChart from "./pages/salespiechart/SalesPieChart"


function App() {
 
 return(

<BrowserRouter>
<ElearningWebProvider>
     <Routes>
        <Route path="/admindashbord" element={<Admindashbord/>}/>
        <Route path="/userdashbord" element={<UserDashbord/>}/>
        <Route path="/addcourse" element={<Addcourse/>}/>
        <Route path="/edit-course/:id" element={<EditCourse/>} />
        <Route path="/shopping-cart" element={<ShoppingCart/>} />
        <Route path="/salespiechart" element={<SalesPieChart/>} />
        <Route path="/" element={<Home/>}/>
        <Route path="/course/:id" element={<Course/>}/>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup/>}/>
    </Routes>
    </ElearningWebProvider>
  </BrowserRouter>


     

 
)

}


export default App;
