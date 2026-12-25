import React from 'react';
import Text from '../text';
import Link from '../link';
import tokens from "../../styles/tokens";
import classNames from "classnames";
import styles from "./dropdown-element.module.scss";

 
const DropdownElement = props => {
    return(
        <div className={classNames(styles.dropdownElement, props.className)}>
            {props.path 
            
            ?
                <Link to={props.path} langChange={props.langChange} id={props.id}>
                    {props.headerText !== undefined ? <Text className={props.headerTextClass} as="span" lineHeight="1.5" fontWeight={600} fontSize={16}>{props.headerText}</Text> : ""}
                    {props.descriptionText !== undefined && !props.isMobile ? <Text fontSize={14} color={tokens.textMuted}>{props.descriptionText}</Text> : ""}
                </Link>

            :

            props.href &&

                <a href={props.href} id={props.id}>
                    {props.headerText !== undefined ? <Text className={props.headerTextClass} as="span" lineHeight="1.5" fontWeight={600} fontSize={16}>{props.headerText}</Text> : ""}
                    {props.descriptionText !== undefined && !props.isMobile ? <Text fontSize={14} color={tokens.textMuted}>{props.descriptionText}</Text> : ""}
                </a>
            }
            
        </div>
    )
}

export default DropdownElement;
