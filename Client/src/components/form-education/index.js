import React from 'react';
import styled from "styled-components";
import Text from '../text';
import Link from '../link';
import Button from '../button';
import InfoPopupForm from '../info-popup-form';
import { FormBase, messageFormStyles } from "../form-base";
import tokens from "../../styles/tokens";

const StyledForm = styled.div`
    ${messageFormStyles}
    background-color: ${tokens.surfaceCream};

    .agreeTermsWrapper{
        max-width:190px;
        margin-top: 16px;
    }

    .smallText{
        color:${tokens.textMuted};
        font-size:${tokens.fontSize12};
    }

    .inputsWrapper.two{
        grid-template-columns: 1fr 1fr;
    }

    .formInput{
        position:relative;
        z-index:1;

        &.textArea .main-input{
            position: relative;
            z-index: 1;
        }

        &.focus{
            .label-input{
                background-color:transparent;
                z-index:1;

                &:before{
                    content: "";
                    width: 100%;
                    height: 1px;
                    background-color: ${tokens.surfaceWhite};
                    display: block;
                    top: 7px;
                    position: absolute;
                    z-index: -1;
                    left: 0;
                    right: 0;
                    margin: auto;
                }
            }
        }
    }

    @media (max-width: ${tokens.bpTabletS}) {
        .inputsWrapper.two{
            grid-template-columns: 1fr;
        }
    }
`;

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

    // The "sent" message is shown whatever the server answers
    isMailError = () => false;

    render() {
        return (
            <StyledForm>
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
                        <div className="agreeTermsWrapper">
                            <Text className="smallText">
                        {this.props.formAgreeTermsWrapper} <Link id={this.props.id} to="/privacy.aspx" target="_blank">{this.props.formAgreeLink}</Link>.
                            </Text>
                        </div>
                    </div>
                }
            </StyledForm>
        )
    }
}

export default FormEducation;
