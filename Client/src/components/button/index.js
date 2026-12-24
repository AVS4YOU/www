import React from 'react';
import styled, {css} from 'styled-components';
import Text from '../text';
import PropTypes from "prop-types";
import tokens from "../../styles/tokens";

const backgroundColor = {
    blue: tokens.brandBlue,
    orange: tokens.brandOrange,
    white: tokens.surfaceWhite,
    none: "none",
}

const backgroundStylesButton = css`
    background-color: ${props => backgroundColor[props.backgroundColor] || backgroundColor.blue};
    ${props => props.padding && "padding:" + props.padding};
    border-radius: ${tokens.radiusMd};
    text-decoration: none;
    ${(props) => props.border && "border:" + props.border};
    &:hover{
        background-color: ${props => props.backgroundColorHover ? props.backgroundColorHover : (props.backgroundColor === "blue" ? tokens.brandBlueHover : tokens.orangeHover)}
    }

    .buttonText{
        text-decoration: none;
    }
`;

const StyledButton = styled.a`
    
    display: inline-block;
    cursor: pointer;
    text-decoration: none;

    &:hover{
        text-decoration:none;
    }

    .buttonText{
        text-decoration: underline;
    }
    ${props => props.background && backgroundStylesButton}
`;

const Button = ({
    fontSize = 18,
    color = tokens.textOnDark,
    padding = "20px 25px",
    backgroundColor = "blue",
    background = true,
    ...rest
}) => {
    const props = { fontSize, color, padding, backgroundColor, background, ...rest };
    return(
        <StyledButton className={props.className} href={props.href} {...props}>
            <Text className={"buttonText " + props.textClassName && props.textClassName} textTransform={props.textTransform} fontSize={props.fontSize ? props.fontSize : 18} color={props.color}>
                {props.children}
            </Text>
            {props.secondaryText && <Text color={props.color} fontSize={12} align="center">{props.secondaryText}</Text>}
        </StyledButton>
    )
}

Button.propTypes = {
    fontSize: PropTypes.number,
    color: PropTypes.string,
    padding: PropTypes.string,
    border: PropTypes.string,
    backgroundColorHover: PropTypes.string,
    backgroundColor: PropTypes.string,
    background: PropTypes.bool,
    href: PropTypes.string,
    textClassName: PropTypes.string
};

export default Button
