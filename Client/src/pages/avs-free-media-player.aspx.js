import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import FreeFlag from '../components/free-flag';
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import {MediaPlayer, shortVersion} from '../../static/products-info';

class avsFreeMediaPlayer extends React.PureComponent {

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
                title={this.props.t("AVS Free Media Player is the best media player for Windows")}
                metaDescription={this.props.t("Open all popular video and audio formats with AVS Free Media player Download AVS Free Media Player from the official site All key media formats supported")}
                metaKeywords={this.props.t("Free media player, avs4you video player,Video player software, media player, audio player, video player")}
            >
                <ProductPagesWrapper imageName="purple_background_main.jpg">
                    <ProductHeader
                        t={this.props.t}
                        flag={<FreeFlag>{this.props.t("Free")}</FreeFlag>}
                        title={this.props.t("AVS Media Player")}
                        description={this.props.t("Watch video, play audio and view your pictures with Free AVS Media Player")}
                        backgroundImage="purple_background_main.png"
                        image={this.props.t("media player header png")}
                        downloadHref="https://downloads.avs4you.com/distributives/AVSMediaPlayer_x64.exe"
                        downloadId="download-now1_avs-free-media-player"
                    />
                    <ScrollLinks t={this.props.t} page="avs-free-media-player"/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={true}
                            imageName={this.props.t("media player slide2 jpg")}
                            headerText={this.props.t("Watch video")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Play videos with almost any file extension such as AVI, MPEG, WMV, MP4, MKV, FLV, OGG, etc")}</Text>
                            <Text className="ListItem">{this.props.t("Watch videos with subtitles")}</Text>
                            <Text className="ListItem">{this.props.t("Take snapshots if necessary")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName={this.props.t("media player slide3 jpg")}
                            headerText={this.props.t("Play audio")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Add audio tracks of any format such as WAV, MP3, ALAC, FLAC, M4A, OGG, AAC, AMR, etc")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Create personal playlists to any taste and style")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName={this.props.t("media player slide4 jpg")}
                            headerText={this.props.t("View pictures")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Select images in PNG, JPEG, GIF, etc and view them as a slideshow")}</Text>
                            <Text className="ListItem">{this.props.t("Make use of repeat or shuffle modes")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName={this.props.t("media player slide5 jpg")}
                            headerText={this.props.t("Enjoy sound-around effect")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Free AVS Media Player supports of 31, 51 and 71 speaker configurations")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Switch on the Surround Effect and get the feeling as if you are in a movie theater")}</Text>
                        </ContentRowItem>

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen />
                        <TrustpilotButton t={this.props.t} id="review_avs-free-media-player"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Media Player {shortVersion(MediaPlayer.version)}</Text>
                    <ScreenshotsCarousel
                        imageNames={[this.props.t("media player slide1 jpg"), this.props.t("media player slide2 jpg"), this.props.t("media player slide3 jpg"), this.props.t("media player slide4 jpg"), this.props.t("media player slide5 jpg")]}
                        imageNamesPopup={[this.props.t("media player slide1 jpg"), this.props.t("media player slide2 jpg"), this.props.t("media player slide3 jpg"), this.props.t("media player slide4 jpg"), this.props.t("media player slide5 jpg")]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size={<>{MediaPlayer.size} MB</>}
                            version={MediaPlayer.version}
                            xpLink={<Link id="xp-vista-downloads_avs-free-media-player" to="/downloads.aspx">Windows XP / Vista</Link>}
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-free-media-player"
                            href="https://downloads.avs4you.com/distributives/AVSMediaPlayer_x64.exe"
                            licenseId="license-agreement_avs-free-media-player"
                        />
                    </PageContentWrapper>
                    <TechnicalSpecification
                        t={this.props.t}
                        minimum={[
                            [this.props.t("Processor"), this.props.t("Intel / AMD compatible at 186 GHz or higher")],
                            [this.props.t("RAM"), this.props.t("1 GB or higher")],
                            [this.props.t("Video"), this.props.t("Intel HD Graphics, NVIDIA GeForce, AMD Radeon Graphics")],
                            [this.props.t("Sound"), this.props.t("Windows compatible sound card")],
                            [this.props.t("DirectX"), this.props.t("Microsoft DirectX 90c or later")],
                        ]}
                        recommended={[
                            [this.props.t("Operating system"), this.props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                            [this.props.t("Processor"), this.props.t("Dual core (Intel Core i5 series or AMD equivalent)")],
                            [this.props.t("RAM"), this.props.t("3 GB or higher")],
                            [this.props.t("Video"), this.props.t("Intel HD Graphics, NVIDIA GeForce recommended for hardware acceleration")],
                            [this.props.t("Sound"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible sound card")],
                        ]}
                    />
                </ProductPagesWrapper>
            </Layout>
        );
    }
};
export default withI18next({ns: "common"})(avsFreeMediaPlayer);
