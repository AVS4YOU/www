// Types of window.AVS4YOU, made from the propTypes and the code of the components: documentation, not checked.
import type * as React from "react";

/** Gives the components the texts of the site and the page context */
export const Site: React.ComponentType<{ children: (site: { t: (key: string) => string; pageContext: object }) => React.ReactNode }>;

/** src/components/button */
export interface ButtonProps {
  fontSize?: number;
  color?: string;
  padding?: string;
  border?: string;
  /** "none": the fill stays the same under the mouse */
  backgroundColorHover?: "none";
  backgroundColor?: string;
  /** false: a plain link without fill and padding */
  background?: boolean | string;
  href?: string;
  textClassName?: string;
  as?: any;
  textTransform?: any;
  secondaryText?: any;
  className?: any;
  style?: any;
  children?: any;
}
export const Button: React.ComponentType<ButtonProps>;

/** src/components/content-selector */
export interface ContentSelectorProps {
  children?: any;
  currentContentIndex?: any;
  className?: any;
  buttonIds?: any;
  buttonNames?: any;
  disableArrows?: any;
}
export const ContentSelector: React.ComponentType<ContentSelectorProps>;

/** src/components/free-flag */
export interface FreeFlagProps {
  className?: any;
  children?: any;
  disableSecondPart?: any;
}
export const FreeFlag: React.ComponentType<FreeFlagProps>;

/** src/components/image-gql */
export interface ImageGQLProps {
  imageName?: any;
  className?: any;
  style?: any;
}
export const ImageGQL: React.ComponentType<ImageGQLProps>;

/** src/components/info-popup */
export interface InfoPopupProps {
  InfoPopupHidden?: any;
  closePopupFunction?: any;
}
export const InfoPopup: React.ComponentType<InfoPopupProps>;

/** src/components/last-day */
export interface LastDayProps {
  children?: any;
}
export const LastDay: React.ComponentType<LastDayProps>;

/** src/components/link */
export interface LinkProps {
  id?: any;
  className?: any;
  to?: any;
  langChange?: any;
  children?: any;
}
export const Link: React.ComponentType<LinkProps>;

/** src/components/page-content-wrapper */
export interface PageContentWrapperProps {
  className?: any;
  children?: any;
}
export const PageContentWrapper: React.ComponentType<PageContentWrapperProps>;

/** src/components/panel-collapse */
export interface PanelCollapseProps {
  visibly?: boolean;
  panelName?: string;
  className?: any;
  children?: any;
}
export const PanelCollapse: React.ComponentType<PanelCollapseProps>;

/** src/components/scroll-area */
export interface ScrollAreaProps {

}
export const ScrollArea: React.ComponentType<ScrollAreaProps>;

/** src/components/scroll-up-button */
export interface ScrollUpButtonProps {
  triggerId?: any;
  className?: any;
  ButtonClassName?: any;
}
export const ScrollUpButton: React.ComponentType<ScrollUpButtonProps>;

/** src/components/sectionTitle */
export interface SectionTitleProps {
  title: string;
  color?: string;
  desc?: string;
  maxWidth?: string;
  className?: string;
}
export const SectionTitle: React.ComponentType<SectionTitleProps>;

/** src/components/slider-arrow */
export interface SliderArrowProps {
  dir?: any;
  className?: any;
}
export const SliderArrow: React.ComponentType<SliderArrowProps>;

/** src/components/table */
export interface TableProps {
  headerTable?: any;
  data?: any;
  footerTable?: any;
  hrefTableId?: any;
  hrefTable?: any;
}
export const Table: React.ComponentType<TableProps>;

/** src/components/text */
export interface TextProps {
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  textTransform?: string;
  display?: "inline";
  lineHeight?: string;
  align?: "left" | "center" | "right";
  arrow?: boolean;
  arrowColor?: string;
  as?: any;
  arrowDeg?: any;
  className?: any;
  style?: any;
  children?: any;
}
export const Text: React.ComponentType<TextProps>;

/** src/components/input-checkbox */
export interface CheckboxProps {
  className?: any;
  onChange?: any;
  inputName?: any;
  errorText?: any;
  inputClassName?: any;
}
export const Checkbox: React.ComponentType<CheckboxProps>;

/** src/components/form-get-coupon */
export interface CouponFormProps {
  toShowInfoPopup?: any;
  t?: any;
}
export const CouponForm: React.ComponentType<CouponFormProps>;

/** src/components/form-education */
export interface EducationFormProps {
  formHeader?: any;
  formName?: any;
  formEmailAddress?: any;
  formOccupation?: any;
  formInstitution?: any;
  formNumberOfSub?: any;
  formComment?: any;
  formButtonId?: any;
  formButton?: any;
  formAgreeTermsWrapper?: any;
  id?: any;
  formAgreeLink?: any;
}
export const EducationForm: React.ComponentType<EducationFormProps>;

/** src/components/info-popup-form */
export interface FormIsSentProps {

}
export const FormIsSent: React.ComponentType<FormIsSentProps>;

/** src/components/form-giveaway */
export interface GiveawayFormProps {
  nameAuthor?: any;
  emailAddressText?: any;
  checkboxGiveaway?: any;
  buttonTextSendId?: any;
  buttonTextSend?: any;
}
export const GiveawayForm: React.ComponentType<GiveawayFormProps>;

/** src/components/input */
export interface InputProps {
  regexp?: any;
  className?: any;
  as?: any;
  inputLabel?: any;
  onKeyPress?: any;
  onChange?: any;
  onFocus?: any;
  onBlur?: any;
  inputName?: any;
  value?: any;
  errorText?: any;
  required?: any;
  inputClassName?: any;
  placeholder?: any;
}
export const Input: React.ComponentType<InputProps>;

/** src/components/form-partners */
export interface PartnersFormProps {
  formHeader?: any;
  nameAuthor?: any;
  emailAddressText?: any;
  numberOfSubscriptions?: any;
  comment?: any;
  buttonId?: any;
  buttonTextSend?: any;
}
export const PartnersForm: React.ComponentType<PartnersFormProps>;

/** src/components/form-support */
export interface SupportFormProps {
  formButtonId?: any;
}
export const SupportForm: React.ComponentType<SupportFormProps>;

/** src/components/burger-button */
export interface BurgerButtonProps {
  className?: any;
  func?: any;
}
export const BurgerButton: React.ComponentType<BurgerButtonProps>;

/** src/components/dropdown-element */
export interface DropdownElementProps {
  className?: any;
  path?: any;
  langChange?: any;
  id?: any;
  headerText?: any;
  headerTextClass?: any;
  descriptionText?: any;
  isMobile?: any;
  href?: any;
}
export const DropdownElement: React.ComponentType<DropdownElementProps>;

/** src/components/footer-item */
export interface FooterItemProps {
  header?: any;
  children?: any;
}
export const FooterItem: React.ComponentType<FooterItemProps>;

/** src/components/language-selector */
export interface LanguageSelectorProps {
  className?: any;
  menuItemText?: any;
  locale?: any;
}
export const LanguageSelector: React.ComponentType<LanguageSelectorProps>;

/** src/components/menu-dropdown */
export interface MenuDropdownProps {
  /** the menu of narrow screens: slid in from the right */
  submenuOpen?: boolean;
  children?: any;
}
export const MenuDropdown: React.ComponentType<MenuDropdownProps>;

/** src/components/menu-item */
export interface MenuItemProps {
  isDropdown?: boolean;
  isLangSelector?: boolean;
  className?: any;
  path?: any;
  langChange?: any;
  id?: any;
  menuItemText?: any;
  children?: any;
}
export const MenuItem: React.ComponentType<MenuItemProps>;

/** src/components/menu-wrapper */
export interface MenuWrapperProps {
  isTransparentHeader?: any;
  customBackgroundColor?: any;
  children?: any;
  availableLocales?: any;
  locale?: any;
  isMobile?: any;
  t?: any;
}
export const MenuWrapper: React.ComponentType<MenuWrapperProps>;

/** src/components/cookie-message */
export interface CookieMessageProps {
  onAcceptClick?: any;
}
export const CookieMessage: React.ComponentType<CookieMessageProps>;

/** src/components/exit-popup */
export interface ExitPopupProps {
  /** name of the page file, e.g. "downloads.aspx" */
  pageName: string;
  /** no pop-up on phones */
  isMobile: boolean;
  t: (...args: any[]) => any;
}
export const ExitPopup: React.ComponentType<ExitPopupProps>;

/** src/components/footer */
export interface FooterProps {
  t?: any;
  locale?: any;
}
export const Footer: React.ComponentType<FooterProps>;

/** src/components/header */
export interface HeaderProps {
  availableLocales?: any;
  locale?: any;
  t?: any;
  isTransparentHeader?: any;
  customBackgroundColor?: any;
}
export const Header: React.ComponentType<HeaderProps>;

/** src/components/layout */
export interface LayoutProps {
  children: React.ReactNode;
  /** true on pages where the visitor picks the installer explicitly (downloads.aspx) */
  installerAutoSelectIsDisabled?: boolean;
  title?: any;
  metaDescription?: any;
  metaKeywords?: any;
  getDevice?: any;
  headerIsDisabled?: any;
  plNewsIsDisabled?: any;
  t?: any;
  customBackgroundColor?: any;
  isTransparentHeader?: any;
  className?: any;
  footerIsDisabled?: any;
  isTinyFooter?: any;
}
export const Layout: React.ComponentType<LayoutProps>;

/** src/components/ai-plugins-block */
export interface AIPluginsBlockProps {
  id?: string;
  layout?: 'split' | 'wide';
  newText?: string;
  title?: string;
  titleAs?: string;
  intro?: React.ReactNode;
  introInline?: boolean;
  features?: any;
  featureAs?: string;
  note?: string;
  imageName?: string;
  imageAlt?: string;
  marketplaceText?: string;
  marketplaceHref?: string;
  marketplaceId?: string;
  marketplaceAsLink?: boolean;
}
export const AIPluginsBlock: React.ComponentType<AIPluginsBlockProps>;

/** src/components/content-card/card-index */
export interface ContentCardProps {

}
export const ContentCard: React.ComponentType<ContentCardProps>;

/** src/components/content-row-item */
export interface ContentRowItemProps {
  newText?: string;
  aiPluginText?: string;
  imgLeft?: boolean;
  image?: string;
  headerText?: string;
  free?: boolean;
  blueButtonLink?: string;
  buyButtonLink?: string;
  getButtonLink?: string;
  translateButtonLink?: string;
  smallButtonLink?: string;
  showFirstBlockBullets?: boolean;
  showSecondBlockBullets?: boolean;
  secondHeaderText?: string;
  secondBlockContent?: React.ReactNode;
  secondAsType?: string;
  asType?: any;
  disableBG?: any;
  id?: any;
  imageName?: any;
}
export const ContentRowItem: React.ComponentType<ContentRowItemProps>;

/** src/components/download-scroll-button */
export interface DownloadScrollButtonProps {
  textDownload?: any;
  textGetCoupon?: any;
  textClicking?: any;
  textLink?: any;
  textTransform?: any;
  className?: any;
  to?: any;
  id?: any;
  href?: any;
  idLink?: any;
  toLink?: any;
}
export const DownloadScrollButton: React.ComponentType<DownloadScrollButtonProps>;

/** src/components/happy-users */
export interface HappyUsersProps {
  t: (...args: any[]) => any;
  starsClass: string;
  usersText: string;
}
export const HappyUsers: React.ComponentType<HappyUsersProps>;

/** src/components/header-download-buttons */
export interface HeaderDownloadButtonsProps {
  margin?: any;
  className?: any;
  t?: any;
  id?: any;
  mainHref?: any;
  mainPadding?: any;
  backgroundColor?: any;
  secondaryText?: any;
  secondaryHref?: any;
  scrollTo?: any;
  secondButtonId?: any;
}
export const HeaderDownloadButtons: React.ComponentType<HeaderDownloadButtonsProps>;

/** src/components/header-row-item */
export interface HeaderRowItemProps {
  imgLeft?: boolean;
  image?: string;
  headerText?: string;
  free?: boolean;
  blueButtonLink?: string;
  smallButtonLink?: string;
  id?: any;
  imageName?: any;
}
export const HeaderRowItem: React.ComponentType<HeaderRowItemProps>;

/** src/components/installed-page */
export interface GiftProgramProps {
  t?: any;
  id?: any;
  href?: any;
  style?: any;
  title?: any;
  description?: any;
}
export const GiftProgram: React.ComponentType<GiftProgramProps>;

/** src/components/installed-page */
export interface GiftProgramsProps {
  t?: any;
  children?: any;
}
export const GiftPrograms: React.ComponentType<GiftProgramsProps>;

/** src/components/installed-page */
export interface HelpfulResourcesProps {
  t?: any;
  name?: any;
  tipsId?: any;
  knowledgeHref?: any;
  tipsHref?: any;
  supportHref?: any;
}
export const HelpfulResources: React.ComponentType<HelpfulResourcesProps>;

/** src/components/installed-page */
export interface InstalledBenefitsProps {
  t?: any;
  benefits?: any;
}
export const InstalledBenefits: React.ComponentType<InstalledBenefitsProps>;

/** src/components/installed-page */
export interface InstalledHeaderProps {
  t?: any;
  name?: any;
  hrefUnlim?: any;
  backgroundImage?: any;
  logoLinkId?: any;
  logoId?: any;
  isLogoFirst?: any;
  heading?: any;
  program?: any;
  subtitle?: any;
  subtitleAs?: any;
  subtitleStyle?: any;
  isBuyLinkSmall?: any;
}
export const InstalledHeader: React.ComponentType<InstalledHeaderProps>;

/** src/components/product-page-blocks */
export interface DownloadInfoProps {
  t?: any;
  size?: any;
  version?: any;
  platforms?: any;
  xpLink?: any;
}
export const DownloadInfo: React.ComponentType<DownloadInfoProps>;

/** src/components/product-page-blocks */
export interface ProductDownloadButtonProps {
  t?: any;
  id?: any;
  href?: any;
  licenseId?: any;
}
export const ProductDownloadButton: React.ComponentType<ProductDownloadButtonProps>;

/** src/components/product-page-blocks */
export interface ProductHeaderProps {
  t?: any;
  flag?: any;
  title?: any;
  description?: any;
  descriptionAs?: any;
  backgroundImage?: any;
  image?: any;
  imageStyle?: any;
  mobileImageStyle?: any;
  downloadHref?: any;
  downloadId?: any;
  windows?: any;
}
export const ProductHeader: React.ComponentType<ProductHeaderProps>;

/** src/components/product-page-blocks */
export interface ScrollLinksProps {
  t?: any;
  page?: any;
  reviewsDuration?: any;
}
export const ScrollLinks: React.ComponentType<ScrollLinksProps>;

/** src/components/product-page-blocks */
export interface TechnicalSpecificationProps {
  t?: any;
  minimum?: any;
  recommended?: any;
  headingAs?: any;
  style?: any;
  noteMark?: any;
  warningEnd?: any;
}
export const TechnicalSpecification: React.ComponentType<TechnicalSpecificationProps>;

/** src/components/product-page-blocks */
export interface TrustpilotButtonProps {
  t?: any;
  id?: any;
}
export const TrustpilotButton: React.ComponentType<TrustpilotButtonProps>;

/** src/components/product-pages-wrapper */
export interface ProductPagesWrapperProps {
  children?: any;
}
export const ProductPagesWrapper: React.ComponentType<ProductPagesWrapperProps>;

/** src/components/testimonials */
export interface TestimonialsProps {

}
export const Testimonials: React.ComponentType<TestimonialsProps>;

/** src/components/creatorsSection */
export interface CreatorsSectionProps {

}
export const CreatorsSection: React.ComponentType<CreatorsSectionProps>;

/** src/components/featuresSection */
export interface FeaturesSectionProps {

}
export const FeaturesSection: React.ComponentType<FeaturesSectionProps>;

/** src/components/getStartedSection */
export interface GetStartedSectionProps {

}
export const GetStartedSection: React.ComponentType<GetStartedSectionProps>;

/** src/components/heroSection */
export interface HeroSectionProps {

}
export const HeroSection: React.ComponentType<HeroSectionProps>;

/** src/components/makeVideoSection */
export interface MakeVideoSectionProps {

}
export const MakeVideoSection: React.ComponentType<MakeVideoSectionProps>;

/** src/components/specsSection */
export interface SpecsSectionProps {

}
export const SpecsSection: React.ComponentType<SpecsSectionProps>;

/** src/components/trustSection */
export interface TrustSectionProps {

}
export const TrustSection: React.ComponentType<TrustSectionProps>;

/** src/components/video-editor-blocks */
export interface BecomeAnExpertProps {
  t?: any;
  buttonId?: any;
}
export const BecomeAnExpert: React.ComponentType<BecomeAnExpertProps>;

/** src/components/video-editor-blocks */
export interface VideoEditorFeaturesProps {
  t?: any;
  transformationText?: any;
  saveIconsAreSwapped?: any;
}
export const VideoEditorFeatures: React.ComponentType<VideoEditorFeaturesProps>;

/** src/components/video-editor-subscription */
export interface VideoEditorSubscriptionProps {
  t?: any;
  name?: any;
  title?: any;
  metaDescription?: any;
  license?: any;
  price?: any;
  buyHref?: any;
  transformationText?: any;
  children?: any;
}
export const VideoEditorSubscription: React.ComponentType<VideoEditorSubscriptionProps>;

/** src/components/benefits-carousel */
export interface BenefitsCarouselProps {
  padding?: number;
  marginLeft?: any;
  centerSlide?: any;
  marginOffset?: any;
  infinity?: any;
  children?: any;
  offset?: any;
  className?: any;
}
export const BenefitsCarousel: React.ComponentType<BenefitsCarouselProps>;

/** src/components/features-carousel */
export interface FeaturesCarouselProps {
  t?: any;
  styles?: any;
  features?: any;
  smallSlidesToShow?: any;
  smallResponsive?: any;
}
export const FeaturesCarousel: React.ComponentType<FeaturesCarouselProps>;

/** src/components/gartner-snippet */
export interface GartnerSnippetProps {
  snippetId: string;
  title?: string;
}
export const GartnerSnippet: React.ComponentType<GartnerSnippetProps>;

/** src/components/power-section */
export interface PowerSectionProps {
  t?: any;
  styles?: any;
  title?: any;
  powers?: any;
  imagesSettings?: any;
  imageClassName?: any;
  children?: any;
}
export const PowerSection: React.ComponentType<PowerSectionProps>;

/** src/components/review-carousel-item */
export interface ReviewCarouselItemProps {
  name?: any;
  avatar?: any;
  revHeader?: any;
  revText?: any;
  className?: any;
  style?: any;
}
export const ReviewCarouselItem: React.ComponentType<ReviewCarouselItemProps>;

/** src/components/review-screen */
export interface ReviewScreenProps {
  className?: string;
  /** the written reviews: { name, avatar, text }, where text is a locale key */
  reviews?: any[];
  /** Gartner widgets instead of the written reviews */
  widgets?: boolean;
}
export const ReviewScreen: React.ComponentType<ReviewScreenProps>;

/** src/components/reviewsCarousel */
export interface ReviewsCarouselProps {
  /** puts every review into a "slick-review" box, which the block around the carousel styles */
  framed?: boolean;
  settings?: object;
}
export const ReviewsCarousel: React.ComponentType<ReviewsCarouselProps>;

/** src/components/reviewsSection */
export interface ReviewsSectionProps {
  t: (...args: any[]) => any;
  look: "dark" | "light" | "card";
  /** a line above the stars, a locale key */
  heading?: string;
  /** three locale keys: the text before the orange words, the orange words, the text after them */
  title?: any;
}
export const ReviewsSection: React.ComponentType<ReviewsSectionProps>;

/** src/components/screenshot-carousel */
export interface ScreenshotCarouselProps {
  titleImage?: any[];
  descriptionImage?: any[];
  imageNames?: any;
  imageNamesPopup?: any;
  altText?: any;
  maxWidth?: any;
  id?: any;
  maxWidthPopup?: any;
}
export const ScreenshotCarousel: React.ComponentType<ScreenshotCarouselProps>;

/** src/components/cinema-slider-redactor/tools-slider */
export interface ToolsSliderProps {
  buttons?: any;
  buttonTextStyle?: any;
  images?: any;
  texts?: any;
  slideClassName?: any;
  settings?: any;
}
export const ToolsSlider: React.ComponentType<ToolsSliderProps>;

/** src/components/promo-banners/advent-banner */
export interface AdventBannerProps {
  t: (...args: any[]) => any;
}
export const AdventBanner: React.ComponentType<AdventBannerProps>;

/** src/components/promo-banners/black-friday-banner */
export interface BlackFridayBannerProps {
  locale: string;
  t: (...args: any[]) => any;
  onWheelLoaded: (...args: any[]) => any;
}
export const BlackFridayBanner: React.ComponentType<BlackFridayBannerProps>;

/** src/components/black-friday */
export interface BlackFridayWheelProps {
  locale: string;
  t: (...args: any[]) => any;
  onCloseBanner: (...args: any[]) => any;
}
export const BlackFridayWheel: React.ComponentType<BlackFridayWheelProps>;

/** src/components/halloween-side-banner */
export interface HalloweenSideBannerProps {
  locale: string;
  href: string;
  t: (...args: any[]) => any;
}
export const HalloweenSideBanner: React.ComponentType<HalloweenSideBannerProps>;
