import { Route, Routes } from "react-router-dom";
import LandingPage from "./lib/ui/pages/Landing Page";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<LandingPage />} />
      </Routes>
    </div>
  );
}

export default App;
