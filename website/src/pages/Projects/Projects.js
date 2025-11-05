import React, { useState } from "react";
import { useTranslation } from "react-i18next";

import withFirebaseAuth from "react-with-firebase-auth";
import { firebaseAppAuth, getSortedData } from "../../firebaseProvider";
import "./Projects.css";

import { Footer } from "../../components/Footer/Footer";
import { Title } from "../../components/Title/Title";
import ArticleGrid from "../../components/Article/ArticleGrid";

const Projects = ({ user }) => {
  const { t } = useTranslation();

  const [data, setData] = useState();
  const loadData = () => {
    getSortedData("projects").then((input) => setData(input));
  };

  if (!data) {
    loadData();
  }

  return (
    <div id="projects">
      <Title text={t("general.projectsAndEngagements")} />
      <div className="projects-content">
        <ArticleGrid
          user={user}
          data={data}
          collection="projects"
          editable={true}
          numPerRow={2}
          reloadData={loadData}
          expandable={false}
        />
      </div>
      <Footer />
    </div>
  );
};

export default withFirebaseAuth({
  firebaseAppAuth,
})(Projects);
