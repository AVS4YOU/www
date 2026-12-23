import React from 'react';
import styled from 'styled-components';
import tokens from "../../styles/tokens";

const StyledWrapper = styled.div`
    max-width: 1440px;
    margin:auto;

    @media (max-width: ${tokens.bp1500}) {
        max-width: 1240px;
        padding: 0 20px;
    }

    @media (max-width: 350px) {
        padding: 0 10px;
    }
`;

const PageContentWrapper = (props) => {
    return(
        <StyledWrapper className={props.className}>
            {props.children}
        </StyledWrapper>
    )
}

export default PageContentWrapper