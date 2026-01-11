import React from "react";

const ProjectInfo = ({ project_title, project_desc }) => {
  return (
    <div className="flex-col">
      <h2 className="text-2xl font-bold text-orange-400 mb-4">
        {project_title}
      </h2>
      <p className="text-gray-400 leading-relaxed mb-6">{project_desc}</p>
    </div>
  );
};

export default ProjectInfo;
