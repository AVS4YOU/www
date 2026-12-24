import React, { memo } from 'react';
import styled, {css} from 'styled-components';
import Text from '../text';
import tokens from "../../styles/tokens";

const SelectedStyles = css`
    background-color:${tokens.brandOrange};
`;

const StyledButton = styled.div`
    border-radius:${tokens.radiusPill};
    cursor: pointer;
    display: table-cell;
    text-align: center;
    line-height: 47px;
    padding: 0 50px;
    
    
    ${props => props.selected && `background-color:${tokens.brandOrange};`}

    &:hover .selectorText{
        text-decoration: underline;   
    }

    .selectorText{
        line-height: 47px; 
        pointer-events: none;
        ${props => props.selected ? `color: ${tokens.textOnDark}` : `color:${tokens.textBlack}`};
    }

    @media (max-width: ${tokens.bp1024}) {
        &:hover{
            text-decoration: none;
        }
    }

    ${props => props.selected && SelectedStyles}
    
`;

const StyledCategorySelector = styled.div`
    background-color: ${tokens.surfaceGreyS};
    display: table;
    width: auto;
    margin: auto;
    padding:3px;
    border-radius:${tokens.radiusPill};

    .buttonWrapper{
        display: table-cell;
        align-items: center;
    }
`;

const CategorySelectorComponent = ({
    widthButtonsWrapper = 480,
    ...rest
}) => {
    const props = { widthButtonsWrapper, ...rest };

    const renderButtons = props.buttonNames.map((item, index) => (
        <StyledButton id={index} className={[index === props.currentContentIndex && "selected", "top-button"]} key={index + "-CategorySelectorButton"} selected={index === props.currentContentIndex} onClick={props.onClick}>
            <Text className="selectorText">{item}</Text>
        </StyledButton>
    ));

    return(
        <StyledCategorySelector className="top-selector-buttons-wrapper" {...props}>
            {renderButtons}
        </StyledCategorySelector>
    )
}

export default memo(CategorySelectorComponent);
