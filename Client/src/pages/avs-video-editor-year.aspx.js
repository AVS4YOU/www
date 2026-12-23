import React from "react";
import withI18next from "../components/withI18next";
import VideoEditorSubscription from "../components/video-editor-subscription";
import Text from '../components/text';
import tokens from "../styles/tokens";

const AvsVideoEditorYear = ({ t, pageContext }) => (
  <VideoEditorSubscription
    t={t}
    pageContext={pageContext}
    name="avs-video-editor-year"
    title={t("veYearMetaTitle")}
    metaDescription={t("veYearMetaDescription")}
    license={t("License AVS Video Editor 1 Year Subscription")}
    price={t("$39/00")}
    buyHref={t("defaultHrefOneYear")}
    transformationText={t("Rotation, shift, mirror or zoom Reproduce the entire image or a part of it")}
  >
    <Text align="center" color={tokens.textSlate} className="headerDescriptionAVS35" as="h5" fontSize={13}>{t("Purchasing AVS Video Editor 1 year subscription, you acquire full access to the program during 1 year")}</Text>
    <Text align="center" color={tokens.textSlate} className="headerDescriptionTitleAVS" as="h5" fontSize={13}>{t("At the end of your 1 year subscription, your subscription auto-renews on an annual basis and you will incur the cost for the subscription until you explicitly cancel your subscription by logging into My account and clicking Cancel Subscription in your account settings")}</Text>
  </VideoEditorSubscription>
);

export default withI18next({ ns: "common" })(AvsVideoEditorYear);
