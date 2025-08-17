import { NavLink } from "react-router"
import userLogo from "../assets/assets/user.png"
import { useContext } from "react"
import { AuthContext } from "../Provider/AuthProvider"

const Navbar = () => {
  const { user,logOut} = useContext(AuthContext);
  return (
    <div className="flex justify-between items-center">
      <div>{user && user.email}</div>
      <div className="nav flex list-none gap-6">
        <li> <NavLink to={'/'}>Home</NavLink></li>
        <li> <NavLink to={'/about'}>About</NavLink></li>
        <li> <NavLink to={'/carrer'}>Carrer</NavLink></li>
      </div>
      <div className="login flex justify-center items-center gap-1">
        <img src={userLogo} alt="" />
        {
        
          user && user.email?(
            <button onClick={logOut} className="bg-gray-600 px-6 py-2 text-white font-sans font-semibold">Logout</button>
          ):(<NavLink to={'/auth/login'} className="bg-gray-600 px-6 py-2 text-white font-sans font-semibold">Login</NavLink> )
        }
      </div>
    </div>
  )
}

export default Navbar