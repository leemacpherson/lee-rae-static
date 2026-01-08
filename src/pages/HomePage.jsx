import { useNavigate } from "react-router-dom";

// components
import Button from "../components/Button";

// pictures
import tico1 from "../assets/tico1.png";
import raetico1 from "../assets/rae-tico1.png";
// import raetico2 from "../assets/rae-tico2.png";

export default function HomePage() {
  const navigate = useNavigate();

  const goToAbout = () => navigate("/about");
  return (
    <>
      <div className="text-center py-12">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
          Welcome to Lee and Rae's page!
        </h2>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
          This page has whatever we feel like putting on it!
        </p>
        <Button onClick={goToAbout}>Learn more about us</Button>
      </div>
      <div>
        <img src={raetico1} alt="rae and tico1"></img>
        <img src={tico1} alt="Tico1" className="h-100 w-90"></img>
        {/* <img src={raetico2} alt="rae and tico2"></img> */}
      </div>
    </>
  );
}
