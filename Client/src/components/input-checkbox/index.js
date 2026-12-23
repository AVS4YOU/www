import React from "react";
import styled from "styled-components";
import ErrorBlock from '../error-block';
import tokens from "../../styles/tokens";

const StyledInputWrapper = styled.div`
    width: 16px;

    input{
        cursor: pointer;
        position: relative;
        width: 0px;
        height: 14px;
        visibility: hidden;

        &:checked{
            &:after{
                content: '';
                display: block;
                width: 4px;
                position: absolute;
                height: 7px;
                border: solid ${tokens.orangeCheck};
                border-width: 0 2px 2px 0;
                transform: rotate(45deg);
                left: 1px;
                top: 1px;
                visibility: visible;
            }
        }

        &:before{
            content: '';
            display: block;
            width: 12px;
            height: 12px;
            border: 1px solid ${tokens.borderControl};
            border-radius: ${tokens.radiusXs};
            opacity: 1;
            z-index: 1;
            position: absolute;
            left: -3px;
            visibility: visible;
        }
    }

    .errorBlock{
        display:none;
        bottom: -80px;
    }

    &.error{
        .main-input{
            border-color: ${tokens.danger};
        }

        .label-input{
            color: ${tokens.danger};
        }

        .errorBlock{
            display:block;
        } 
    }
`;

const StyledInput = styled.input``;

class InputCheckbox extends React.PureComponent {

    render() {

        const { className, onChange, inputName, errorText, inputClassName } = this.props;

        return (
            <StyledInputWrapper
                className={[className, inputClassName]}>

                <StyledInput
                    type="checkbox"
                    name={inputName}
                    onChange={onChange}
                    className="main-input"
                />
                {errorText &&
                    <ErrorBlock className="errorBlock">
                        {errorText}
                    </ErrorBlock>
                }
            </StyledInputWrapper>
        )
    }
}

export default InputCheckbox;