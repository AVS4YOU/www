import React from 'react';
import styled from "styled-components";
import Text from '../text';
import Button from '../button';
import InfoPopupForm from '../info-popup-form';
import { FormBase, messageFormStyles } from "../form-base";
import tokens from "../../styles/tokens";

const StyledForm = styled.div`
    ${messageFormStyles}
    background-color: ${tokens.surfaceWhite};
`;

class FormPartners extends FormBase {
    constructor(props) {
        super(props, ["name", "email", "comment", "subscriptions"]);
    }

    request = () => {
        if (this.verifyData()) {
            this.sendForm({
                UserEmail: this.state.email.value,
                UserName: this.state.name.value,
                Comment: this.state.comment.value,
                numOfSubs: this.state.subscriptions.value,
                RecaptchaValue: this.state.recaptchaValue,
                MailPatternName: "ru-reseller.html",
                MailType: "reseller"
            });
        }
    };

    // Here "reCAPTCHA is required" stays until the next try to send the form
    onChangeRecaptcha = () => {
        this.setState({
            recaptchaValue: this.recaptchaRef.current.getValue()
        })
    }

    // The "sent" message is shown whatever the server answers
    isMailError = () => false;

    render() {

        return (
            <StyledForm>
                {this.state.formSended
                    ?
                    <InfoPopupForm />
                    :
                    <div>
                        <Text as="h2" className="formHeader">
                            {this.props.formHeader}
                        </Text>
                        <div className="inputsWrapper">
                            {this.renderInput("name", { inputLabel: this.props.nameAuthor, required: true })}
                            {this.renderInput("email", { inputLabel: this.props.emailAddressText, required: true })}
                            {this.renderInput("subscriptions", { inputLabel: this.props.numberOfSubscriptions })}
                        </div>
                        {this.renderInput("comment", { as: "textarea", inputLabel: "", placeholder: this.props.comment, className: "formInput textArea" })}
                        {this.renderRecaptcha()}

                        <Button
                            tabIndex="0"
                            className="getCouponButton"
                            onClick={this.onClick}
                            backgroundColor="blue"
                            padding="13px 24px"
                            fontSize={14}
                            textTransform="uppercase"
                            id={this.props.buttonId}
                        >
                            {this.props.buttonTextSend}
                        </Button>
                    </div>

                }
            </StyledForm>
        )
    }
}

export default FormPartners;
