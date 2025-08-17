import logo from "../assets/assets/logo.png";
import moment from "moment";

const Header = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 py-4">
      <div className="logo">
        <img className="w-[300px]" src={logo} alt="" />
      </div>
      <h2 className="text-gray-400 font-sans font-bold">
        Journalism Without Fear Or Favour
      </h2>
      <p>{moment().format("dddd MMMM  Do  YYYY")}</p>
    </div>
  );
};

export default Header;
