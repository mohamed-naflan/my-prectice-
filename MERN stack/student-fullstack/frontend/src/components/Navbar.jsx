import "./Navbar.css";
import { GraduationCap } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
          <h2 className="logo"> 
            <GraduationCap size={40} />
    STUDENT MANAGEMENT SYSTEM
     </h2>
        </nav>
    );


}
 export default Navbar;