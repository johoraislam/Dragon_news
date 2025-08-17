import { useContext, useState } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../../Provider/AuthProvider";

const Register = () => {
  const { createNewUser, setUser } = useContext(AuthContext);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); 

    const form = new FormData(e.target);
    const name = form.get("name");
    const email = form.get("email");
    const password = form.get("password");

    // console.log({ name, email, password });

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter");
      return;
    }
    if (!/[0-9]/.test(password)) {
      setError("Password must contain at least one number");
      return;
    }
    if (!/[!@#$%^&*]/.test(password)) {
      setError("Password must contain at least one special character (!@#$%^&*)");
      return;
    }

    createNewUser(email, password)
      .then((currentUser) => {
        const user = currentUser.user;
        setUser(user);
      })
      .catch((err) => {
        // console.error(err);
        setError(err.message);
      });
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 p-10 rounded-none">
        <h1 className="text-3xl text-center font-sans font-extralight my-4">
          Register Now
        </h1>

        <form onSubmit={handleSubmit} className="card-body">
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input w-full"
              placeholder="Name"
            />

            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input w-full"
              placeholder="Password"
            />

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>

            {error && (
              <p className="text-red-500 text-sm mt-2">{error}</p>
            )}

            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
        </form>

        <p className="text-center">
          Already have an account?{" "}
          <NavLink
            className={({ isActive }) =>
              isActive ? "text-blue-700" : "text-blue-500 underline"
            }
            to={"/auth/login"}
          >
            Login
          </NavLink>
        </p>
      </div>
    </div>
  );
};

export default Register;
