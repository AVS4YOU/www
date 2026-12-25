import React from 'react';
import Text from '../text';
import PropTypes from "prop-types";
import MenuDropdown from '../menu-dropdown'
import Link from '../link';
import tokens from "../../styles/tokens";
import classNames from "classnames";
import styles from "./menu-item.module.scss";

class MenuItem extends React.PureComponent  {

    constructor(props) {
        super(props);
        this.toggleSubmenu = this.toggleSubmenu.bind(this);
        this.state = {
            submenuOpen: false
        }
    }

    toggleSubmenu(){
        this.setState({
            submenuOpen: !this.state.submenuOpen
        });
    }

    render(){
        return(
            <div className={classNames(styles.menuItem, this.props.className)} onClick={this.toggleSubmenu}>
            {this.props.path 
                ?
                    <Link className="menuItemLink" to={this.props.path} langChange={this.props.langChange} id={this.props.id}>
                        <Text className={this.props.isDropdown ? "arrowStyle textStyles" : "textStyles"} 
                            arrow={this.props.isDropdown ? true : false}
                            arrowDeg={this.props.isDropdown && 225}
                            color={tokens.textOnDark}
                            fontSize={12} 
                            fontWeight={600} 
                            textTransform="uppercase">

                            {this.props.menuItemText}
                        </Text>
                    </Link>
                :
                    <Text className={this.props.isDropdown ? "arrowStyle textStyles" : "textStyles"} 
                        arrow={this.props.isDropdown ? true : false}
                        arrowDeg={this.props.isDropdown && 225}
                        color={tokens.textOnDark}
                        fontSize={12} 
                        fontWeight={600} 
                        textTransform="uppercase">

                        {this.props.menuItemText}
                    </Text>
                }
                {this.props.isDropdown 
                    ? 
                        <MenuDropdown submenuOpen={this.state.submenuOpen}>
                            {this.props.children}
                            <div className={classNames(styles.backSubmenuButton, this.state.submenuOpen && styles.open)} onClick={this.toggleSubmenu}>
                                <Text fontSize={14} fontWeight={500} textTransform="uppercase">Back</Text>
                            </div> 
                        </MenuDropdown> 
                    : 
                        this.props.children}
            </div>
        )
    }
}

MenuItem.propTypes = {
    isDropdown: PropTypes.bool,
    isLangSelector: PropTypes.bool
}

MenuItem.defaultProps = {
    isDropdown: true,
    isLangSelector: false
}

export default MenuItem;
