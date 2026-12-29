import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import Layout from "../components/layout";
import ProductPagesWrapper from '../components/product-pages-wrapper';
import NextLink from 'next/link';
import Form from '../components/form-giveaway';
import ImageGQL from '../components/image-gql';
import styles from "./avs-video-remaker-giveaway.module.scss";

class avsVideoRemakerGiveaway extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      device: "",
    };

    this.getDevice = this.getDevice.bind(this);

  }

  getDevice(device) {
    this.setState({ device: device });
  }

  render() { 

    return (
      <Layout
        headerIsDisabled={true}
        getDevice={this.getDevice}
        pageContext={this.props.pageContext}
        t={this.props.t}
        title={this.props.t("AVS Video ReMaker - cut out the scenes without reconverting video files")}
        metaDescription={this.props.t("AVS Video ReMaker Cut out the scenes and remove commercials without reconverting video files")}
       >
        <div className={styles.video}>
          <ProductPagesWrapper>
            <div className="headerBackground">
            <NextLink id="home_avs-video-remaker-giveaway" className="avs-logo" href="/" prefetch={false}></NextLink>
            <div className="headerMobile">
                    <Text className="headerText" color="#181C47" fontSize={54} fontWeight={900}>AVS Video ReMaker</Text>
                    <Text className="headerTextLine" color="#181C47" fontSize={54} fontWeight={900}>Giveaway</Text>
              </div>
              <div className="headerContent">
                  <Form
                    nameAuthor={this.props.t("Name")}
                    emailAddressText={this.props.t("Email address")}
                    buttonTextSend={this.props.t("Get Free License")}
                    buttonTextSendId="get-free-license_avs-video-remaker-giveaway"
                    sendErrorText={this.props.t("formSendError")}
                  />
                  
              </div> 
              <div className="imageBackground">
                  <div className="headerRight">
                    <Text className="headerText" color="#181C47" fontSize={54} fontWeight={900}>AVS Video ReMaker</Text>
                    <Text className="headerTextLine" color="#181C47" fontSize={54} fontWeight={900}>Giveaway</Text>
                </div>
              <ImageGQL className="bgImageGiveaway" imageName="background-giveaway.webp"/>
                </div>
            </div>
          </ProductPagesWrapper>
        </div>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(avsVideoRemakerGiveaway);
