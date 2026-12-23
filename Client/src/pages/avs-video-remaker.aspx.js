import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import {VideoReMaker, shortVersion} from '../../static/products-info';

import AvatarRobin from '../images/avs-video-remaker/robin_kidderminster.png';
import AvatarMichael from '../images/avs-video-remaker/michael_bryant.png';
import AvatarArthur from '../images/avs-video-remaker/arthur_rees.png';

const lang = ['de','en','es','fr','it','jp']

const isSomeLang = (currentLang) => {
    let isSomeLang = false;
    for(let i = 0; i<lang.length; i++) {
        if(lang[i] === currentLang) isSomeLang = true;
    }

    return isSomeLang;
}

class avsVideoRemaker extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      device: "",
    };

    this.getDevice = this.getDevice.bind(this);
  }

  getDevice(device){
    this.setState({ device: device });
  }
  

render(){

    return (
      <Layout 
        getDevice={this.getDevice} 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("AVS Video ReMaker - cut out the scenes without reconverting video files")}
        metaDescription={this.props.t("AVS Video ReMaker Cut out the scenes and remove commercials without reconverting video files")}
        metaKeywords={this.props.t("video remaker, convert video, video formats, remake video, no recompression, delete scenes, remove commercials")}
      >
        <ProductPagesWrapper>
          <ProductHeader
              t={this.props.t}
              title={this.props.t("AVS Video ReMaker")}
              description={this.props.t("Mighty production software for capturing and editing videos, and creating DVD and Blu-ray content")}
              backgroundImage="blue_background_main.jpg"
              image={this.props.t("video remaker en header png")}
              downloadHref="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
              downloadId="downloiad-now1_avs-video-remaker"
          />
          <ScrollLinks t={this.props.t} page="avs-video-remaker"/>

          <PageContentWrapper>
            <ContentRowItem 
                id="overview"
                imgLeft={true}
                imageName={this.props.t("video remaker edit video files min jpg")}
                headerText={this.props.t("Edit video files without reconversion")}    
            >
              <Text className="ListItem">{this.props.t("Cut, delete unwanted parts, change scene sequence in all popular video formats")}</Text>
              <Text className="ListItem">{this.props.t("Save videos without changing the original format")}</Text>
              {isSomeLang(this.props.locale)
                ? <Text className="ListItem">{this.props.t("Merge several video files with similar parameters")}</Text>
                : <p style={{margin:"0"}}></p>
              }
              {isSomeLang(this.props.locale)
                ? <Text className="ListItem">{this.props.t("Edit MP4, M4V or MOV videos recorded with iPhone, iPad or Android smartphones and tablets")}</Text>
                : <p style={{margin:"0"}}></p>
              }
              <Text className="ListItem">{this.props.t("Edit AVCHD, MOD, MTSM2TS, TOD, etc video files recorded with camcorders and video cameras")}</Text>
              {isSomeLang(this.props.locale)
                ? <Text className="ListItem">{this.props.t("Edit MP4 MOV MKV or AVI video files with modern H265 HEVC codec")}</Text>
                : <br />
              }
            </ContentRowItem>

            <ContentRowItem 
                imgLeft={false}
                imageName={this.props.t("video remaker record video min jpg")}
                headerText={this.props.t("Capture video")}   
            >
              <Text className="ListItem">{this.props.t("Transfer video from camcorders and video cameras to your PC, edit files and create home video DVDs")}</Text>
              <Text className="ListItem">{this.props.t("Capture video from Web cameras and DV cameras")}</Text>
              <Text className="ListItem">{this.props.t("Choose the desired format of captured file (FLV, WMV, AVI), Sound source, Mouse cursor effects")}</Text>
              <Text className="ListItem">{this.props.t("Use Screen Capture function to create How-to videos or tutorials")}</Text>
            </ContentRowItem>

            <ContentRowItem 
              imgLeft={true}
              imageName={this.props.t("video remaker disc menu min jpg")}
              headerText={this.props.t("Create DVD and Blu-ray Menus")}    
            >
              <Text className="ListItem">{this.props.t("Split video into chapters, select between a number of menu templates")}</Text>
              <Text className="ListItem">{this.props.t("Choose auto sets and let our program split the file independently")}</Text>
              <Text className="ListItem">{this.props.t("Burn video files on to DVD- or Blu-ray discs")}</Text>
            </ContentRowItem>

          </PageContentWrapper>
          <div id="reviews" className="backgroundWrapper">
            <ReviewScreen
              reviews={[
                { name: "Robin Kidderminster", avatar: AvatarRobin, text: "Been using your video software for years What makes it so good It WORKS Its easy to use, works well and unlike many other similar software it is quick, accurate and reliable No brained - the BEST" },
                { name: "Michael Bryant", avatar: AvatarMichael, text: "As a supporter of your programs, I must say that I have never been disappointed in your software or your customer service team Your software does exactly what I need it to do" },
                { name: "Arthur Rees", avatar: AvatarArthur, text: "Good applications, prompt service and reasonable pricing Great products, intuitive to learn and help files are concise" },
              ]}
            />
            <TrustpilotButton t={this.props.t} id="review_avs-video-remaker"/>
          </div>
          <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Video Remaker {shortVersion(VideoReMaker.version)}</Text>
          <ScreenshotsCarousel 
            imageNames={[this.props.t("video remaker edit video files min jpg"), this.props.t("video remaker record video min jpg"), this.props.t("video remaker disc menu min jpg"), this.props.t("video remaker slider1 min jpg")]}
            imageNamesPopup={[this.props.t("video remaker edit video files min jpg"), this.props.t("video remaker record video min jpg"), this.props.t("video remaker disc menu min jpg"), this.props.t("video remaker slider1 min jpg")]}
            altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4"]}
            
          />
          <PageContentWrapper>
            <DownloadInfo
                t={this.props.t}
                size={<>{VideoReMaker.size} MB</>}
                version={VideoReMaker.version}
                xpLink={<Link id="xp-vista-downloads_avs-video-remaker" to="/downloads.aspx">Windows XP / Vista</Link>}
            />
            <ProductDownloadButton
                t={this.props.t}
                id="downloiad-now2_avs-video-remaker"
                href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
                licenseId="license-agreement_avs-video-remaker"
            />
          </PageContentWrapper>
          <TechnicalSpecification
              t={this.props.t}
              minimum={[
                  [this.props.t("Processor"), this.props.t("Intel / AMD compatible at 186 GHz or higher")],
                  [this.props.t("RAM"), this.props.t("1 GB or higher")],
                  [this.props.t("Video"), this.props.t("Intel HD Graphics, NVIDIA GeForce, AMD Radeon Graphics")],
                  [this.props.t("Sound"), this.props.t("Windows compatible sound card")],
                  [this.props.t("DVD recorder"), this.props.t("for importing from DVD and creating Video DVD")],
                  [this.props.t("DirectX"), this.props.t("Microsoft DirectX 90c or later")],
              ]}
              recommended={[
                  [this.props.t("Operating system"), this.props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                  [this.props.t("Processor"), this.props.t("Dual core (Intel Core i3 series or AMD equivalent)")],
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
export default withI18next({ ns: "common" })(avsVideoRemaker);
