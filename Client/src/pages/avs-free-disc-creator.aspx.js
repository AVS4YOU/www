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

class avsFreeDiscCreator extends React.PureComponent {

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
                title={this.props.t("AVS Free Disc Creator is a free CD DVD burning software")}
                metaDescription={this.props.t("Copy DVD with AVS Free Disc Creator software Write DVD CD Blu-ray data discs Download free DVD Blu-ray burning software")}
                metaKeywords={this.props.t("copy dvd, Free Disc Creator, blu-ray")}
            >
                <ProductPagesWrapper imageName="aquamarine_background_main.jpg">
                    <ProductHeader
                        t={this.props.t}
                        flag={<Text as="span" className="flagBackground header">{this.props.t("Free")}<div></div></Text>}
                        title={this.props.t("Free AVS Disc Creator")}
                        description={this.props.t("Burn audio, video, images easily with Free AVS Disc Creator")}
                        backgroundImage="aquamarine_background_main.png"
                        image="disc_creator_header.png"
                        downloadHref="https://downloads.avs4you.com/distributives/AVSDiscCreator.exe"
                        downloadId="download-now1_avs-free-disc-creator"
                        windows="Windows 11/10/8/7/Vista/XP"
                    />
                    <ScrollLinks t={this.props.t} page="avs-free-disc-creator"/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={true}
                            imageName="disc_creator_slide1.png"
                            headerText={this.props.t("Burn video discs")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Burn video files available on HDD directly jn a DVD disk DVD R, DVD RW, DVD RAM, DoubleDual Layer DVD, etc")}</Text>
                            <Text className="ListItem">{this.props.t("Write your data onto Blu-ray discs")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Store your data in the highest quality with the BD data capacity of 25 or 50 GB per disc")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Make an exact copy of the source disk in one click")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName="disc_creator_slide2.png"
                            headerText={this.props.t("Burn audio and data discs")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Write your audio onto CD (CD-R, CD-RW) discs")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Create audio discs in MP3 and WMA audio formats")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Burn data discs with files of any type documents txt, html, doc, odt, etc, audio files mp3, wma, wav, etc, video files avi, mov, mpeg, etc, image files png, png, gif, etc")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName="disc_creator_slide3.png"
                            headerText={this.props.t("Make ISO image")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Create an image of your personal video and save it on PC")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Make an ISO image directly from a disc or HDD")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Edit, delete or add new files to the ready disc images")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName="disc_creator_slide4.png"
                            headerText={this.props.t("Create boot discs")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Create boot CD/DVD discs and make a copy of your software to load and run an operating system or utility programs in case of emergency")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Burn video files available on HDD directly on to a disc")}</Text>
                        </ContentRowItem>

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen reviews={freeProgramReviews} />
                        <TrustpilotButton t={this.props.t} id="review_avs-free-disc-creator"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader"
                          as="h2">{this.props.t("Free AVS Disc Creator")}</Text>
                    <ScreenshotsCarousel
                        imageNames={["disc_creator_slide1.png", "disc_creator_slide2.png", "disc_creator_slide3.png", "disc_creator_slide4.png"]}
                        imageNamesPopup={["disc_creator_slide1_2x.png", "disc_creator_slide2_2x.png", "disc_creator_slide3_2x.png", "disc_creator_slide4_2x.png"]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size="114.06 MB"
                            version="6.3.4.568"
                            platforms="Windows 11, 10, 8.1, 8, 7, Vista, XP"
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-free-disc-creator"
                            href="https://downloads.avs4you.com/distributives/AVSDiscCreator.exe"
                            licenseId="license-agreement_avs-free-disc-creator"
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
                        warningEnd="."
                    />
                </ProductPagesWrapper>
            </Layout>
        );
    }
};
export default withI18next({ns: "common"})(avsFreeDiscCreator);
