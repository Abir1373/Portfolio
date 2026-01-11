import React from "react";
import UpperSection from "./upper-section/UpperSection";

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
      {/* min-h minus navbar/footer height if needed */}
      <UpperSection />
    </div>
  );
};

export default Home;
