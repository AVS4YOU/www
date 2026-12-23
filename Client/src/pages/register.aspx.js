import React from "react";
import withI18next from "../components/withI18next";
import RegisterPage from "../components/register-page";

const Register = ({ t, pageContext }) => (
  <RegisterPage
    t={t}
    pageContext={pageContext}
    name="register"
    oneYearButtonId="1year_button"
    refundHref={t("register-support-avs4you-refund")}
    saleTextSign={t("saleTextSign")}
    hasFrenchPrices
  />
);

export default withI18next({ ns: "common" })(Register);
