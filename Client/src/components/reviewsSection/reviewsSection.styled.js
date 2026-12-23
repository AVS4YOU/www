import styled, {css} from "styled-components";
import tokens from "../../styles/tokens";

const column = css`
  display: flex;
  flex-direction: column;
  align-items: center;
`

// What differs between the looks: "dark" and "light" are full-width bands, "card" is a dark block
// with rounded corners inside the page column.

const sectionLooks = {
  dark: css`
    padding: 122px 96px 112px 96px;
    background: ${tokens.surfaceHeader};

    @media screen and (max-width: ${tokens.bp800}) {
      padding: 80px 96px;
    }

    @media screen and (max-width: ${tokens.bp750}) {
      padding: 80px 40px;
    }

    @media screen and (max-width: ${tokens.bp400}) {
      padding: 48px 16px;
    }
  `,
  light: css`
    padding: 112px 96px;
    background: ${tokens.surfaceGreyXs};

    @media screen and (max-width: ${tokens.bp800}) {
      padding: 88px 96px;
    }

    @media screen and (max-width: ${tokens.bp500}) {
      padding: 48px 16px;
    }
  `,
  card: css`
    padding: 122px 134px 116px 136px;
    border-radius: ${tokens.radius50};
    background: ${tokens.surfaceHeader};
    ${column}
    gap: 16px;

    @media screen and (max-width: 900px) {
      padding: 80px 56px;
    }

    @media screen and (max-width: ${tokens.bpPhoneL}) {
      border-radius: ${tokens.radius20};
    }

    @media screen and (max-width: ${tokens.bp500}) {
      padding: 48px 16px 36px 16px;
    }
  `,
}

const titleLooks = {
  dark: css`
    color: ${tokens.textOnDark};
  `,
  light: css`
    color: var(--text-black, #1E272E);
  `,
  card: css`
    font-family: ${tokens.fontLanding};
    color: ${tokens.textOnDark};
  `,
}

// The carousel of the two bands; they narrow it to 450px at different widths
const bandCarousel = (narrowWidth) => css`
  .slick-review {
    width: 100%;
    height: 240px;
  }

  .carousel-item {
    padding: 0 15px;
  }

  .slick-list {
    margin: 0 -15px;
  }

  .slick-dots {
    bottom: -43px;
  }

  @media screen and (max-width: ${tokens.bpDesktop}) {
    max-width: 950px;
    margin: 0 auto;

    .slick-review {
      height: 270px;
    }
  }

  @media screen and (max-width: ${tokens.bp1100}) {
    max-width: 570px;

    .slick-review {
      height: 235px;
    }
  }

  @media screen and (max-width: ${narrowWidth}) {
    max-width: 450px;

    .slick-review {
      height: 180px;
    }
  }

  @media screen and (max-width: ${tokens.bp650}) {
    max-width: 256px;

    .slick-review {
      height: 240px;
    }

    .carousel-wrapper {
      padding-top: 24px;
    }
  }
`

const carouselLooks = {
  dark: bandCarousel(tokens.bpTabletS),
  light: css`
    ${bandCarousel(tokens.bp750)}

    path {
      fill: #E2E2E2;
    }
  `,
  card: css`
    .slick-review {
      width: 93%;
      height: 230px;
      border-radius: ${tokens.radius20};
    }

    @media screen and (max-width: ${tokens.bpDesktop}) {
      .slick-review {
        height: 290px;
      }
    }

    @media screen and (max-width: ${tokens.bp1300}) {
      .slick-review {
        height: 260px;
      }
    }

    @media screen and (max-width: ${tokens.bpLaptop}) {
      .slick-review {
        height: 225px;
      }
    }

    @media screen and (max-width: ${tokens.bp1100}) {
      max-width: 570px;
      margin: 0 auto;

      .slick-review {
        border-radius: 0;
      }
    }

    @media screen and (max-width: ${tokens.bpTabletS}) {
      max-width: 450px;

      .slick-review {
        height: 170px;
      }
    }

    @media screen and (max-width: ${tokens.bp650}) {
      max-width: 300px;

      .slick-review {
        width: 100%;
        height: 270px;
      }

      .carousel-wrapper {
        padding-top: 18px;
      }
    }
  `,
}

export const ReviewsSectionStyled = styled.section`
  ${({look}) => sectionLooks[look]}

  * {
    box-sizing: border-box;
  }
`

export const ReviewsSectionContainer = styled.div`
  max-width: 1162px;
  margin: 0 auto;
  ${column}
  gap: 16px;

  @media screen and (max-width: ${tokens.bp800}) and (min-width: 401px) {
    gap: 0;
  }
`

export const ReviewsSectionHeading = styled.p`
  margin: 0 0 40px 0;
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize28};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 56px;
  }

  @media screen and (max-width: ${tokens.bp400}) {
    margin-bottom: 24px;
  }
`

export const ReviewsSectionTitleWrapper = styled.div`
  ${column}
  gap: 24px;

  ${({look}) => look !== "card" && css`
    @media screen and (max-width: ${tokens.bp800}) {
      gap: 23px;
    }
  `}

  @media screen and (max-width: ${tokens.bp400}) {
    gap: 16px;
  }
`

export const ReviewsSectionTitle = styled.h2`
  margin: 0;
  ${({look}) => titleLooks[look]}
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  text-align: center;

  @media screen and (max-width: ${tokens.bpTabletS}) {
    font-size: ${tokens.fontSize20};
    font-weight: ${tokens.fontWeightSemibold};
  }

  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize16};
  }
`

export const ReviewsSectionTitleBlock = styled.span`
  color: ${tokens.brandOrange};
  margin: 0 8px;
`

export const ReviewsSectionStars = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`

export const ReviewsSectionUsers = styled.img`
  ${({look}) => look !== "card" && css`
    @media only screen and (max-width: ${tokens.bp800}) and (min-width: 401px) {
      margin: 13px 0 2px 0;
    }
  `}
`

export const ReviewsSectionCount = styled.p`
  margin: 0;
  color: ${tokens.textMuted};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;

  span {
    margin-right: 6px;
  }

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

export const ReviewsSectionCarouselWrapper = styled.div`
  width: 100%;

  .slick-review {
    margin: 0 auto;
    border: 1px solid var(--text-grey-xs, ${tokens.greyLight});
    background: var(--bg-white, ${tokens.surfaceWhite});
    overflow: hidden;
  }

  ${({look}) => carouselLooks[look]}

  @media screen and (max-width: ${tokens.bp650}) {
    .quotes {
      display: none;
    }

    .carousel-wrapper {
      padding-right: 0;
      padding-left: 0;
    }
  }
`
