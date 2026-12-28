import React from 'react';
import styled from 'styled-components';
import Text from '../text'
import Quote from '../../images/common/review-carousel/quote.svg'
import tokens from "../../styles/tokens";

const StyledItem = styled.div`
    &.rewWrapper{
        display: table !important;
    }

    .avatar{
        background-image: url(${props => props.avatar});
        background-size: 146px;
        background-repeat: no-repeat;
        background-position: 50%;
        height:150px;
        z-index:2;
        position:relative;

    }

    .quote{
        position: relative;
        display: table-cell;
        width: 160px;
        vertical-align: middle;

        &:before{
            content: '';
            display: block;
            background-image: url(${Quote});
            background-repeat: no-repeat;
            background-size: 100%;
            background-position: 50%;
            width:42px;
            height: 42px;
            z-index:1;
            position:absolute;
        }
    }

    .rewTextWrapper{
        display: table-cell;
        vertical-align: middle;
        padding-left: 46px;
    }

    .name{
        text-align: center;
        padding-top: 10px;
    }

    .reviewHeader{
        padding-bottom: 10px;
    }

    .reviewText{
        line-height: 1.7;
    }

    @media (max-width: ${tokens.bp750}) {
        &.rewWrapper{
            display: block !important;
        }

        .quote{
            max-width: 150px;
            margin: auto;
            padding-bottom: 15px;
        }

        .reviewHeader{
            font-size: ${tokens.fontSize24};
            color: ${tokens.orangeSoft};
            text-align: center;
            font-weight: ${tokens.fontWeightMedium};
        }

        .reviewText{
            text-align: center;
        }
    }
`;

const ReviewCarouselItem = (props) => {
    return(
        <StyledItem id={props.id} className="rewWrapper" {...props}>
            <div className="quote">
                <div className="avatar"></div>
                <Text className="name" color={tokens.textGreyS} fontSize={16}>{props.name}</Text>
            </div>
            <div className="rewTextWrapper">
                <Text fontWeight={600} fontSize={30} color={tokens.textBlack} className="reviewHeader">{props.revHeader}</Text>
                <Text className="reviewText" color={tokens.textReviews}>{props.revText}</Text>
            </div>
        </StyledItem>
    )
}

export default ReviewCarouselItem;