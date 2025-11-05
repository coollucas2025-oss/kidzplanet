import React, { useState } from "react";

import withFirebaseAuth from "react-with-firebase-auth";
import { firebaseAppAuth, getSortedData } from "../../firebaseProvider";
import "./News.css";

import ArticleGrid from "../../components/Article/ArticleGrid";
import ArticleCreate from "../../components/Article/ArticleCreate";
import { Title } from "../../components/Title/Title";

const News = ({ user }) => {
  const [data, setData] = useState();
  const loadData = () => {
    getSortedData("news").then((input) => setData(input));
  };

  if (!data) {
    loadData();
  }

  const getNewsView = () => {
    if (data) {
      return (
        <div id="news">
          {user && (
            <div>
              <Title text="News hinzufügen" />
              <div className="news-create">
                <div className="news-create-article">
                  <ArticleCreate
                    collection="news"
                    onSave={loadData}
                    order={data.length + 1}
                  />
                </div>
                <div className="news-create-facebook">facebook</div>
                <div className="news-create-twitter">twitter</div>
              </div>
            </div>
          )}
          <div>
            <Title text={user ? "News bearbeiten" : "News"} />
            <ArticleGrid
              user={user}
              data={data}
              collection="news"
              editable={true}
              numPerRow={3}
              reloadData={loadData}
              expandable={true}
            />
          </div>
        </div>
      );
    } else {
      return <div>no data</div>;
    }
  };

  return getNewsView();
};

export default withFirebaseAuth({
  firebaseAppAuth,
})(News);
