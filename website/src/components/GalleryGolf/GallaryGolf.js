import React, { useState, useCallback } from "react";
import Gallery from "react-photo-gallery";
import { storage, getDocument } from "../../firebaseProvider";
import Carousel, { Modal, ModalGateway } from "react-images";
//import Carousel from "react-responsive-carousel";

import "./GalleryGolf.css";
import { Spinner } from "../Spinner/Spinner";

const GallaryGolf = ({ collection }) => {
  const [initDataLoading, setInitDataLoading] = useState(false);
  const [images2014, setImages2014] = useState([]);
  const [images2015, setImages2015] = useState([]);
  const [images2016, setImages2016] = useState([]);
  const [images2018, setImages2018] = useState([]);
  const [images2019, setImages2019] = useState([]);
  const [images2021, setImages2021] = useState([]);
  const [images2022, setImages2022] = useState([]);
  const [images2023, setImages2023] = useState([]);
  const [images2024, setImages2024] = useState([]);
  const [images2025, setImages2025] = useState([]);

  const [activeTab, setActiveTab] = useState("2025");

  const loadData = (year, setFunction) => {
    getDocument(collection, year).then((input) => {
      input &&
        input.images &&
        input.images.forEach((element) => {
          storage
            .child(collection)
            .child(year)
            .child(element)
            .getDownloadURL()
            .then((url) => {
              setFunction((prevState) => [
                ...prevState,
                {
                  src: url,
                  width:
                    element.substring(
                      element.length - 8,
                      element.length - 4
                    ) === "vert"
                      ? 0.8
                      : 1.15,
                  height:
                    element.substring(
                      element.length - 8,
                      element.length - 4
                    ) === "vert"
                      ? 1.15
                      : 0.8,
                },
              ]);
            });
        });
    });
  };

  if (!initDataLoading) {
    setInitDataLoading(true);
    loadData("2025", setImages2025);
  }

  const changeTab = (year, loadNewData, setFunction) => {
    setActiveTab(year);
    if (loadNewData) {
      loadData(year, setFunction);
    }
  };

  return (
    <div className="gallery">
      <div className="tab">
        <button
          className={`tab-link ${
            activeTab === "2025" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2025", images2025 ? false : true, setImages2025)
          }
        >
          2025
        </button>
        <button
          className={`tab-link ${
            activeTab === "2024" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2024", images2024 ? false : true, setImages2024)
          }
        >
          2024
        </button>
        <button
          className={`tab-link ${
            activeTab === "2023" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2023", images2023 ? false : true, setImages2023)
          }
        >
          2023
        </button>
        <button
          className={`tab-link ${
            activeTab === "2022" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2022", images2022 ? false : true, setImages2022)
          }
        >
          2022
        </button>
        <button
          className={`tab-link ${
            activeTab === "2021" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2021", !images2021 ? false : true, setImages2021)
          }
        >
          2021
        </button>
        <button
          className={`tab-link ${
            activeTab === "2019" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2019", !images2019 ? false : true, setImages2019)
          }
        >
          2019
        </button>
        <button
          className={`tab-link ${
            activeTab === "2018" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2018", !images2018 ? false : true, setImages2018)
          }
        >
          2018
        </button>
        <button
          className={`tab-link ${
            activeTab === "2016" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2016", !images2016 ? false : true, setImages2016)
          }
        >
          2016
        </button>
        <button
          className={`tab-link ${
            activeTab === "2015" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2015", !images2015 ? false : true, setImages2015)
          }
        >
          2015
        </button>
        <button
          className={`tab-link ${
            activeTab === "2014" ? "tab-link-active" : ""
          }`}
          onClick={() =>
            changeTab("2014", !images2014 ? false : true, setImages2014)
          }
        >
          2014
        </button>
      </div>
      <div className="gallery-show">
        {activeTab === "2025" && (
          <div className="tab-content" key="2025">
            {images2025 ? (
              <PhotoGaleryItem images={images2025} year="2025" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2024" && (
          <div className="tab-content" key="2024">
            {images2024 ? (
              <PhotoGaleryItem images={images2024} year="2024" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2023" && (
          <div className="tab-content" key="2023">
            {images2023 ? (
              <PhotoGaleryItem images={images2023} year="2023" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2022" && (
          <div className="tab-content" key="2022">
            {images2022 ? (
              <PhotoGaleryItem images={images2022} year="2022" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2021" && (
          <div className="tab-content" key="2021">
            {images2021 ? (
              <PhotoGaleryItem images={images2021} year="2021" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2019" && (
          <div className="tab-content" key="2019">
            {images2019 ? (
              <PhotoGaleryItem images={images2019} year="2019" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2018" && (
          <div className="tab-content" key="2018">
            {images2018 ? (
              <PhotoGaleryItem images={images2018} year="2018" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2016" && (
          <div className="tab-content" key="2016">
            {images2016 ? (
              <PhotoGaleryItem images={images2016} year="2016" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2015" && (
          <div className="tab-content" key="2015">
            {images2015 ? (
              <PhotoGaleryItem images={images2015} year="2015" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
        {activeTab === "2014" && (
          <div className="tab-content" key="2014">
            {images2014 ? (
              <PhotoGaleryItem images={images2014} year="2014" />
            ) : (
              <Spinner />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GallaryGolf;

const PhotoGaleryItem = ({ images, year }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [viewerIsOpen, setViewerIsOpen] = useState(false);

  const openLightbox = useCallback((event, { photo, index }) => {
    setCurrentImage(index);
    setViewerIsOpen(true);
  }, []);

  const closeLightbox = () => {
    setCurrentImage(0);
    setViewerIsOpen(false);
  };
  return (
    <div key={images[0] + year}>
      <Gallery photos={images} onClick={openLightbox} />
      <ModalGateway>
        {viewerIsOpen ? (
          <Modal onClose={closeLightbox} allowFullscreen={false}>
            <Carousel
              allowFullscreen={false}
              height={100}
              currentIndex={currentImage}
              views={images.map((x) => ({
                ...x,
                srcset: x.srcSet,
                caption: x.title,
              }))}
            />
          </Modal>
        ) : null}
      </ModalGateway>{" "}
    </div>
  );
};
