import React from 'react';
import styled from 'styled-components';
import Text from '../text';
import tokens from "../../styles/tokens";

const StyledFreeFlag = styled.div`
    display: block;

    .firstFlagPartWrapper{
        display: flex;
    }

    span {
        font-size: ${tokens.fontSize13};
        color: ${tokens.textOnDark};
    }

    .flagContent{
        background-color: ${tokens.orangeSoft};
        padding: 2px 20px;
        padding-right: 17px;
        display: inline-flex;
    }

    .firstFlagPart{
        content: "";
        display: block;
        top: 0;
        right: -13px;
        margin: 0;
        border-color: ${tokens.orangeSoft} transparent ${tokens.orangeSoft} ${tokens.orangeSoft};
        border-style: solid;
        border-width: 11px 10px 11px 0;
    }

    .secondFlagPart{
        content: '';
        border: 7px solid transparent;
        border-top: 7px solid ${tokens.orangeDeep};
        border-right: 7px solid ${tokens.orangeDeep};
        width: 0px;
    }
`;

const FreeFlag = (props) => {
    return (
        <StyledFreeFlag className={props.className}>
            <div className='firstFlagPartWrapper'>
                <div className='flagContent'>
                    <Text as="span" >{props.children}</Text>
                </div>
                <div className='firstFlagPart'></div>
            </div>
            {!props.disableSecondPart && <div className='secondFlagPart'></div>}
        </StyledFreeFlag>
    )
}


export default FreeFlag;