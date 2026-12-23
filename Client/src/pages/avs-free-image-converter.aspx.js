import React from "react";
import { Trans } from "react-i18next";
import withI18next from "../components/withI18next";
import FreeFlag from '../components/free-flag';
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import {AVSImageConverter, shortVersion} from '../../static/products-info';
import {getDownloadLinks} from '../components/download-links';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";

class avsFreeImageConverter extends React.PureComponent {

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
                title={this.props.t("AVS Free Image Converter is a reliable tool to resize images and to convert JPEG JPG PNG CR2 PDF")}
                metaDescription={this.props.t("Convert image files to JPEG, JPG, PNG, CR2, PDF for free with Free AVS Image Converter Resize photos,rotate, adjust color and contrast, apply photo effects")}
                metaKeywords={this.props.t("Free image converter, picture converter, avs image converter, avs photo converter, image converter, image size converter, image converter download, batch image converter, image converter to png, image converter to pdf, image conversion software, image conversion tool, image converting, convert picture format, convert picture to pdf, convert picture to text, convert picture to jpg, convert image, convert image to pdf, convert image to jpeg, convert image to png, convert image size, convert photo, change image size, image size reducer, image resize")}
            >
                <ProductPagesWrapper imageName="purple_background_main.jpg">
                    <ProductHeader
                        t={this.props.t}
                        flag={<FreeFlag>{this.props.t("Free")}</FreeFlag>}
                        title={this.props.t("Free AVS Image Converter")}
                        description={this.props.t("Compress resize and convert images to JPEG and other key formats")}
                        backgroundImage="purple_background_main.png"
                        image={this.props.t("image converter header png")}
                        imageStyle={{maxWidth: "1564px", maxHeight: "473px"}}
                        downloadHref="https://downloads.avs4you.com/distributives/AVSImageConverter_x64.exe"
                        downloadId="download-now1_avs-free-image-converter"
                    />
                    <ScrollLinks t={this.props.t} page="avs-free-image-converter" reviewsDuration={1000}/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={false}
                            imageName={this.props.t("image converter block ai")}
                            headerText={this.props.t("Use AI-driven effects")}
                            newText={this.props.t("New")}
                            showFirstBlockBullets={false}
                        >
                            <Text className="ListItem">
                                <Trans
                                    i18nKey="Enhance your images with fresh powerful"
                                    components={[
                                        <a key="0" target="_blank" href="https://avs4you.github.io" />,
                                    ]}
                                />
                            </Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName={this.props.t("image converter block 1")}
                            headerText={this.props.t("Convert from and to popular formats")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Convert images to all key formats JPEG JPG PNG BMP TIFF TGA GIF animated GIF PNG APNG ITHMB iPhone iPod Thumbnail Files")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Open and convert new formats HEIF HEIC and WebP to JPG JPEG")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Convert RAW images CR2 CRW RAF DNG MEF NEF ARW etc created by digital cameras fast and easily")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Convert your images to PDF format merge multiple JPEG files to PDF")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName={this.props.t("image converter block 2")}
                            headerText={this.props.t("Easily resize images using presets")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Automatically tailor your photos to popular printing formats")}</Text>
                            <Text className="ListItem">{this.props.t("Create avatars and thumbnails")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Prepare your images for future slideshows to be uploaded to popular websites")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName={this.props.t("image converter block 3")}
                            headerText={this.props.t("Apply effects")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Adjust contrast and brightness automatically")}</Text>
                            <Text className="ListItem">{this.props.t("Play with brand new filters Adorable")}</Text>
                            <Text className="ListItem">{this.props.t("Apply retro look with the aging effect")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Make your pictures look like analog photography")}</Text>
                            <Text className="ListItem">{this.props.t("Use the black-and-white effect and more")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName={this.props.t("image converter block 4")}
                            headerText={this.props.t("Watermark your pictures")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Select a logo or write a phrase and apply it to all converted pictures as a personal watermark")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName={this.props.t("image converter block 5")}
                            headerText={this.props.t("Use Command Line Mode")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Run routine tasks efficiently resize and convert multiple images between various formats")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Make pictures watermarked using customized presets")}</Text>
                        </ContentRowItem>

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen />
                        <TrustpilotButton t={this.props.t} id="review_avs-free-image-converter"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Image Converter {shortVersion(AVSImageConverter.version)}</Text>
                    <ScreenshotsCarousel
                        imageNames={[this.props.t("image converter slide 1"), this.props.t("image converter slide 2"), this.props.t("image converter slide 3"), this.props.t("image converter slide 4")]}
                        imageNamesPopup={[this.props.t("image converter slide 1"), this.props.t("image converter slide 2"), this.props.t("image converter slide 3"), this.props.t("image converter slide 4")]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size={<>{AVSImageConverter.size} MB</>}
                            version={AVSImageConverter.version}
                            xpLink={<a id="xp-vista-downloads_avs-free-image-converter" href={getDownloadLinks("AVSImageConverter").xp}>Windows XP / Vista</a>}
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-free-image-converter"
                            href="https://downloads.avs4you.com/distributives/AVSImageConverter_x64.exe"
                            licenseId="license-agreement_avs-free-image-converter"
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
export default withI18next({ns: "common"})(avsFreeImageConverter);
