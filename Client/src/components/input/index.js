import React from "react";
import classNames from "classnames";
import Text from '../text';
import ErrorBlock from '../error-block';
import styles from "./input.module.scss";

class Input extends React.PureComponent {

    render() {

        const { className, as: tag, inputLabel, onKeyPress, onChange, onFocus, onBlur, inputName, value, errorText, required, inputClassName, placeholder } = this.props;

        const Field = tag || "input";

        return (
            <div
                className={classNames(styles.wrapper, [className, inputClassName])}>

                <Field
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
            </div>
        )
    }
}

Input.defaultProps = {
    regexp: ""
};

export default Input;