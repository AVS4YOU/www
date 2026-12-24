import React from 'react';
import styled from "styled-components";
import Text from '../text';
import Button from '../button';
import InputCheckbox from '../input-checkbox';
import InfoPopup from '../info-popup';
import { FormBase } from "../form-base";
import tokens from "../../styles/tokens";

const StyledForm = styled.div`

    .checkBoxWrapper{
        display: grid;
        grid-template-columns: auto 1fr;
        grid-gap: 5px;
        margin-top: 10px;
        position: relative;
    }

    .inputsWrapper, .formCheckbox {   
        
        .focus{
            .main-input{
                
            }
    
            .label-input{
                font-size: ${tokens.fontSize11};
                top: 2px;
                left: 17px;
                color: ${tokens.blueLabel};
                padding: 0;
            }
        }

        .error{
            color:${tokens.danger};
        }

        .errorBlock{
            bottom: -57px;
            padding: 15px;
            background-color:${tokens.surfaceWhite};
            background-position: 12px 50%;
            border-radius: ${tokens.radiusMd};
            padding-left: 37px;

            border: none;
            padding: 15px 15px 15px 37px;
            background-size: 15px;

            p{
                color:${tokens.textInk};
            }
        }
        
        .main-input{
            padding: 16px 16px 8px;
        }
    }

    .formCheckbox{
        .errorBlock{
            bottom: -80px;
        }
    }

    .recaptchaWrapper{
        margin-top: 18px;
    }

    .sendError{
        display: grid;
        grid-gap: 10px;
        grid-template-columns: 15px 1fr;
        align-items: center;
        margin-top: 12px;
    }

    @media (max-width: 360px) {

    }
`;

class FormGetCoupon extends FormBase {
    constructor(props) {
        super(props, ["email"]);

        this.checkboxErrorText = "you need agree with policy";
    }

    verifyData = () => {
        const isEmailRight = this.verifyField("email");
        const isChecked = this.verifyCheckbox();

        return isEmailRight && isChecked && this.state.recaptchaValue.length > 0;
    }

    request = () => {
        if (this.verifyData()) {
            this.sendForm({
                UserEmail: this.state.email.value,
                MailPatternName: "en-get-coupon.html",
                MailType: "getCoupon",
                RecaptchaValue: this.state.recaptchaValue
            });
        }
    };

    // An empty address is an error already when the field loses the focus
    onBlurInput = (e) => {
        this.showStatus(e.target.name, this.validate(e.target.name, e.target.value));
    }

    // Without the "reCAPTCHA is required" notice of the other forms
    onClick = () => {
        this.request();
    };

    onSended = () => {
        this.props.toShowInfoPopup();
    }

    render() {
        return (
            <StyledForm>
                <div className="inputsWrapper">
                    {this.renderInput("email", { inputLabel: this.props.t("Email address"), required: true })}
                </div>

                <Button
                    tabIndex="0"
                    className="getCouponButton mobile"
                    onClick={this.onClick}
                    backgroundColor="orange"
                    padding="13px 24px"
                    fontSize={14}
                    textTransform="uppercase"
                >
                    {this.props.t("Get coupon")}
                </Button>
                {this.renderSendError()}

                {this.renderRecaptcha()}

                <div className="checkBoxWrapper">
                    <InputCheckbox
                        tabIndex="0"

                        inputName="checkbox"

                        value={this.state.checkbox.value}
                        inputClassName={this.state.checkBoxClassName}
                        errorText={this.checkboxErrorText}
                        onChange={this.onChangeCheckbox}

                        className="formCheckbox"
                        required={true}
                    />
                    <Text
                        fontSize={12}
                        fontWeight={300}
                        color={tokens.textOnDark} >
                        {this.props.t("I agree that my personal data may be collected, used and processed in accordance with the privacy policy")}
                    </Text>
                    {this.state.infoIsShown && <InfoPopup closePopupFunction={this.closePopupFunction}></InfoPopup>}
                </div>
            </StyledForm>
        )
    }
}

export default FormGetCoupon;