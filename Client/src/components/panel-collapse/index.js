import React from 'react';
import classNames from "classnames";
import PropTypes from "prop-types";
import Text from "../text";
import styles from "./panel-collapse.module.scss";

class PanelCollapse extends React.Component {

    constructor(props) {
        super(props);

        this.togglePanel = this.togglePanel.bind(this);
        this.initPanel = this.initPanel.bind(this);
        this.getHeight = this.getHeight.bind(this);

        this.state = { 
            isOpen: true,
            isInitialized: false,
            heightVal: null
        };

        this.myRef = React.createRef();
    };

    getHeight(myRef){

        if (myRef.current && !this.state.heightVal) {
            this.setState({
                heightVal: myRef.current.offsetHeight,
            });
        }
    };

    initPanel(){

        this.setState({
            isInitialized: true
        });

        this.togglePanel();
    };
    
    togglePanel() {
        this.setState({
            isOpen: !this.state.isOpen
        });
    };

    componentDidMount(){

        this.getHeight(this.myRef);
        this.initPanel();
    };

    render(){
        return( 
            <div
                className={classNames(
                    styles.panel,
                    this.state.isOpen && styles.open,
                    this.state.isInitialized && styles.initialized,
                    this.props.className
                )}
                style={this.state.heightVal === null ? undefined : { "--panel-height": this.state.heightVal + "px" }}
            >
                <div onClick={this.togglePanel} className="panelNameWrapper" aria-hidden="true">
                    <Text className="panelName">{this.props.panelName}</Text>
                </div>
                <div className="panelContent" ref={this.myRef}>
                    {this.props.children}
                </div>
            </div>
        )
    }
}

PanelCollapse.propTypes = {
    visibly: PropTypes.bool ,
    panelName: PropTypes.string 
}

PanelCollapse.defaultProps = {
    visibly: true,
    panelName: "Enter panelName"
}

export default PanelCollapse;