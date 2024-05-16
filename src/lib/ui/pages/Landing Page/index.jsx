import MainContainer from "../../base/MainContainer";
import Navbar from "../../base/Navbar";
import "./style.scss";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <MainContainer isBlurred={true} />
    </div>
  );
};

export default LandingPage;
