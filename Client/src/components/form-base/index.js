import React from 'react';
import { css } from "styled-components";
import ReCAPTCHA from "react-google-recaptcha";
import Text from '../text';
import Input from '../input';
import iconNotice from '../../images/common/icons/alert-icon.svg'
import {RecaptchaKeys, AjaxUrls} from '../../../static/static-data';
import tokens from "../../styles/tokens";

// What all forms of the site share: the state of the fields, their checks, reCAPTCHA and the
// requests to the forms API. A form extends FormBase, names its fields and has its own
// `request` (the data to send) and `render`.

/**
* Enum for the status of a form field.
* @readonly
*/
export const ErrorStatus = Object.freeze({
    NoError: 0,
    Empty: 1,
    Incorrect: 2
});

const regexpEmail = new RegExp('^(([^<>()[\\]\\\\.,;:\\s@\\"]+(\\.[^<>()[\\]\\\\.,;:\\s@\\"]+)*)|(\\".+\\"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$', 'i');

// The styles of the forms with the "Write a message" layout: education, partners, support
export const messageFormStyles = css`
    box-shadow: ${tokens.shadowPanel};
    padding: 40px;
    width: 100%;
    box-sizing: border-box;
    margin: auto;
    margin-top: 30px;
    display: block;

    .notice{
        display: grid;
        grid-gap: 14px;
        grid-template-columns: 12px 1fr;
        align-items: center;
        padding-left: 12px;
        margin-top: -15px;
        padding-bottom: 20px;
    }

    .notice.sendError{
        margin-top: 15px;
        padding-bottom: 0;
    }

    .formHeader{
        color:#161922;
        font-size:${tokens.fontSize24};
        padding-bottom: 25px;
        font-weight:${tokens.fontWeightSemibold};
    }

    .recaptchaWrapper{
        margin-bottom: 24px
    }

    .inputsWrapper{
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        grid-gap: 20px;
    }

    .formInput{
        width: 100%;
        margin: 0;
        margin-bottom: 25px;

        &.textArea .main-input{
            max-width: 100%;
            min-width: 100%;
            height:160px;
        }
    }

    .main-input{
        border-color: ${tokens.borderControl};
    }

    .errorBlock{

        &:before{
            content: none;
        }
    }

    @media (max-width: ${tokens.bpTabletS}) {
        .inputsWrapper{
            grid-template-columns: 1fr;
            grid-gap:0;
        }

        .formHeader{
            font-size:${tokens.fontSize18};
        }
    }

    @media (max-width: ${tokens.bpPhone}) {
        padding: 20px;

        .formHeader{
            text-align:center;
        }
    }
`;

export class FormBase extends React.Component {
    // fieldNames: the text fields of the form
    constructor(props, fieldNames) {
        super(props);

        this.state = {
            checkbox: { value: false, status: ErrorStatus.NoError },
            checkBoxClassName: "",
            formSended: false,
            recaptchaValue: "",
            errorNotice: true,
            sendError: false,
        };

        fieldNames.forEach((name) => {
            this.state[name] = { value: "", status: ErrorStatus.NoError, inputClassName: "" };
        });

        this.errorTexts = {};
        this.recaptchaRef = React.createRef();
    }

    isEmpty = (value) => {
        return !value || !value.length;
    }

    isEmailInvalid = (value) => {
        return !value.match(regexpEmail)
    }

    validate = (inputName, value) => {
        switch (inputName) {
            case "checkbox":
                return value ? ErrorStatus.NoError : ErrorStatus.Empty;
            case "name":
                return this.isEmpty(value) ? ErrorStatus.Empty : ErrorStatus.NoError;
            case "email":
                if (this.isEmpty(value))
                    return ErrorStatus.Empty;
                else if (this.isEmailInvalid(value))
                    return ErrorStatus.Incorrect;
                else
                    return ErrorStatus.NoError;
            default:
                return ErrorStatus.NoError;
        }
    }

    // Shows the status of a field and returns true when the field is right
    verifyField = (inputName) => {
        const status = this.validate(inputName, this.state[inputName].value);
        this.showStatus(inputName, status);

        return status === ErrorStatus.NoError;
    }

    verifyCheckbox = () => {
        const isChecked = this.validate("checkbox", this.state.checkbox.value) === ErrorStatus.NoError;
        this.updateCheckboxClassName(isChecked ? "" : "error");

        return isChecked;
    }

    // Every field is checked before the answer, so that all the errors are shown at once
    verifyData = () => {
        const isNameRight = this.verifyField("name");
        const isEmailRight = this.verifyField("email");

        return isNameRight && isEmailRight && this.state.recaptchaValue.length > 0;
    }

    showStatus = (inputName, status) => {
        this.setError(inputName, status);
        this.updateInputClassName(inputName, status);
        this.updateErrorText(inputName, status);
    }

    updateInputClassName = (inputName, status) => {
        if (status === ErrorStatus.Empty) {
            this.setFocusInput(inputName, "error");

        } else if (status === ErrorStatus.Incorrect) {
            this.setFocusInput(inputName, "focus error");

        } else if (this.state[inputName].value) {
            this.setFocusInput(inputName, "focus");

        } else {
            this.setFocusInput(inputName, "");
        }
    }

    updateErrorText = (inputName, status) => {
        switch (status) {
            case ErrorStatus.Empty:
                this.errorTexts[inputName] = `${inputName} is empty`;
                break
            case ErrorStatus.Incorrect:
                this.errorTexts[inputName] = `${inputName} is incorrect`;
                break
            default:
                break
        }
    }

    updateField = (inputName, change) => {
        const field = this.state[inputName];

        if (!field) throw new Error("Unknown name");

        this.setState({
            [inputName]: { ...field, ...change }
        });
    }

    setInputData = (inputName, value) => {
        this.updateField(inputName, { value: value });
    }

    setError = (inputName, newStatus) => {
        if (!this.state[inputName] || this.state[inputName].status !== newStatus) {
            this.updateField(inputName, { status: newStatus });
        }
    }

    setFocusInput = (inputName, className) => {
        this.updateField(inputName, { inputClassName: className });
    }

    updateCheckboxClassName = (className) => {
        this.setState({
            checkBoxClassName: className
        })
    }

    onChangeInput = (e) => {
        this.setInputData(e.target.name, e.target.value);
    }

    onChangeCheckbox = (e) => {

        if (e.target.checked) {
            this.setError(e.target.name, ErrorStatus.NoError);

            this.updateCheckboxClassName("");
        } else {
            this.setError(e.target.name, ErrorStatus.Empty);
        }

        this.setInputData(e.target.name, e.target.checked);
    }

    onChangeRecaptcha = () => {
        this.setState({
            recaptchaValue: this.recaptchaRef.current.getValue(),
            errorNotice: true
        })
    }

    // An empty field is an error only when the form is sent
    onBlurInput = (e) => {
        let status = ErrorStatus.NoError;

        if (e.target.name === "email" && e.target.value && this.isEmailInvalid(e.target.value)){
            status = ErrorStatus.Incorrect;
        }

        this.showStatus(e.target.name, status);
    }

    onFocusInput = (e) => {
        this.setError(e.target.name, ErrorStatus.NoError);
        this.setFocusInput(e.target.name, "focus")
    };

    onKeyPress = (event) => {
        if (event.key === "Enter") {
            this.request();
        }
    };

    showNotice = () => {
        this.setState({
            errorNotice: this.state.recaptchaValue.length > 0
        })
    };

    onClick = () => {
        this.request();
        this.showNotice();
    };

    isMailError = (responseText) => {
        return responseText.indexOf("Error") > -1;
    }

    onSended = () => {
        this.setState({
            formSended: true
        })
        console.log("Email sended")
    }

    // The request was not accepted: say so, and ask for a new reCAPTCHA answer, because the server
    // has already used this one
    onSendError = () => {
        if (this.recaptchaRef.current) {
            this.recaptchaRef.current.reset();
        }

        this.setState({
            sendError: true,
            recaptchaValue: ""
        })
    }

    sendForm = async (data, url = AjaxUrls.domain + "api/email") => {
        this.setState({
            sendError: false
        })

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json;charset=utf-8'
                },
                body: JSON.stringify(data),
            });

            let responseText = await response.text();

            if (!response.ok || this.isMailError(responseText)) {
                console.log(responseText)
                this.onSendError();
            } else {
                this.onSended();
            }

        } catch (error) {
            console.log(error)
            this.onSendError();
        }
    }

    // A text field of the form; the label and the other differences come in `props`
    renderInput = (name, props) => (
        <Input
            tabIndex="0"
            inputName={name}
            value={this.state[name].value}
            inputClassName={this.state[name].inputClassName}
            errorText={this.errorTexts[name]}
            onKeyPress={this.onKeyPress}
            onChange={this.onChangeInput}
            onBlur={this.onBlurInput}
            onFocus={this.onFocusInput}
            className="formInput"
            {...props}
        />
    )

    renderRecaptcha = () => (
        <>
            <div className="recaptchaWrapper">
                <ReCAPTCHA
                    ref={this.recaptchaRef}
                    onChange={this.onChangeRecaptcha}
                    sitekey={RecaptchaKeys.public}
                />
            </div>
            {this.state.errorNotice ? null :
                <div className="errorBlock notice"><img width="15px" src={iconNotice}/><Text fontSize={13} fontWeight={500}>reCAPTCHA is required</Text></div>
            }
        </>
    )

    // Shown under the button when the request was not accepted; the page gives the text in `sendErrorText`
    renderSendError = () => (
        this.state.sendError
            ? <div className="errorBlock notice sendError" role="alert"><img width="15px" src={iconNotice} alt=""/><Text fontSize={13} fontWeight={500}>{this.props.sendErrorText}</Text></div>
            : null
    )
}
