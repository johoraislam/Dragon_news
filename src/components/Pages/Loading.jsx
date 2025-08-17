import { FaSpinner } from "react-icons/fa";

const Loading = () => {
    return (
        <div className="flex justify-center">
            <FaSpinner className="animate-spin text-4xl text-blue-500" />
        </div>
    );
};

export default Loading;