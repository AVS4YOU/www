import React from "react";
import withI18next from "../components/withI18next";
import VideoEditorSubscription from "../components/video-editor-subscription";
import Text from '../components/text';
import tokens from "../styles/tokens";

const AvsVideoEditorUnlimited = ({ t, pageContext }) => (
  <VideoEditorSubscription
    t={t}
    pageContext={pageContext}
    name="avs-video-editor-unlimited"
    title={t("veUnlimitedMetaTitle")}
    metaDescription={t("veUnlimitedMetaDescription")}
    license={t("License AVS Video Editor Unlimited Subscription")}
    price={t("590")}
    buyHref={t("defaultHrefUnlim")}
    transformationText={t("Rotation, shift, mirror or zoom. Reproduce the entire image or a part of it")}
  >
    <Text align="center" color={tokens.textSlate} className="headerDescriptionTitleAVS" as="h5" fontSize={13}>{t("Purchasing AVS Video Editor unlimited subscription, you acquire full access to the program without any time limitations")} {t("There is no need to renew the subscription")}</Text>
  </VideoEditorSubscription>
);

export default withI18next({ ns: "common" })(AvsVideoEditorUnlimited);
