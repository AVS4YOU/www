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

class avsFreeDocumentConverter extends React.PureComponent {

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
                title={this.props.t("AVS Free Document Converter converts Doc to PDF, DOCX, MOBI")}
                metaDescription={this.props.t("Convert DOC, DOCX to PDF, EPUB, MOBI, HTML, ODT with AVS Free Document Converter Convert doc to JPEG, PNG, GIF for free Add a text watermark, encrypt PDF files")}
                metaKeywords={this.props.t("document converter, convert pdf to word document, avs docs converter, docs converter, word to pdf converter, jpg to pdf converter, microsoft word to pdf converter, docs conversion, docs convert to pdf, docs to doc converter, docx to doc converter, djvu converter, odt  converter, xps  converter doc, xps  converter, xps  to pdf, convert  pdf, mobi  converter, djvu  to pdf, djvu  to pdf converter, djvu  reader, convert  epub to mobi, convert  pdf to jpg, universal  document converter, epub  converter, mobi  to epub, convert  djvu to pdf, pdf  to mobi converter, word  converter, convert  html, pdf  creator, pdf  converter")}
            >
                <ProductPagesWrapper>
                    <ProductHeader
                        t={this.props.t}
                        flag={<Text as="span" className="flagBackground header">{this.props.t("Free")}<div></div></Text>}
                        title={this.props.t("AVS Document Converter")}
                        description={this.props.t("Free PDF, DOCX, DOC, TXT, ODT, ePub, MOBI document converter Convert PDF to Word documents and image files for free")}
                        backgroundImage="aquamarine_background_main.jpg"
                        image="document_converter_header.png"
                        downloadHref="https://downloads.avs4you.com/distributives/AVSDocumentConverter.exe"
                        downloadId="download-now1_avs-free-document-converter"
                        windows="Windows 11/10/8/7/Vista/XP"
                    />
                    <ScrollLinks t={this.props.t} page="avs-free-document-converter"/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={true}
                            imageName="document_converter_slider2.png"
                            headerText={this.props.t("Convert various document formats")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Convert your files between DOC, PDF, DOCX, ODT, RTF, TXT, HTML, and others See a list of supported text formats")}</Text>
                            <Text className="ListItem">{this.props.t("Convert PDF to Word, DOCX, DOC and more")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Transfer text files to e-Pub, MOBI, FB2 and create your own e-books easily")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName="document_converter_slider3.png"
                            headerText={this.props.t("Protect your documents")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Create passwords to protect your PDF documents")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Apply restrictions for editing, copying or printing your documents by the recipients")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Add a personal watermark to your document files")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName="document_converter_slider4.png"
                            headerText={this.props.t("Zip your files")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Compress bulky files to ZIP format before or after the data conversion")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Password the output archives and attach them to your e-mails directly from the interface")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName="document_converter_slider5.png"
                            headerText={this.props.t("Use Command Line Mode")}
                        >
                            <Text className="ListItem">{this.props.t("Convert documents in bulk")}</Text>
                            <Text className="ListItem">{this.props.t("Merge multiple files into one")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Watermark PDFs, enable PDF editing, copying and printing restrictions")}</Text>
                        </ContentRowItem>

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen reviews={freeProgramReviews} />
                        <TrustpilotButton t={this.props.t} id="review_avs-free-document-converter"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Document Converter</Text>
                    <ScreenshotsCarousel
                        imageNames={["document_converter_slider1.png", "document_converter_slider2.png", "document_converter_slider3.png", "document_converter_slider4.png", "document_converter_slider5.png"]}
                        imageNamesPopup={["document_converter_slider1_2x.png", "document_converter_slider2_2x.png", "document_converter_slider3_2x.png", "document_converter_slider4_2x.png", "document_converter_slider5_2x.png"]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size="30.07 MB"
                            version="4.3.2.273"
                            platforms="Windows 11, 10, 8.1, 8, 7, Vista, XP"
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-free-document-converter"
                            href="https://downloads.avs4you.com/distributives/AVSDocumentConverter.exe"
                            licenseId="license-agreement_avs-free-document-converter"
                        />
                    </PageContentWrapper>
                    <TechnicalSpecification
                        t={this.props.t}
                        minimum={[
                            [this.props.t("Processor"), this.props.t("AMD Intel Core 2 Quad compatible at 24 GHz or higher")],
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
export default withI18next({ns: "common"})(avsFreeDocumentConverter);
