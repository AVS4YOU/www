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

class avsFreeRegistryCleaner extends React.PureComponent {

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

        return (<Layout
            getDevice={this.getDevice}
            pageContext={this.props.pageContext}
            t={this.props.t}
            title={this.props.t("Repair Windows registry with AVS Free Registry Cleaner")}
            metaDescription={this.props.t("Scan your pc registry automatically, repair registry errors effectively Improve your computer performance easily with AVS Free Registry Cleaner")}
            metaKeywords={this.props.t("Registry Cleaner, free registry cleaner,best registry cleaner, AVS Registry Cleaner, optimize your computer, computer performance")}
        >
            <ProductPagesWrapper>
                <ProductHeader
                    t={this.props.t}
                    flag={<Text as="span" className="flagBackground header">{this.props.t("Free")}<div></div></Text>}
                    title={this.props.t("Free AVS Registry Cleaner")}
                    description={this.props.t("Make your PC operate clean and fast with Free AVS Registry Cleaner")}
                    backgroundImage="aquamarine_background_main.jpg"
                    image="registry_cleaner_header.png"
                    downloadHref="https://downloads.avs4you.com/distributives/AVSRegistryCleaner.exe"
                    downloadId="download-now1_avs-free-registry-cleaner"
                    windows="Windows 11/10/8/7/Vista/XP"
                />
                <ScrollLinks t={this.props.t} page="avs-free-registry-cleaner"/>

                <PageContentWrapper>
                    <ContentRowItem
                        id="overview"
                        imgLeft={true}
                        imageName="registry_cleaner_slide2.png"
                        headerText={this.props.t("Clean and fix windows registry")}
                    >
                        <Text
                            className="ListItem">{this.props.t("Scan different registry categories like uninstalled entries, shared DLL's, COM/ActiveX and file extensions")}</Text>
                        <Text
                            className="ListItem">{this.props.t("Clean out temporary Internet files, corrupted applications, and trash files")}</Text>
                    </ContentRowItem>

                    <ContentRowItem
                        imgLeft={false}
                        imageName="registry_cleaner_slide3.png"
                        headerText={this.props.t("Secure your PC")}
                    >
                        <Text className="ListItem">{this.props.t("Backup the files for maximum safety")}</Text>
                        <Text
                            className="ListItem">{this.props.t("Schedule time and select file categories for scanning")}</Text>
                        <Text className="ListItem">{this.props.t("Save all crucial registry entries")}</Text>
                    </ContentRowItem>

                    <ContentRowItem
                        imgLeft={true}
                        imageName="registry_cleaner_slide4.png"
                        headerText={this.props.t("Strong program compatibility")}
                    >
                        <Text
                            className="ListItem">{this.props.t("AVS Registry Cleaner is compatible with office-, graphics-, anti-virus- and other software installed on your PC")}</Text>
                        <Text
                            className="ListItem">{this.props.t("AVS Registry Cleaner runs under the latest version of Microsoft Windows 10881 including 64bit version")}</Text>
                    </ContentRowItem>

                </PageContentWrapper>
                <div id="reviews" className="backgroundWrapper">
                    <ReviewScreen reviews={freeProgramReviews} />
                    <TrustpilotButton t={this.props.t} id="review_avs-free-registry-cleaner"/>
                </div>
                <Text id="screenshotsCarousel" className="carouselHeader"
                      as="h2">{this.props.t("Free AVS Registry Cleaner")}</Text>
                <ScreenshotsCarousel
                    imageNames={["registry_cleaner_slide1.png", "registry_cleaner_slide2.png", "registry_cleaner_slide3.png", "registry_cleaner_slide4.png"]}
                    imageNamesPopup={["registry_cleaner_slide1.png", "registry_cleaner_slide2.png", "registry_cleaner_slide3.png", "registry_cleaner_slide4.png"]}
                    altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4"]}

                />
                <PageContentWrapper>
                    <DownloadInfo
                        t={this.props.t}
                        size="9.22 MB"
                        version="4.2.2.295"
                        platforms="Windows 11, 10, 8.1, 8, 7, Vista, XP"
                    />
                    <ProductDownloadButton
                        t={this.props.t}
                        id="download-now2_avs-free-registry-cleaner"
                        href="https://downloads.avs4you.com/distributives/AVSRegistryCleaner.exe"
                        licenseId="license-agreement_avs-free-registry-cleaner"
                    />
                </PageContentWrapper>
                <TechnicalSpecification
                    t={this.props.t}
                    minimum={[
                        [this.props.t("Processor"), this.props.t("AMD Intel Core 2 Duo compatible at 3 GHz or higher")],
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
        </Layout>);
    }
};
export default withI18next({ns: "common"})(avsFreeRegistryCleaner);
