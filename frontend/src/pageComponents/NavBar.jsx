import "./NavBar.css"
import { Link } from "react-router-dom";
import { AiFillMessage } from "react-icons/ai";
import { IoHomeSharp } from "react-icons/io5";
import { IoNotifications } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";


function NavBar() {
    return (<>
     <section className="navBar" style={{display:"flex",justifyContent:"space-around",alignItems:"center",paddingTop:"7px",textAlign:"center"}}>

    <Link to="/user/home/message"><AiFillMessage style={{fontSize:"35px",color:"black"}}></AiFillMessage></Link>

    <Link to="/user/home/chats"><IoHomeSharp style={{fontSize:"35px",color:"black"}}></IoHomeSharp></Link>

  

    <Link to="/user/home/questions" style={{fontSize:"35px",color:"black"}}><FaSearch></FaSearch></Link>

     </section>
    </>)
}

export default NavBar;