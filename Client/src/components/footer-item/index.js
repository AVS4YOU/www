import React from 'react';
import Text from '../text';
import tokens from "../../styles/tokens";
import classNames from "classnames";
import styles from "./footer-item.module.scss";

class FooterItem extends React.Component{

    constructor(props) {
        super(props);
        this.getHeight = this.getHeight.bind(this);
        this.toggleFooterItem = this.toggleFooterItem.bind(this);
        this.state = {
            height: null,
            footerItemOpen: false,
            componentIsRendered: false,
        }
        this.myRef = React.createRef();
    }

    getHeight(myRef){
        if (myRef && !this.state.height) {
            this.setState({
                height: this.myRef.current.offsetHeight,
            });
        }
    }

    toggleFooterItem(){
        this.setState({ footerItemOpen: !this.state.footerItemOpen })
    }

    componentDidMount() {
        this.getHeight(this.myRef)
        this.toggleFooterItem();
        this.setState({ componentIsRendered: true });
    }

    render(){ 
      
        return(
            <div className={classNames(styles.footerItem, this.state.footerItemOpen && styles.closed)}>
                <Text onClick={this.toggleFooterItem} className="footerHeader" fontSize={14} fontWeight={600} textTransform="uppercase" color={tokens.textOnDark}>{this.props.header}</Text>
                <div
                    className={classNames(styles.footerLinksWrapper, this.state.componentIsRendered && styles.measured, this.state.footerItemOpen && styles.closed)}
                    style={this.state.height !== null ? {"--links-height": this.state.height + "px"} : undefined}
                    ref={this.myRef}
                >
                    {this.props.children}
                </div> 
            </div>
        )
    }
}

export default FooterItem;
