import { Link, Outlet, useNavigate } from "react-router-dom";
import api from "../api";
import { useContext } from "react";
import { UserContext } from "./context/UserContext";

const App = () => {
  const{user,dispatch}=useContext(UserContext);

  const navigate=useNavigate();
  const logout=async()=>{
    //console.log("Logout is running");
    const res=await api.post("/logout");
    if(res.status==200){
      dispatch({type:'LOGIN'})
      navigate("/signIn")
    }  
  }
  return (
    <>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 w-full h-20 bg-gray-900 text-white z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wide">
            VisionTime - Smart AI Attendance System
          </h1>

          <ul className="flex space-x-8 text-gray-300">
            
            {user&&(
              <>
              <Link to="/">
              <li className="hover:text-white cursor-pointer">Dashboard</li>
            </Link>
            <Link to="/checkIn">
              <li className="hover:text-white cursor-pointer">Check In</li>
            </Link>
            <Link to="/enrollNew">
              <li className="hover:text-white cursor-pointer">Enroll New</li>
            </Link></>
            )}
            {!user&&(
              <>
              <Link to="/signUp">
              <li className="hover:text-white cursor-pointer">Sign Up</li>
            </Link>
            <Link to="/signIn">
              <li className="hover:text-white cursor-pointer">Sign In</li>
            </Link></>
            )}
            {!!user&&(
              <>
              <button className="hover:text-white cursor-pointer" onClick={logout}>Logout</button></>
            )}
            
          </ul>
        </div>
      </nav>

      
      <div className="pt-20 p-6 min-h-screen bg-gray-100">
        <Outlet />
      </div>
    </>
  );
};

export default App;