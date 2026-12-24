import React from 'react';
import classNames from "classnames";
import Logo from '../../images/common/logo.svg'
import LogoBlack from '../../images/common/logo-black.svg'
import BurgerButton from '../burger-button'
import LanguageSelector from '../language-selector'
import LinkL from '../link';
import styles from "./menu-wrapper.module.scss";

class MenuWrapper extends React.PureComponent {

    constructor(props) {
        super(props);
        this.nowIsTablet = false;
        this.state = {
            open: false,
            isTablet: false,
            offAnimate: false
        };
        this.toggleMenu = this.toggleMenu.bind(this);
        this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    }

    componentDidMount() {
        this.updateWindowDimensions();
        window.addEventListener('resize', this.updateWindowDimensions);
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.updateWindowDimensions);
    }

    updateWindowDimensions() {

        this.setState({
            isTablet: window.innerWidth <= 1050,
        })
    }

    componentDidUpdate(){
        
        if(this.nowIsTablet !== this.state.isTablet){

            this.nowIsTablet = this.state.isTablet;
            this.setState({
                open: false,
                offAnimate: true
            });

            document.body.style.overflow = 'unset';

            setTimeout(
                function() {
                    this.setState({offAnimate: false});
                }
                .bind(this),
                300
            ); 
        }
    }

    toggleMenu() {

        if(!this.state.open){
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        this.setState({
            open: !this.state.open
        });
    }
    render(){
        return(
            <div
                className={classNames(styles.menuWrapper, this.props.isTransparentHeader && styles.transparent, this.state.offAnimate && "offAnimate")}
                style={this.props.customBackgroundColor && {"--menu-fill": this.props.customBackgroundColor}}
            >
                <div className={`${styles.menuGrid} header-wrapper`}>
                <div className={styles.logoWrapper}>
                    <LinkL className="avs4youLogoTable" to="/" >
                            <img src={Logo} alt="avs4you logo"/>
                    </LinkL>
                </div>
                    {this.state.isTablet && <div className="mobileBlock"></div>}
                    <div className={classNames(styles.menuItemsWrapper, this.state.open && styles.open)}>
                        {this.props.children}
              
                        <div className={`${styles.closeMobileMenu} mobileBlock`} onClick={this.toggleMenu}>×</div>
                        <a className={`${styles.logoWrapperMobile} mobileBlock`} href="/">
                            <img src={LogoBlack} alt="avs4you logo"></img>
                        </a>
                        <LanguageSelector availableLocales={this.props.availableLocales} locale={this.props.locale} className="mobileBlock" isMobile={this.props.isMobile} menuItemText={this.props.t("CurrentLanguage")} />
                    </div>
                    <LanguageSelector availableLocales={this.props.availableLocales} locale={this.props.locale} className="desktopBlock" isMobile={this.props.isMobile} menuItemText={this.props.t("CurrentLanguage")} />
                    <BurgerButton className="mobileBlock" func={this.toggleMenu}></BurgerButton>
                </div>
            </div>
        )
    }
}

export default MenuWrapper;
