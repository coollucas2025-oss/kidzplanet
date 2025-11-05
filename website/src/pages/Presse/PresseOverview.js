import React, { useState } from "react";
import { getSortedData } from "../../firebaseProvider";

import "./Presse.css";

import ArticleGrid from "../../components/Article/ArticleGrid";
import { Title } from "../../components/Title/Title";

const PresseOverview = ({ user }) => {
  const [data, setData] = useState();
  const loadData = () => {
    getSortedData("presse").then((input) => setData(input));
  };

  if (!data) {
    loadData();
  }

  return (
    <div id="presse-overview">
      <Title text="Presse Artikel" pageLink="./presse" />
      <ArticleGrid
        user={user}
        data={data && data.slice(0, 4)}
        collection="presse"
        editable={true}
        numPerRow={3}
        reloadData={loadData}
        expandable={true}
      />
    </div>
  );
};

export default PresseOverview;
