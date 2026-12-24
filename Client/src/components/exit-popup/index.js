import React from "react";
import PropTypes from "prop-types";
import Link from "../link";
import banner from "../../images/banner.png";
import { XClose } from "../../images/icons/xClose";
import styles from "./exit-popup.module.scss";

// The pages where the visitor buys: the pop-up leads to the first of them, so after any of them it is not shown
const REGISTER_PAGES = ['register.aspx', 'register-ac.aspx', 'register-vc.aspx'];

// "70% OFF" pop-up: opens when the mouse leaves the page after the visitor has seen three pages, and not again in
// this tab once it was closed or a register page was visited, in any language. The visited pages are kept in
// sessionStorage ("pages").
class ExitPopup extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            showBanner: false,
        }

        this.onMouseLeave = this.onMouseLeave.bind(this)
        this.onClosePopup = this.onClosePopup.bind(this)
    }

    componentDidMount() {
        const pages = this.readPages()
        if (REGISTER_PAGES.includes(this.props.pageName)) {
            this.savePages('visited')
        } else if (Array.isArray(pages)) {
            const paresPages = [...pages, window.location.pathname]
            const newPages = [...new Set(paresPages)]
            this.savePages(newPages)
        } else if (pages !== 'visited') {
            const newPages = [window.location.pathname]
            this.savePages(newPages)
        }

        document.body.addEventListener('mouseleave', this.onMouseLeave)
    }

    componentWillUnmount() {
        document.body.removeEventListener('mouseleave', this.onMouseLeave)
    }

    onMouseLeave(event) {
        const pages = this.readPages()

        if (pages === null || pages === 'visited' || this.props.isMobile) return
        if (Array.isArray(pages) && pages.length < 3) return;

        event.preventDefault()
        event.returnValue = ''
        this.setState({
            showBanner: true
        })
    }

    // The visited pages of this tab, or 'visited' once the pop-up is switched off. A browser can refuse
    // sessionStorage (privacy settings, a full store): then nothing is kept and the pop-up is not shown.
    readPages() {
        try {
            return JSON.parse(sessionStorage.getItem('pages'))
        } catch (e) {
            return null
        }
    }

    savePages(value) {
        try {
            sessionStorage.setItem('pages', JSON.stringify(value))
        } catch (e) {
            // nothing to do: readPages() answers null and the pop-up stays closed
        }
    }

    onClosePopup = (e) => {
        e.stopPropagation();
        this.setState({
            showBanner: false,
        })
        this.savePages('visited')
    }

    render() {
        return (
            this.state.showBanner  && !(this.props.pageName === 'advent-calendar.aspx') &&
                <div className={styles.overlay} onClick={this.onClosePopup}>
                    <div className={styles.popup} id="banner_popup" onClick={(event) => event.stopPropagation()}>
                        <div className={styles.content}>
                            <button className={styles.closeButton} onClick={this.onClosePopup}>
                                <XClose/>
                            </button>
                            <p className={styles.today}>{this.props.t('Only today')}</p>
                            <div className={styles.offer}>
                                <h4 className={styles.sale}>{this.props.t("70% OFF!")}</h4>
                                <p className={styles.saleDescription}>
                                    {this.props.t("5 tools in 1 package")}
                                </p>
                            </div>
                            <span className={styles.link}>
                                <Link id="get-it-now_popup" to="/register.aspx">{this.props.t("Get It Now")}</Link>
                            </span>
                        </div>
                        <img className={styles.picture} src={banner}/>
                    </div>
                </div>
        );
    }
}

ExitPopup.propTypes = {
    // name of the page file, e.g. "downloads.aspx"
    pageName: PropTypes.string.isRequired,
    // no pop-up on phones
    isMobile: PropTypes.bool.isRequired,
    t: PropTypes.func.isRequired,
};

export default ExitPopup;
