import React from 'react';
import classNames from "classnames";
import Button from '../button';
import FormGetCoupon from '../form-get-coupon';
import InfoPopup from '../info-popup';
import UAParser from 'ua-parser-js';
import Cookies from 'universal-cookie';
import { Link } from "react-scroll";
import Text from '../text';
import tokens from "../../styles/tokens";
import styles from "./header-download-buttons.module.scss";

class HeaderDownloadButtons extends React.PureComponent {

    constructor(props){
        super(props);
        this.cookies = new Cookies();

        this.state={
            formIsShown: false,
            InfoPopupHidden: false,
            touchDevice: null,
            formSended: this.cookies.get("formSended") ? true : false,  
        }
        
        this.closePopupFunction = this.closePopupFunction.bind(this); 
    };

    toShowForm = () => {
        this.setState({
            formIsShown: !this.state.formIsShown
        })
    };

    addClassToBody = () => {
        document.body.classList.add('formSended');
    }

    toShowInfoPopup = () => {
        this.setState({
            formSended: true
        })
    }

    closePopupFunction = () => {
        this.setState({
            InfoPopupHidden: true
        })
    }

    componentDidMount(){
        var parser = new UAParser();
        var result = parser.getResult();
        let regex = new RegExp("mobile", 'i');
    
        this.setState({
            touchDevice: result.device.type === "mobile" || result.device.type === "tablet" || regex.test(result.device.browser)
        })
    }

    render(){
        return(
            <div
                className={classNames(
                    styles.wrapper,
                    this.state.touchDevice !== null && styles.ready,
                    this.props.margin && styles.spaced,
                    this.props.className
                )}
                style={this.props.margin && { "--header-buttons-margin": this.props.margin }}
            >
                {this.state.touchDevice ? 

                    this.state.formSended 
                        ?
                        this.cookies.get("formSended") 
                            ? 
                                <div></div>
                            :
                            <div>
                                <InfoPopup closePopupFunction={this.closePopupFunction} InfoPopupHidden={this.state.InfoPopupHidden}/>
                                {this.cookies.set("formSended", "true")}
                                {this.addClassToBody()}
                            </div>
                                
                        :
                            <div className="mobileFormWrapper">
                                {this.state.formIsShown ?    
                                    <FormGetCoupon t={this.props.t} sendErrorText={this.props.t("formSendError")} toShowInfoPopup={this.toShowInfoPopup}/>
                                :

                                    <Button 
                                        tabIndex="0"
                                        className="getCouponButton" 
                                        onClick={this.toShowForm}
                                        backgroundColor="orange" 
                                        padding="13px 24px"
                                        fontSize={14} 
                                        textTransform="uppercase"
                                        >
                                        {this.props.t("get $5 coupon code")}
                                    </Button>   
                                }
                            </div>
                        
                    :
       
                    <div className="headerButtonsWrapper">
                        <Button className="mainButton"
                            id={this.props.id}
                            href={this.props.mainHref}
                            color={tokens.textOnDark} 
                            padding={this.props.mainPadding && this.props.mainPadding} 
                            backgroundColor={this.props.backgroundColor && this.props.backgroundColor}
                            secondaryText={this.props.secondaryText && this.props.secondaryText} 
                            textTransform="uppercase">
                                {this.props.t("download now")}
                        </Button>
                        {this.props.secondaryHref && <Button className="secondaryButton" href={this.props.secondaryHref} textTransform="uppercase" background={false}>{this.props.t("learn more")}</Button>}
                        {this.props.scrollTo && 
                            <Link id={this.props.secondButtonId} to={this.props.scrollTo} spy={true} smooth={true} offset={20} duration={500} className="secondaryButton">
                                <Text textTransform="uppercase" color={tokens.textOnDark}>{this.props.t("learn more")}</Text>
                            </Link>
                        }
                    </div>
                }     
            </div>
        )
    }
}

export default HeaderDownloadButtons;
