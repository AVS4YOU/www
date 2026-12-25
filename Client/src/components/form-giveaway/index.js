import React from 'react';
import Text from '../text';
import Button from '../button';
import InputCheckbox from '../input-checkbox';
import InfoPopup from '../info-popup';
import {VideoReMaker} from '../../../static/products-info';

import iconKnowledge from '../../images/giveaway/icon-books.svg'
import iconTips from '../../images/giveaway/icon-tips.svg'
import iconQuestion from '../../images/giveaway/icon-question.svg'
import { FormBase } from "../form-base";
import tokens from "../../styles/tokens";
import styles from "./form-giveaway.module.scss";

class FormGiveaway extends FormBase {
    constructor(props) {
        super(props, ["name", "email"]);

        this.checkboxErrorText = "Please agree to receive your free license key.";
    }

    verifyData = () => {
        const isNameRight = this.verifyField("name");
        const isEmailRight = this.verifyField("email");
        const isChecked = this.verifyCheckbox();

        return isNameRight && isEmailRight && isChecked && this.state.recaptchaValue.length > 0;
    }

    request = () => {
        if (this.verifyData()) {
            this.sendForm({
                name: this.state.name.value,
                email: this.state.email.value,
            }, "https://api-post-form-data.avs4you.com/users/");
        }
    };

    // Another service than the forms API: its answer is not read, only whether it accepted the request
    isMailError = () => false;

    render() {

        return (
            <div className={styles.form}>
                {this.state.formSended
                    ?
                    <div>
                    <div className='headerThank'>
                    <Text
                        fontSize={37}
                        fontWeight={700}
                        color="#181C47" >
                        Thank you!
                    </Text>
                    </div>
                    <div className='headerVersion'>
                    <Text
                        fontSize={17}
                        fontWeight={600}
                        color="#181C47" >
                        Download the full version of AVS Video ReMaker {VideoReMaker.version}
                    </Text>
                    </div>
                    <Button
                            className="getCouponButton"
                            href="https://www.avs4you.com/downloads/GOTD/GOTD_22.09/AVSVideoReMaker.exe"
                            backgroundColor="orange"
                            padding="13px 0"
                            fontSize={18}
                        >
                            Download the full version
                        </Button>
                        <hr />
                    <Text
                        fontSize={24}
                        fontWeight={700}
                        color="#181C47" >
                        Helpful resources
                    </Text>
                    <div className="list-help">
              <div className="help-item"><div className="help-img"><img src={iconKnowledge}/></div><Text className="help-text" color={tokens.textBlack} fontSize={15} fontWeight={400}><a href="https://onlinehelp.avs4you.com/avs-video-remaker/">Knowledge centre</a></Text></div>
              <div className="help-item"><div className="help-img"><img src={iconTips}/></div><Text className="help-text" color={tokens.textBlack} fontSize={15} fontWeight={400}><a href="https://www.avs4you.com/guides/video.aspx">Tips & tricks</a></Text></div>
              <div className="help-item"><div className="help-img"><img src={iconQuestion}/></div><Text className="help-text" color={tokens.textBlack} fontSize={15} fontWeight={400}>Got a question or an idea? <a href="https://support.avs4you.com/login.aspx">Contact us</a></Text></div>
            </div>
                </div>

                    
                    :

                    <div>
                    <Text
                        className="getStarted"
                        fontSize={37}
                        fontWeight={700}
                        color="#181C47" >
                        Get started for free!
                    </Text>
                    <Text
                        fontSize={17}
                        fontWeight={600}
                        color="#181C47" >
                        Please, fill in the form and get a free license key for your PC 
                    </Text>
                        <div className="inputsWrapper">
                            {this.renderInput("name", { inputLabel: this.props.nameAuthor, required: true })}
                            {this.renderInput("email", { inputLabel: this.props.emailAddressText, required: true })}
                        </div>

                        {this.renderRecaptcha()}
                        

                        <div className="checkBoxWrapper">
                    <InputCheckbox
                        tabIndex="0"

                        inputName="checkbox"
                        inputLabel={this.props.checkboxGiveaway}

                        value={this.state.checkbox.value}
                        inputClassName={this.state.checkBoxClassName}
                        errorText={this.checkboxErrorText}
                        onChange={this.onChangeCheckbox}

                        className="formCheckbox"
                        required={true}
                    />
                   <Text
                        fontSize={14}
                        fontWeight={400}
                        color="#241C15" >
                        By providing my personal data I agree to be informed about AVS4YOU software deals via email.
                    </Text>

                    {this.state.infoIsShown && <InfoPopup closePopupFunction={this.closePopupFunction}></InfoPopup>}
                </div>

                        <Button
                            tabIndex="0"
                            className="getCouponButton"
                            onClick={this.onClick}
                            backgroundColor="orange"
                            padding="13px 0"
                            fontSize={18}
                            id={this.props.buttonTextSendId}
                        >
                            {this.props.buttonTextSend}
                        </Button>
                        {this.renderSendError()}
                    </div>

                }
            </div>
        )
    }
}

export default FormGiveaway;
