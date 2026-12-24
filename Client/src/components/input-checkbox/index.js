import React from "react";
import classNames from "classnames";
import ErrorBlock from '../error-block';
import styles from "./input-checkbox.module.scss";

class InputCheckbox extends React.PureComponent {

    render() {

        const { className, onChange, inputName, errorText, inputClassName } = this.props;

        return (
            <div
                className={classNames(styles.wrapper, [className, inputClassName])}>

                <input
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
            </div>
        )
    }
}

export default InputCheckbox;