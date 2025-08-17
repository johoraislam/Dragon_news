import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";

const SocialLogin = () => {
  return (
    <div className="*:w-full ">
        <button className="btn text-blue-500 border-blue-400 my-2"><FaGoogle /> Login With Google</button>
        <button className="btn"><FaGithub /> Login With Github</button>
    </div>
  )
}

export default SocialLogin