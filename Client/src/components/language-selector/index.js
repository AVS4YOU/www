import React from 'react';
import MenuItem from '../menu-item';
import DropdownElement from '../dropdown-element';
import MenuDropdown from "../menu-dropdown";
import Text from '../text';
import {PageContext} from '../../context/page-context';
import tokens from "../../styles/tokens";
import classNames from "classnames";
import styles from "./language-selector.module.scss";

const availableLocales = [
    {value: "en", text: "English"},
    {value: "fr", text: "Français"},
    {value: "de", text: "Deutsch"},
    {value: "es", text: "Español"},
    {value: "it", text: "Italiano"},
    {value: "jp", text: "日本語"},
    {value: "pl", text: "Polski"},
    {value: "ko", text: "한국어"},
    {value: "da", text: "Dansk"},
    {value: "nl", text: "Nederland"},
    {value: "pt", text: "Português"},
];

const pagesForChinese = [
    'register.aspx',
    'avs-video-editor.aspx'
]

class LanguageSelector extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            open: false,
            availableLocales: availableLocales
        };
        this.toggleSubmenu = this.toggleSubmenu.bind(this);
    }

    toggleSubmenu() {
        this.setState({
            open: !this.state.open
        });
    }

    isPageForChinese(pathName) {
        const pageForChinese = pagesForChinese.find((page) => {
            return pathName.includes(page);
        });
        return pageForChinese
    }

    hasChinese(arr) {
        return arr.find((item) => {
            return item.value === 'zh';
        })
    }

    addChinese(arr) {
        const newArr = [...arr]
        newArr.push({value: "zh", text: "中文"});
        return newArr;
    };

    componentDidMount() {
        const pathName = window.location.pathname;
        if (this.isPageForChinese(pathName) && !this.hasChinese(availableLocales)) {
            const updatedAvailableLocales = this.addChinese(availableLocales);
            this.setState({
                availableLocales: updatedAvailableLocales
            })
        }
    }

    render() {
        return (
            <PageContext.Consumer>
                {(pageContext) => (
                    <div className={classNames(styles.languageSelector, this.props.className)}>
                        <div className="mobileBlock">
                            <div className={styles.languageSelectorWrapperMobile} onClick={this.toggleSubmenu}>
                                <Text className="languageSelector" arrow arrowColor={tokens.textInk} fontSize={14}
                                      fontWeight={600} textTransform="uppercase">{this.props.menuItemText}</Text>
                            </div>
                            <MenuDropdown submenuOpen={this.state.open}>
                                <div className={classNames(styles.backSubmenuButton, this.state.open && styles.open)} onClick={this.toggleSubmenu}>
                                    <Text fontSize={14} fontWeight={500} textTransform="uppercase">Back</Text>
                                </div>
                                {this.state.availableLocales.map((item) => {
                                        return (
                                            this.props.locale !== item.value
                                                ? <DropdownElement
                                                    id={item.value + "_lang-selector"}
                                                    key={item.value}
                                                    className={"langDropdown"}
                                                    path={pageContext && pageContext.originalPath
                                                        ? item.value === "en" && "" + (pageContext.originalPath === "/" ? "/" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                                        : item.value === "en" && ""}
                                                    href={pageContext && pageContext.originalPath
                                                        ? item.value !== "en" && "/" + item.value + (pageContext.originalPath === "/" ? "" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                                        : item.value !== "en" && "" + item.value}
                                                    headerText={item.text}
                                                    langChange={item.value === "en"}
                                                />

                                                : <DropdownElement
                                                    id={item.value + "_lang-selector"}
                                                    key={item.value}
                                                    className={"langDropdown selected"}
                                                    headerTextClass="selected"
                                                    path={pageContext && pageContext.originalPath
                                                        ? item.value === "en" && "" + (pageContext.originalPath === "/" ? "/" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                                        : item.value === "en" && ""}
                                                    href={pageContext && pageContext.originalPath
                                                        ? item.value !== "en" && "/" + item.value + (pageContext.originalPath === "/" ? "" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                                        : item.value !== "en" && "" + item.value}
                                                    langChange={item.value === "en"}
                                                    headerText={item.text}
                                                />
                                        )
                                    }
                                )}
                            </MenuDropdown>
                        </div>
                        <MenuItem className="desktopBlock languageSelector" menuItemText={this.props.menuItemText}>
                            {this.state.availableLocales.map((item) =>

                                this.props.locale !== item.value &&

                                <DropdownElement
                                    id={item.value + "_lang-selector"}
                                    key={item.value}
                                    className={"langDropdown " + item.value}
                                    path={pageContext && pageContext.originalPath
                                        ? item.value === "en" && "" + (pageContext.originalPath === "/" ? "/" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                        : item.value === "en" && ""}
                                    href={
                                        pageContext && pageContext.originalPath
                                            ? item.value !== "en" && "/" + item.value + (pageContext.originalPath === "/" ? "" : pageContext.originalPath.replace(/(\/)?$/, ''))
                                            : item.value !== "en" && "" + item.value
                                    }
                                    langChange={item.value === "en"}
                                    headerText={item.text}
                                />
                            )}

                        </MenuItem>
                    </div>
                )}
            </PageContext.Consumer>
        )
    }
}

export default LanguageSelector;
