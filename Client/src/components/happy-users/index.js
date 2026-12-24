import React from "react";
import PropTypes from "prop-types";

import Star from "../../images/main-page/icons/star.svg";

// The rating and one customer's quote of the landing pages. "starsClass" is the class of the page's
// SCSS file that places the stars; "usersText" goes after the number of users.
const HappyUsers = ({ t, starsClass, usersText }) => (
  <>
    <div className="vel_happy_users">
      <div className={starsClass}>
        <div className="imgWrapper">
          <img src={Star} alt="star"/>
          <img src={Star} alt="star"/>
          <img src={Star} alt="star"/>
          <img src={Star} alt="star"/>
          <img src={Star} alt="star"/>
        </div>
      </div>
      <div className="vel_users">{t("Over")} <b>50,000,000</b> {usersText}</div>
      <div className="vel_button">
        <div className="velb_button"><span id="reviewsNumber">659475</span> {t("Reviews")}</div>
      </div>
    </div>
    <div className="vel_quote">
      <blockquote>
        {t("I've been using AVS Video Editor for more than 10 years and it is an excellent product in my opinion")}
        <div className="quote_user">{t("William Holmes")}</div>
      </blockquote>
    </div>
  </>
);

HappyUsers.propTypes = {
  t: PropTypes.func.isRequired,
  starsClass: PropTypes.string.isRequired,
  usersText: PropTypes.string.isRequired,
};

export default HappyUsers;
