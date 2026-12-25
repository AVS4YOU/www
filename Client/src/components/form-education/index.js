import React from 'react';
import { Trans } from "react-i18next";
import Text from '../text';
import Link from '../link';
import Button from '../button';
import InfoPopupForm from '../info-popup-form';
import { FormBase } from "../form-base";
import styles from "./form-education.module.scss";

class FormEducation extends FormBase {
    constructor(props) {
        super(props, ["name", "email", "comment", "occupation", "institution", "subscriptions"]);
    }

    request = () => {
        if (this.verifyData()) {
            this.sendForm({
                UserEmail: this.state.email.value,
                UserName: this.state.name.value,
                Comment: this.state.comment.value,
                numOfSubs: this.state.subscriptions.value,
                Occupation: this.state.occupation.value,
                Institution: this.state.institution.value,
                RecaptchaValue: this.state.recaptchaValue,
                MailPatternName: "ru-education.html",
                MailType: "education"
            });
        }
    };

    render() {
        return (
            <div className={styles.form}>
                {this.state.formSended
                    ?
                    <InfoPopupForm />
                    : <div>
                        <Text as="h2" className="formHeader">
                            {this.props.formHeader}
                        </Text>
                        <div className="inputsWrapper two">
                            {this.renderInput("name", { inputLabel: this.props.formName, required: true })}
                            {this.renderInput("email", { inputLabel: this.props.formEmailAddress, required: true })}
                        </div>
                        <div className="inputsWrapper">
                            {this.renderInput("occupation", { inputLabel: this.props.formOccupation })}
                            {this.renderInput("institution", { inputLabel: this.props.formInstitution })}
                            {this.renderInput("subscriptions", { inputLabel: this.props.formNumberOfSub })}
                        </div>
                        {this.renderInput("comment", { as: "textarea", inputLabel: "", placeholder: this.props.formComment, className: "formInput textArea" })}

                        {this.renderRecaptcha()}

                        <Button
                            tabIndex="0"
                            className="getCouponButton"
                            onClick={this.onClick}
                            backgroundColor="blue"
                            padding="13px 24px"
                            fontSize={14}
                            textTransform="uppercase"
                            id={this.props.formButtonId}
                        >
                            {this.props.formButton}
                        </Button>
                        {this.renderSendError()}
                        <div className="agreeTermsWrapper">
                            <Text className="smallText">
                        <Trans i18nKey="formAgreeTerms" components={[<Link id={this.props.id} to="/privacy.aspx" target="_blank" />]} />
                            </Text>
                        </div>
                    </div>
                }
            </div>
        )
    }
}

export default FormEducation;
