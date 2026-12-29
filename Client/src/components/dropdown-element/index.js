import React from 'react';
import styled from 'styled-components';
import Text from '../text';
import Link from '../link';
import tokens from "../../styles/tokens";

const StyledDropdownElement = styled.div`
    background-color: ${tokens.surfaceWhite};
    box-sizing: border-box;
    padding: 0 24px;
    width: auto;
    margin-bottom: 20px;
    display:block;
    position: relative;
    text-decoration: none;

    &:hover span {
        color: ${tokens.orangeSoft}; 
        text-decoration: underline;
    }

    &>a{
        text-decoration: none;
    }

    /* the whole row opens the link, not only its text */
    &>a:after{
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
    }

    @media (max-width: ${tokens.bpTablet}) {
        width: max-content;
        margin: auto;
        margin-bottom: 15px;

        .selected{
            color: ${tokens.orangeSoft};
        }
    }
`;
 
const DropdownElement = props => {
    return(
        <StyledDropdownElement {...props} id={undefined}>
            {props.path 
            
            ?
                <Link to={props.path} langChange={props.langChange} id={props.id}>
                    {props.headerText !== undefined ? <Text className={props.headerTextClass} as="span" lineHeight="1.5" fontWeight={600} fontSize={16}>{props.headerText}</Text> : ""}
                    {props.descriptionText !== undefined && !props.isMobile ? <Text fontSize={14} color={tokens.textMuted}>{props.descriptionText}</Text> : ""}
                </Link>

            :

            props.href &&

                <a href={props.href} id={props.id}>
                    {props.headerText !== undefined ? <Text className={props.headerTextClass} as="span" lineHeight="1.5" fontWeight={600} fontSize={16}>{props.headerText}</Text> : ""}
                    {props.descriptionText !== undefined && !props.isMobile ? <Text fontSize={14} color={tokens.textMuted}>{props.descriptionText}</Text> : ""}
                </a>
            }
            
        </StyledDropdownElement>
    )
}

export default DropdownElement;
