import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import AiPluginsBlock from '../components/ai-plugins-block';
import ReviewScreen from '../components/review-screen';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import {AudioEditor, shortVersion} from '../../static/products-info';

import AvatarDavid from '../images/avs-audio-editor/david.png';
import AvatarFrank from '../images/avs-audio-editor/frank.png';
import AvatarJohn from '../images/avs-audio-editor/john.png';

const lang = ['de', 'es', 'fr', 'it', 'jp']

const isEngLang = (currentLang) => {
    let isEngLang = false;
    for (let i = 0; i < lang.length; i++) {
        if (lang[i] === currentLang) isEngLang = true;
    }

    return isEngLang;
}

// languages that have the AI plugins block copy
const aiLang = ['en', 'de', 'es', 'fr', 'it', 'jp'];
const isAiLang = (currentLang) => aiLang.includes(currentLang);


class avsAudioEditor extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            device: "",
            isModalOpen: false,
            isInnerModalOpen: false,
            hrefButton: this.props.t("hrefButtonEasterButtonAudioEditor")
        };

        this.getDevice = this.getDevice.bind(this);
        this.closeModal = this.closeModal.bind(this);
        this.openModal = this.openModal.bind(this);

    }

    getDevice(device) {
        this.setState({device: device});
    }

    closeModal() {
        this.setState({
            isModalOpen: false
        });
    }

    openModal() {
        this.setState({
            isModalOpen: true
        });
    }


    render() {

        return (
            <Layout
                getDevice={this.getDevice}
                pageContext={this.props.pageContext}
                t={this.props.t}
                title={this.props.t("AVS Audio Editor record audio, cut, mix audio files, delete audio parts, edit mp3")}
                metaDescription={this.props.t("Record audio cut, split, mix audio tracks, delete audio parts apply audio effects and filters save audio to MP3 WAV WMA M4A FLAC")}
                metaKeywords={this.props.t("avs audio editor, avs music editor, avs audio  creator, audio editor, audio editing software, mp3 editor, music editor, download  music editor, audio editor download, audio edit software, edit mp3, movie maker edit audio, edit audio clips, edit audio windows 7, cool edit audio, record audio,  record voice, mix audio, mix audio software, mix music, cut audio cd, cut audio  clips, cut audio from video, create audiobook, create audio, create audio file,  create audio from video, edit music, edit audio, edit song, edit mp3 songs")}
            >
                <ProductPagesWrapper>
                    <ProductHeader
                        t={this.props.t}
                        title={this.props.t("AVS Audio Editor")}
                        description={this.props.t("Create outstanding tracks for any purpose with our easy audio editing app for Windows")}
                        backgroundImage="pink_background_main.jpg"
                        image={this.props.t("audio editor en header png")}
                        downloadHref="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
                        downloadId="download-now1_avs-audio-editor"
                    />
                    <ScrollLinks t={this.props.t} page="avs-audio-editor"/>

                    <PageContentWrapper>
                        <ContentRowItem
                            id="overview"
                            imgLeft={true}
                            imageName={this.props.t("audio editor edit all key jpg")}
                            headerText={this.props.t("Edit all key audio formats")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Edit all popular formats MP3, FLAC, WAV, M4A, WMA, AAC, MP2, AMR, OGG, etc")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Cut, join, trim, delete parts, split audio files")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Mix audio and blend several audio tracks together")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Select between 20 built-in effects and filters including delay, flanger, chorus, reverb, reverse, echo and more")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={false}
                            imageName={this.props.t("audio editor record audio jpg")}
                            headerText={this.props.t("Record audio from any inputs")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Record audio data from various inputs like microphone, vinyl records, and other input lines on a sound card")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Extract and edit audio from your video files")}</Text>
                        </ContentRowItem>

                        <ContentRowItem
                            imgLeft={true}
                            imageName={this.props.t("audio editor slider5 jpg")}
                            headerText={this.props.t("Master your sound for higher quality")}
                        >
                            <Text
                                className="ListItem">{this.props.t("Remove noise and irritating sounds like roaring, hissing, crackling, etc")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Change sound bitrate to any desired level")}</Text>
                            <Text
                                className="ListItem">{this.props.t("Use an equalizer to adjust volume in a desired way")}</Text>
                        </ContentRowItem>

                        {isAiLang(this.props.locale)
                            ? <AiPluginsBlock
                                newText={this.props.t("New")}
                                title={this.props.t("ai_plugins_title")}
                                intro={this.props.t("ai_ae_intro")}
                                features={[
                                    { title: this.props.t("ai_ae_audio_title"), text: this.props.t("ai_ae_audio_text") },
                                    { title: this.props.t("ai_ae_songs_title"), text: this.props.t("ai_ae_songs_text") },
                                    { title: this.props.t("ai_ae_stems_title"), text: this.props.t("ai_ae_stems_text") },
                                    { title: this.props.t("ai_ae_tts_title"), text: this.props.t("ai_ae_tts_text") },
                                ]}
                                imageName={this.props.t("ai_ae_image")}
                                marketplaceText={this.props.t("ai_marketplace")}
                                marketplaceId="plugins-marketplace_avs-audio-editor"
                            />
                            : <ContentRowItem
                                imgLeft={false}
                                imageName={this.props.t("audio editor slider6 jpg")}
                                headerText={this.props.t("Extend your experience with additional features")}
                            >
                                <Text
                                    className="ListItem">{this.props.t("Turn written text into a natural sounding voice with Text-to-speech function")}</Text>
                                <Text
                                    className="ListItem">{this.props.t("Create ringtones for iPhones and other smartphones")}</Text>
                            </ContentRowItem>
                        }

                    </PageContentWrapper>
                    <div id="reviews" className="backgroundWrapper">
                        <ReviewScreen
                          widgets={!isEngLang(this.props.locale)}
                          reviews={[
                            { name: "David Lehrman", avatar: AvatarDavid, text: "I use Audio Editor to boost the overall mix volume of my work so it matches studio mastered recordings I love this program This Suite is the best money I ever spent" },
                            { name: "Frank Lindt", avatar: AvatarFrank, text: "I trust AVS Tools and AVS Team I love and respect these tools Very easy to handle this software No need too much practical experiences Creative mind and common sense that is enough to finish new audio/video ventures" },
                            { name: "John Piquette", avatar: AvatarJohn, text: "I have dealt with and used AVS programs for more then three years They have an incredible assortment of programs The ones I use are tops in those areas and with a ONE package forever pricing, it cannot be beat" },
                          ]}
                        />
                        <TrustpilotButton t={this.props.t} id="review-us-on_avs-audio-editor"/>
                    </div>
                    <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Audio Editor {shortVersion(AudioEditor.version)}</Text>
                    <ScreenshotsCarousel
                        imageNames={[this.props.t("audio editor slider1 jpg"), this.props.t("audio editor slider2 jpg"), this.props.t("audio editor slider3 jpg"), this.props.t("audio editor slider4 jpg"), this.props.t("audio editor slider5 jpg"), this.props.t("audio editor slider6 jpg")]}
                        imageNamesPopup={[this.props.t("audio editor slider1 jpg"), this.props.t("audio editor slider2 jpg"), this.props.t("audio editor slider3 jpg"), this.props.t("audio editor slider4 jpg"), this.props.t("audio editor slider5 jpg"), this.props.t("audio editor slider6 jpg")]}
                        altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5", "slideCarousel6"]}

                    />
                    <PageContentWrapper>
                        <DownloadInfo
                            t={this.props.t}
                            size={<>{AudioEditor.size} MB</>}
                            version={AudioEditor.version}
                            xpLink={<Link id="xp-vista-downloads_avs-audio-editor" to="/downloads.aspx">Windows XP / Vista</Link>}
                        />
                        <ProductDownloadButton
                            t={this.props.t}
                            id="download-now2_avs-audio-editor"
                            href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
                            licenseId="license_avs-audio-editor"
                        />
                    </PageContentWrapper>
                    <TechnicalSpecification
                        t={this.props.t}
                        minimum={[
                            [this.props.t("Processor"), this.props.t("Intel / AMD compatible at 186 GHz or higher")],
                            [this.props.t("RAM"), this.props.t("1 GB or higher")],
                            [this.props.t("Sound"), this.props.t("Windows compatible sound card")],
                            [this.props.t("CD recorder"), this.props.t("for importing from CD")],
                            [this.props.t("DirectX"), this.props.t("Microsoft DirectX 90c or later")],
                        ]}
                        recommended={[
                            [this.props.t("Operating system"), this.props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                            [this.props.t("Processor"), this.props.t("Dual core Intel Core i3 series or AMD equivalent")],
                            [this.props.t("RAM"), this.props.t("2 GB or higher")],
                            [this.props.t("Video"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible video card")],
                            [this.props.t("Sound"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible sound card")],
                        ]}
                    />
                </ProductPagesWrapper>
            </Layout>
        );
    }
}

export default withI18next({ns: "common"})(avsAudioEditor);
