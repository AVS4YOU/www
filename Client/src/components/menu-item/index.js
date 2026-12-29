import React from 'react';
import styled, {css} from 'styled-components';
import Text from '../text';
import PropTypes from "prop-types";
import MenuDropdown from '../menu-dropdown'
import Link from '../link';
import tokens from "../../styles/tokens";

const MediaWidthStyle = css`
    padding: 0 10px;

    .arrowStyle:after{
        margin-left:5px;
        right: 20px;
    }

    .textStyles{
        font-weight: ${tokens.fontWeightMedium};
        font-size: ${tokens.fontSize12};
    }
    @media (max-width: 1255px){
        .textStyles{
            font-size: ${tokens.fontSize11};
        }
    }
    @media (max-width: 1182px){
        .textStyles{
            font-size: 9px;
        }
    }
`;

const MediaMobileStyle = css`
    height: auto;
    display: table;
    text-align: center;
    position: static; 
    cursor: pointer;
    background-color: rgba(253,160,78,0);
    transition: .2s linear;
    margin: auto;
    margin-bottom: 16px;

    /* the item is not positioned here, so the link would cover the whole menu */
    .menuItemLink:after{
        content: none;
    }

    .arrowStyle{
        padding-left:20px;

        &:after{
            border-top: 1px solid #333333;
            border-left: 1px solid #333333;
            transform: rotate(135deg);
            margin-top:0;
            right: 8px;
            top: 8px;
        }
    }

    &:hover{
        background-color: transparent;

        .arrowStyle:after{
            transform: rotate(135deg);
        }
    }

    .textStyles{
        color:${tokens.textInk};
        font-weight: ${tokens.fontWeightSemibold};
        font-size: ${tokens.fontSize16};
        display: table;
        position: relative;
    }
`;

const BackSubmenuButtonShow = css`
    opacity: 1;
    transition: .2s linear;
    transition-delay: .5s;
`;

const BackSubmenuButton = styled.div`
    color: ${tokens.textInk};
    position: absolute;
    top: 85px;
    left: 10px;
    z-index: 30;
    padding: 5px 15px;
    cursor: pointer;
    display: none;
    text-transform: uppercase;
    -moz-transition: none;
    -webkit-transition: none;
    -o-transition: color 0 ease-in;
    transition: none;
    opacity: 0;

    @media (max-width: ${tokens.bpTablet}) {
        display: block;
    }

    ${props => props.submenuOpen && BackSubmenuButtonShow}

    &:after{
        display: block;
        content: '';
        width: 4px;
        height: 4px;
        border-top: 1px solid #333;
        border-left: 1px solid #333;
        transition: .2s linear;
        transform: rotate(-45deg);
        position: absolute;
        left: 4px;
        top: 12px;
    }
`;

const StyledMenuItem = styled.div`
    background-color: rgba(253,160,78,0);
    padding: 0 20px;
    cursor: pointer;
    display: inline-flex;
    position: relative;
    align-items: center;
    height:60px;
    transition: .2s linear;

    .menuItemLink{
        text-decoration:none;
        padding: 20px 0;
    }

    /* the whole highlighted item opens the link, not only its text */
    .menuItemLink:after{
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
    }

    .arrowStyle{
        padding-right: 20px;
    }

    .arrowStyle:after{
        position: absolute;
        right: 31px;
        top: 0;
        bottom: 0;
        margin: auto;
    }

    &:hover{
        background-color: rgba(253,160,78,.986);

        .arrowStyle:after{
            transform: rotate(45deg);
        }
    }

    &>div{
        min-width: 100%;
    }

    &:hover>div {
        opacity: 1;
        visibility: visible;
    }

    @media (max-width: 1450px) {
        ${MediaWidthStyle}
        padding: 0 9px;
    }

    @media (max-width: ${tokens.bpTablet}) {
        ${MediaMobileStyle}
    }
`;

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
            <StyledMenuItem onClick={this.toggleSubmenu} {...this.props} id={undefined}>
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
                        <MenuDropdown col={this.props.col} submenuOpen={this.state.submenuOpen}>
                            {this.props.children}
                            <BackSubmenuButton submenuOpen={this.state.submenuOpen} onClick={this.toggleSubmenu}>
                                <Text fontSize={14} fontWeight={500} textTransform="uppercase">Back</Text>
                            </BackSubmenuButton> 
                        </MenuDropdown> 
                    : 
                        this.props.children}
            </StyledMenuItem>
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
