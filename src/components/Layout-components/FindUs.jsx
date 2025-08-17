import { BsTwitter } from "react-icons/bs";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="text-xl font-sans font-semibold mb-2">Find Us On</h2>
      <div className="join flex join-vertical *:bg-base-100">
        <button className="btn join-item justify-start"> <span className="text-blue-800"><FaFacebook></FaFacebook></span> Facebook</button>
        <button className="btn join-item justify-start"><span className="text-sky-600"><BsTwitter></BsTwitter></span> Twitter </button>
        <button className="btn join-item justify-start "> <span className="text-orange-400"><FaInstagram></FaInstagram></span> Intagram</button>
      </div>
    </div>
  );
};

export default FindUs;