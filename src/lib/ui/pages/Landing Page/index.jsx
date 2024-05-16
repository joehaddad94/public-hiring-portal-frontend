import FiltersContainer from "../../base/FiltersContainer";
import Navbar from "../../base/Navbar";
import "./style.scss";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <div className="hiring-portal-container">
        <div className="hiring-portal-wrapper">
          <FiltersContainer isBlurred={true} />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
