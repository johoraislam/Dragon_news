import { useContext, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../../Provider/AuthProvider";

const Login = () => {
  const {loginUser,setUser} = useContext(AuthContext);
  const [error , setError] = useState({})
  const location = useLocation()
  // console.log(location)
  const navigate = useNavigate();

  const handleSubmit =(e)=>{
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    // console.log(email,password)

    loginUser(email,password)
    .then((currentUser)=>{
      const user = currentUser.user;
      setUser(user)
      navigate(location?.state? location.state:"/")
    })
    .catch((err)=>{
      setError({...error, login:err.code})
    })
  }
 
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 p-10 rounded-none">
        <h1 className="text-3xl text-center font-sans font-extralight my-4">
            Login your account
          </h1>
        <form onSubmit={handleSubmit} className="card-body">
          
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input name="email" type="email" className="input w-full" placeholder="Email" />
            <label className="label">Password</label>
            <input
            name="password"
              type="password"
              className="input w-full"
              placeholder="Password"
            />
            {
              error.login && (
                <label className="label text-red-800">
                  {error.login}
                </label>
              )
            }
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </form>
        <p className="text-center">Don't Have an account? <NavLink className={({ isActive }) => isActive ? "text-blue-700" : "text-blue-500 underline"} to={'/auth/register'}> Register</NavLink></p>
      </div>
    </div>
  );
};

export default Login;
