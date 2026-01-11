import React from "react";

const PageTitle = ({ pageTitle }) => {
  return (
    <div>
      <h2 className="text-orange-400 text-3xl text-center font-bold mb-5">
        {pageTitle}
      </h2>
    </div>
  );
};
export default PageTitle;
