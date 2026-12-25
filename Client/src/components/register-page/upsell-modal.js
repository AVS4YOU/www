import React from "react";
import { Trans } from "react-i18next";
import tokens from "../../styles/tokens";
import ModalLogoBtn from '../../images/common/logo.svg';
import ModalCloseBtn from '../../images/moneyback/close.svg';
import ModalIndicatorCheck from '../../images/upgrade-now/indicator-check.svg';

// The styles go into the page head. `phoneTop`: distance from the top on a phone, where it differs from the wide one.
export const upsellModalStyles = (phoneTop) => `
  #upsell_modal {display: none;}
  .ModalStyle{
    position: fixed;
    width: 400px;
    min-height: 580px;
    top: 250px;
    left: 0;
    right: 0;
    padding: 35px 15px;
    box-sizing: border-box;
    background-color: ${tokens.surfaceHeader};
    margin: 40px auto;
    z-index: 2;
    text-align: left;
    box-shadow: 0 20px 30px rgba(0, 0, 0, 0.2);
    font-family: sans-serif;
  }
  .link_modal_plt{
    text-decoration: none;
    color:${tokens.textOnDark};
    font-size: ${tokens.fontSize18};
  }
  .headerModal{
    display: -webkit-box;
    display: -webkit-flex;
    display: -ms-flexbox;
    display: flex;
  }
  .headerLogo{
    width: 69px;
    display: table;
  }
  .headerLogoImage{
    position: absolute;
    top: 15px;
    margin-left: 150px;
  }
  .ModalShaerClose{
    margin: 10px 10px 0px;
    width: 50px;
    height: 50px;
    border: none;
    border-radius: 25px;
    position: absolute;
    top: 0;
    right: 0;
    background: none;
  }
  .closeImage{
    width: 18px;
    left: 15px;
  }
  .ModalShaerClose {
    position: absolute;
    right: 0;
    top: 0;
    width: 32px;
    height: 32px;
    opacity: 1;
  }
  .ModalShaerClose:hover {
    opacity: 1;
  }
  .ModalShaerClose:before, .ModalShaerClose:after {
    position: absolute;
    left: 15px;
    content: ' ';
    height: 20px;
    width: 2px;
  }
  .H1ModalShaerText{
    font-size: ${tokens.fontSize40};
    text-align:center;
    color: #f9f9f9;
    margin: 40px 0px 20px 0px;
  }
  .H2ModalShaerText{
    font-size: ${tokens.fontSize22};
    margin: 5px 0px 0px 0px;
    text-align:center;
    color: ${tokens.orangeDeep};
    padding-bottom: 5px;
  }
  .modal-current-price-text{
    font-size: 35px;
    text-align:center;
    color: #f9f9f9;
    padding-bottom: 15px;
    padding-top: 10px;
    margin: 20px 0px 0px 0px;
    font-weight: bold;
  }
  .modal-prev-price-text{
    font-size: 35px;
    text-align:center;
    color: #f65108;
    text-decoration: line-through;
  }
  .ModalShaerText{
    font-size: ${tokens.fontSize16};
    text-align:center;
    color: #f9f9f9;
  }
  .IndicatorCheck{
    background-image: url(${ModalIndicatorCheck});
    width: 17px;
    padding: 5px 15px 10px 10px;
    content: ' ';
    background-repeat: no-repeat;
    background-size: auto;
    margin-right: 5px;
  }
  .Unlimited-Up{
    background-color: ${tokens.brandOrange};
    border: 1px solid ${tokens.brandOrange};
    padding: 20px 25px;
    border-radius: ${tokens.radiusMd};
    color:${tokens.textOnDark};
    max-width: 315px;
    margin-top: 15px;
    text-transform: none;
    display: block;
    margin: auto;
    width: 400px;
    text-decoration: none;
    color:${tokens.textOnDark};
    font-size: ${tokens.fontSize18};
    margin-top: 10px;
  }
  .One-Year{
    max-width: 315px;
    padding: 20px 25px;
    border-radius: ${tokens.radiusMd};
    background-color:${tokens.surfaceHeader};
    border: 1px solid ${tokens.brandOrange};
    margin-top: 10px;
    text-transform: none;
    color:${tokens.textOnDark};
    display: block;
    margin: auto;
    width: 400px;
    text-decoration: none;
    color:${tokens.textOnDark};
    font-size: ${tokens.fontSize18};
    margin-top: 15px;
  }
  @media screen and (max-device-width:${tokens.bpPhoneL}){
    .ModalStyle{
      min-height: 0;
      width: 100%;${phoneTop ? `
      top: ${phoneTop};` : ""}
    }
    .headerLogoImage{
      margin-left: 10px;
      width: 100px;
    }
    .ModalShaerClose{
      margin: 10px 10px 0px;
      width: 50px;
    }
    .Unlimited-Up{
      background-color: ${tokens.brandOrange};
      border: 1px solid ${tokens.brandOrange};
      padding: 20px 25px;
      border-radius: ${tokens.radiusMd};
      color:${tokens.textOnDark};
      margin-top: 15px;
      text-transform: none;
      display: block;
      margin: auto;
      width: 400px;
      text-decoration: none;
      color:${tokens.textOnDark};
      font-size: ${tokens.fontSize20};
      margin-top: 10px;
    }
    .One-Year{
      padding: 20px 25px;
      border-radius: ${tokens.radiusMd};
      background-color:${tokens.surfaceHeader};
      border: 1px solid ${tokens.brandOrange};
      margin-top: 10px;
      text-transform: none;
      color:${tokens.textOnDark};
      display: block;
      margin: auto;
      width: 400px;
      text-decoration: none;
      color:${tokens.textOnDark};
      font-size: ${tokens.fontSize20};
      margin-top: 15px;
    }
  }
`;

// "Upgrade now": hidden, a script of the shop shows it by its ids
export const UpsellModal = ({ t }) => (
  <div className='ModalStyle' id='upsell_modal'>
      <div className='headerModal'>
        <a href ='#' className='headerLogo'>
        <img src={ModalLogoBtn} className='headerLogoImage' alt='logo avs'/>
        </a>
        <button className='ModalShaerClose' id='close_button'>
        <img src={ModalCloseBtn} className='closeImage' alt='close modal'/>
        </button>
      </div>
        <p className='H1ModalShaerText'>{t("Upgrade now")}</p>
        <Trans i18nKey="upsellSubtitle" components={[<p className='H2ModalShaerText' />, <p className='H2ModalShaerText' />]} />
        <p className='modal-current-price-text'>$59.00 <span className='modal-prev-price-text'>$190.00</span></p>
        <p className='ModalShaerText'><span className='IndicatorCheck'></span>{t("upsellUnlimitedAccess")}</p>
        <p className='ModalShaerText'><span className='IndicatorCheck'></span>{t("upsellFreeUpgrades")}</p>
        <p className='ModalShaerText'><span className='IndicatorCheck'></span>{t("upsellOneTimePayment")}</p>
        <a id='replace_button' className='link_modal_plt' href='#'>
        <button className='Unlimited-Up' id='Unlimited'>{t("upsellYes")}</button>
        </a>
        <a id='skip_button' className='link_modal_plt' href='#'>
        <button className='One-Year' id='1Year'>{t("upsellKeep")}</button>
        </a>
    </div>
);
