import React from "react";
import withI18next from "../components/withI18next";
import RegisterPage from "../components/register-page";

const RegisterVc = ({ t, pageContext }) => (
  <RegisterPage
    t={t}
    pageContext={pageContext}
    name="register-vc"
    oneYearButtonId="1year_register-vc"
    refundHref={t("support avs4you com")}
    hasScreenshots
    upsellModalPhoneTop="150px"
  />
);

export default withI18next({ ns: "common" })(RegisterVc);
