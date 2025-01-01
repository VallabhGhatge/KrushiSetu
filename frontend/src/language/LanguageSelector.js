import React from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import "./LanguageSelector.css";

const LanguageSelector = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    navigate("/signup");
  };

  return (
    <div className="language-selector-container">
      <div className="language-selector-card">
        <h2 className="language-selector-title">
          <span className="language-option" style={{ marginRight: "4px" }}>
            Select Language /
          </span>
          <span className="language-option" style={{ marginRight: "4px" }}>
            भाषा चुनें /
          </span>
          <span className="language-option" style={{ marginRight: "4px" }}>
            भाषा निवडा
          </span>
        </h2>
        <div className="language-buttons">
          <button
            className="language-button english"
            onClick={() => changeLanguage("en")}
          >
            {t("english")}
          </button>
          <button
            className="language-button hindi"
            style={{ backgroundColor: "#b73d2a" }}
            onClick={() => changeLanguage("hin")}
          >
            {t("हिन्दी")}
          </button>

          <button
            className="language-button marathi"
            style={{ backgroundColor: "#ff95b0" }}
            onClick={() => changeLanguage("mar")}
          >
            {t("मराठी")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSelector;
