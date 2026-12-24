import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import { freeProgramReviews } from '../components/review-screen/reviews';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";

class avsFreePhotoEditor extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            device: "",
        };

        this.getDevice = this.getDevice.bind(this);
    }

    getDevice(device) {
        this.setState({device: device});
    }

    render() {

        return (
            <Layout
                getDevice={this.getDevice}
                pageContext={this.props.pageContext}
                t={this.props.t}
                title={this.props.t("AVS Free Photo Editor is a free photo editing software")}
                metaDescription={this.props.t("Edit JPEG, JPG, PNG, GIF, BMP, TIFF for free with AVS Free Photo Editor Rotate & crop image files, remove red eye effect, adjust colour and tints, add effects")}
                metaKeywords={this.props.t("photo editor,free photo editor,picture editor, photo editing software, edit photos, picture editing")}
            >
                <ProductPagesWrapper>
                    <ProductHeader
                        t={this.props.t}
                        flag={<Text as="span" className="flagBackground header">{this.props.t("Free")}<div></div></Text>}
                        title={this.props.t("Free AVS Photo Editor")}
                        description={this.props.t("Make your photos look stylish with Free AVS Photo Editor")}
                        backgroundImage="purple_background_main.jpg"
                        image="photo_editor_header.png"
                        downloadHref="https://downloads.avs4you.com/distributives/AVSPhotoEditor.exe"
                        downloadId="download-now1_avs-free-photo-editor"
                        windows="Windows 11/10/8/7/Vista/XP"
                    />
                    <ScrollLinks t={this.props.t} page="avs-free-photo-editor"/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={true}
                            imageName="photo_editor_slide2.png"
                            headerText={this.props.t("Edit and improve photos like a pro")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Rotate, crop pictures without quality loss")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Play with colors, shades and tints to completely change picture style")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Remove red eye effect, adjust color balance, brightness, contrast and saturation")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Amend object shapes and improve tiny imperfections in pictures")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName="photo_editor_slide3.png"
                            headerText={this.props.t("Apply an array of effects")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Apply pre-made templates to make your pictures look like old, faded photographs")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Create ascetic monochrome picture and get black-and-white images")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Add a watermark to your photos and protect your copyrights")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName="photo_editor_slide4.png"
                            headerText={this.props.t("Work with various formats")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Edit photos to all key formats JPEG, JPG, BMP, PNG, GIF, etc")}
                                <a id="see-full-list_avs-free-photo-editor" href="https://onlinehelp.avs4you.com/avs-photo-editor/working/addingpreviewing/supportedformats.aspx"
                                   target="_blank"
                                   rel="noreferrer noopener">{this.props.t("See a full list of supported image formats")}</a></Text>
                            <Text
                                className="ListItem">{this.props.t("Make an ISO image directly from a disc or HDD")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Edit, delete or add new files to the ready disc images")}</Text>
                        </ContentRowItem>

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen reviews={freeProgramReviews} />
                        <TrustpilotButton t={this.props.t} id="review_avs-free-photo-editor"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader"
                          as="h2">{this.props.t("Free AVS Photo Editor")}</Text>
                    <ScreenshotsCarousel
                        imageNames={["photo_editor_slide1.png", "photo_editor_slide2.png", "photo_editor_slide3.png", "photo_editor_slide4.png"]}
                        imageNamesPopup={["photo_editor_slide1.png", "photo_editor_slide2_2x.png", "photo_editor_slide3_2x.png", "photo_editor_slide4_2x.png"]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size="26.24 MB"
                            version="3.3.4.175"
                            platforms="Windows 11, 10, 8.1, 8, 7, Vista, XP"
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-free-photo-editor"
                            href="https://downloads.avs4you.com/distributives/AVSPhotoEditor.exe"
                            licenseId="license-agreement_avs-free-photo-editor"
                        />
                    </PageContentWrapper>
                    <TechnicalSpecification
                        t={this.props.t}
                        minimum={[
                            [this.props.t("Processor"), this.props.t("AMD / Intel Core 2 Duo compatible at 3 GHz or higher")],
                            [this.props.t("RAM"), this.props.t("2 GB or higher")],
                            [this.props.t("Sound"), this.props.t("Windows compatible sound card")],
                            [this.props.t("Display"), this.props.t("32-bit color depth")],
                            [this.props.t("CD recorder"), this.props.t("32-bit color depth")],
                            [this.props.t("DVD recorder"), this.props.t("for importing from DVD and creating Video DVD")],
                            [this.props.t("Video capture device"), this.props.t("required for capturing")],
                            [this.props.t("Windows Media Player"), this.props.t("11 or higher for WMV video playback")],
                            [this.props.t("DirectX"), this.props.t("Microsoft DirectX 90c or later")],
                        ]}
                        recommended={[
                            [this.props.t("Operating system"), this.props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                            [this.props.t("Processor"), this.props.t("AMD Intel Core 2 Quad compatible at 24 GHz or higher")],
                            [this.props.t("RAM"), this.props.t("2 GB or higher")],
                            [this.props.t("Video"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible video card")],
                            [this.props.t("Sound"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible sound card")],
                        ]}
                    />
                </ProductPagesWrapper>
            </Layout>
        );
    }
};
export default withI18next({ns: "common"})(avsFreePhotoEditor);
