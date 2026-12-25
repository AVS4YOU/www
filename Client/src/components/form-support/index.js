import React from 'react';
import { Trans } from "react-i18next";
import styled from "styled-components";
import Text from '../text';
import Link from '../link';
import Button from '../button';
import CloseIcon from '../../images/common/icons/close-popup.svg';
import InfoPopupForm from '../info-popup-form';
import { FormBase, messageFormStyles } from "../form-base";
import {AjaxUrls} from '../../../static/static-data';
import tokens from "../../styles/tokens";

const StyledForm = styled.div`
    ${messageFormStyles}
    background-color: ${tokens.surfaceWhite};

    .filesFormatWrapper{
        max-width:500px;
        margin-bottom: 24px;
        margin-top: 10px;
    }

    .agreeTermsWrapper{
        max-width:190px;
        margin-top: 16px;
    }

    .smallText{
        color:${tokens.textMuted};
        font-size:${tokens.fontSize12};
    }

    .attachFileWrapper{
        display:flex;
        align-items: center;

        input{
            opacity: 0;
            visibility: hidden;
            position: absolute;
        }

        .removeFile{
            display:none;
            background-image: url(${CloseIcon});
            background-size: contain;
            background-repeat: no-repeat;
            background-position:50%;
            width:16px;
            height:16px;
            margin-left: 10px;
            cursor:pointer;
        }

        &.hasFile{
            .removeFile{
                display: inline-flex;
            }

            .chooseFileButton{
                display:none;
            }

            label{
                .fileName{
                    margin-left:0;
                }
            }
        }

        &.deleted{
            label{
                .fileName{
                    text-decoration: line-through;
                }
            }

            .removeFile{
                display:none;
            }
        }

        label{
            display: inline-flex;
            margin-top: 5px;
            margin-bottom: 5px;
            cursor:pointer;
            align-items: center;
                
            &:last-child{
                margin-bottom:0;
            }

            .chooseFileButton{
                color:${tokens.brandBlueAccent};
                padding: 3px 25px;
                border-radius: ${tokens.radiusSm};
                border:1px solid ${tokens.brandBlueAccent};
                display: table-cell;
                font-size:${tokens.fontSize13};
            }

            .fileName{
                color:${tokens.textBody};
                font-size:${tokens.fontSize12};
                margin-left: 10px;
            }
        }
    }

    .addFileButton{
        text-decoration:underline;
        font-size:${tokens.fontSize13};
        color:${tokens.brandBlueAccent};
        display: table;
        padding: 10px;
        padding-left: 0;
        cursor: pointer;

        &.disable{
            display:none;
        }
    }
`;

class FormSupport extends FormBase {
    constructor(props) {
        super(props, ["name", "email", "comment", "subscriptions"]);

        this.state.file = {};
        this.state.fileInputsId = ["file0"];
        this.state.showAddFile = true;
        // While files are uploaded, another click on the button is ignored
        this.isUploading = false;
    }

    request = () => {
        if (this.isUploading || !this.verifyData()) return;

        const data = {
            UserEmail: this.state.email.value,
            UserName: this.state.name.value,
            Comment: this.state.comment.value,
            numOfSubs: this.state.subscriptions.value,
            RecaptchaValue: this.state.recaptchaValue,
            MailPatternName: "ru-support.html",
            MailType: "support"
        };

        // A file dialog closed without a choice leaves an empty value
        const files = Object.values(this.state.file).filter((file) => file && !file.deleted);

        if (files.length === 0) {
            this.sendForm(data);
            return;
        }

        this.sendFormWithFiles(data, files);
    };

    // The server attaches the uploaded files to the letter, so the letter goes only after the upload
    sendFormWithFiles = async (data, files) => {
        const formData = new FormData();

        files.forEach((file) => formData.append(file.name, file));

        this.isUploading = true;
        this.setState({
            sendError: false
        });

        try {
            await this.sendFile(formData);
        } catch (error) {
            console.log(error);
            this.onSendError();
            return;
        } finally {
            this.isUploading = false;
        }

        this.sendForm({ ...data, FileNames: files.map((file) => file.name) });
    };

    onChangeFileUpload = (e) => {

        const field = this.state.file;
        const inputId = e.target.id;
        const file = e.target.files[0];

        this.setState({
            file: { ...field, [inputId]: file }
        });
    }

    onClickRemove = (e) => {

        const field = this.state.file;
        const inputId = e.target.id.split("-")[0];
        const deletedFileName = this.state.file[inputId].name;

        this.setState({
            file: { ...field, [inputId]: { deleted: true, name: deletedFileName } }
        });
    }

    onClickAddFile = () => {
        const field = this.state.fileInputsId;

        if (field.length < 10) {
            field.push("file" + field.length);

            this.setState({
                fileInputsId: field
            })
        } else {
            this.setState({
                showAddFile: false
            })
        }
    };

    sendFile = async (formData) => {
        let url = AjaxUrls.domain + "api/file";

        try {
            const response = await fetch(url, {
                method: 'POST',
                body: formData,
            });

            let responseTest = await response.text();

            if (!response.ok || responseTest.indexOf("error") > -1) {
                throw new Error("Send file error");
            } else {
                return true;
            }

        } catch (error) {
            throw new Error(error);
        }
    };

    render() {
        const { t } = this.props;

        return (
            <StyledForm>
                {this.state.formSended
                    ?
                        <InfoPopupForm/>
                    :

                    <div>
                        <Text as="h2" className="formHeader">
                            {t("Write a message")}
                        </Text>
                        <div className="inputsWrapper">
                            {this.renderInput("name", { inputLabel: t("Name"), required: true })}
                            {this.renderInput("email", { inputLabel: t("Email address"), required: true })}
                            {this.renderInput("subscriptions", { inputLabel: t("Number of subscriptions") })}
                        </div>
                        {this.renderInput("comment", { as: "textarea", inputLabel: "", placeholder: t("Give us a brief description of your specific needs"), className: "formInput textArea" })}
                        {this.state.fileInputsId.map((id) =>
                            <div key={"attachFileWrapper" + id}
                                className={[
                                    "attachFileWrapper ",
                                    this.state.file[id] ? " hasFile " : " noFile ",
                                    this.state.file[id] && this.state.file[id].deleted ? " deleted" : ""
                                ]}>

                                <input id={id} name={id} type="file" onChange={this.onChangeFileUpload} />
                                <label htmlFor={id}>
                                    <div className="chooseFileButton">{t("supportChooseFile")}</div>
                                    <Text className="fileName">{this.state.file[id] ? this.state.file[id].name : t("supportNoFileSelected")}</Text>
                                </label>
                                <div id={id + "-remove"} onClick={this.onClickRemove} className="removeFile" aria-hidden="true"></div>
                            </div>
                        )}

                        <Text className={["addFileButton", this.state.showAddFile ? "" : "disable"]} onClick={this.onClickAddFile}>{t("Add file")}</Text>
                        <div className="filesFormatWrapper">
                            <Text className="smallText">
                                {t("Upload log-files (txt, log), documents (doc, docx, pdf) and image files (bmp, png, gif, jpeg). Other file types have to be packed using a zip-archiver to be accepted. Max file size 5 Mb.")}
                            </Text>
                        </div>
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
                            {t("Send your request")}
                        </Button>
                        {this.renderSendError()}
                        <div className="agreeTermsWrapper">
                            <Text className="smallText">
                                <Trans i18nKey="formAgreeTerms" components={[<Link id="privacy_form" to="/privacy.aspx" target="_blank" />]} />
                            </Text>
                        </div>
                    </div>
                }

            </StyledForm>
        )
    }
}

export default FormSupport;
