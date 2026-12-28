import React from "react";
import styled from "styled-components";
import Text from '../text';
import ErrorBlock from '../error-block';
import tokens from "../../styles/tokens";

const StyledInputWrapper = styled.div`
    max-width: 720px;
    display: block;
    margin: auto;
    position: relative;
    margin-top: 30px;
    margin-bottom: 20px;

    .main-input{
        display: block;
        position:relative;
        width: 100%;
        border-radius: ${tokens.radiusMd};
        border-top-right-radius: ${tokens.radiusMd};
        border-bottom-right-radius: ${tokens.radiusMd};
        font-size: ${tokens.fontSize14};
        padding: 12px 16px;
        font-weight: ${tokens.fontWeightMedium};
        box-sizing: border-box;
        color: ${tokens.textInk};
        outline: none;
        border: 1px solid #fff;
        font-family: ${tokens.fontSans};

        &::-moz-placeholder { 
            font-size: ${tokens.fontSize14};
            font-weight: ${tokens.fontWeightMedium};
            color: ${tokens.textMuted};
            opacity:1;
        }

        &::placeholder{
            font-size: ${tokens.fontSize14};
            font-weight: ${tokens.fontWeightMedium};
            color: ${tokens.textMuted};
            opacity:1;
        }

        &::-webkit-input-placeholder{
            font-size: ${tokens.fontSize14};
            font-weight: ${tokens.fontWeightMedium};
            color: ${tokens.textMuted};
            opacity:1;
        }

        &::-ms-input-placeholder{
            font-size: ${tokens.fontSize14};
            font-weight: ${tokens.fontWeightMedium};
            color: ${tokens.textMuted};
            opacity:1;
        }
    }

    .errorBlock{
        display:none;
    }

    .label-input{
        font-size: ${tokens.fontSize14};
        font-weight: ${tokens.fontWeightMedium};
        color: ${tokens.textMuted};
        position: absolute;
        margin: auto;
        left: 17px;
        height: auto;
        transition: .1s linear;
        pointer-events: none;
        top: 12px;
    }

    &.focus{

        .main-input{
            border: 1px solid ${tokens.blueFocus};
        }

        .label-input{
            font-size: ${tokens.fontSize11};
            top: -7px;
            left: 12px;
            color: ${tokens.blueLabel};
            background-color: ${tokens.surfaceWhite};
            padding: 0 5px;
        }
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

class Input extends React.PureComponent {

    render() {

        const { className, as: tag, inputLabel, onKeyPress, onChange, onFocus, onBlur, inputName, value, errorText, required, inputClassName, placeholder } = this.props;

        return (
            <StyledInputWrapper
                className={[className, inputClassName]}>

                <StyledInput
                    as={tag}
                    placeholder={placeholder}
                    name={inputName}
                    value={value}
                    onKeyPress={onKeyPress}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onChange={onChange}
                    className="main-input"
                />
                {inputLabel && <Text className="label-input">{`${inputLabel}${required ? '*' : ''}`}</Text>}
                {errorText &&
                    <ErrorBlock className="errorBlock">
                        {errorText}
                    </ErrorBlock>
                }
            </StyledInputWrapper>
        )
    }
}

Input.defaultProps = {
    regexp: ""
};

export default Input;