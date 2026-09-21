import React, { useContext } from "react";
import { PostContextData } from "../context/PostContext";

const Sections = (props) => {
  const data = useContext(PostContextData);

  return (
    <div className="h-170 w-screen bg-amber-300 flex items-center justify-center">
      <h1 className="text-xl">
        All Section {data} 
      </h1>

      {props.children}
    </div>
  );
};

export default Sections;