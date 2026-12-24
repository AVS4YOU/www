import React from 'react';
import Text from '../text';
import Button from '../button';
import InputCheckbox from '../input-checkbox';
import InfoPopup from '../info-popup';
import { FormBase } from "../form-base";
import tokens from "../../styles/tokens";
import styles from "./form-get-coupon.module.scss";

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
            <div className={styles.form}>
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
            </div>
        )
    }
}

export default FormGetCoupon;