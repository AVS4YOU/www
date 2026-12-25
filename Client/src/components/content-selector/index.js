import React from 'react';
import { CSSTransition } from 'react-transition-group';
import CategorySelectorComponent from '../category-selector-component';
import styles from "./content-selector.module.scss";

class ContentSelector extends React.Component {
    constructor(props){
        super(props);
        this.state={
            animate: true,
            currentContentIndex: 0,
            nextContentIndex: 1,
            content: React.Children.toArray(this.props.children),
            selectorInit: false
        };

        this.content="";  
        // CSSTransition takes its node from here; without it it calls findDOMNode, which React 19 removed
        this.contentRef = React.createRef();
        this.sumOfChildren = this.state.content.length;     
    };

    changeContent = (nextContentIndex) => {

        if(nextContentIndex !== this.state.currentContentIndex){
            this.setState({
                animate: !this.state.animate,
                nextContentIndex: nextContentIndex
            })
        }
    }

    onExited = () => {
        
        this.setState({
            currentContentIndex: this.state.nextContentIndex,
            animate: !this.state.animate
        });
    }

    onClickNext = () => {  

        this.setState({
            animate: !this.state.animate,
            nextContentIndex: this.state.currentContentIndex >= this.sumOfChildren - 1 ? 0 : this.state.currentContentIndex + 1        
        });
    };
    
    onClickPrev = () => {

        this.setState({
            animate: !this.state.animate,
            nextContentIndex: this.state.currentContentIndex <= 0 ? this.sumOfChildren - 1 : this.state.currentContentIndex - 1       
        });
    };

    onClickSelectorButton = (e) => {
        this.changeContent(+e.target.id)
    }

    componentDidUpdate(){
        if(this.props.currentContentIndex && this.state.currentContentIndex !== this.props.currentContentIndex && !this.state.selectorInit){
            this.setState({
                currentContentIndex: this.props.currentContentIndex,
                selectorInit: true
            })
        }
    }

    render(){
        return(       
            <div className={styles.selector}>
                <div className={"content-wrapper " + this.props.className }>
                <CategorySelectorComponent
                    buttonIds={this.props.buttonIds ?? []}
                    buttonNames={this.props.buttonNames}
                    currentContentIndex={this.state.currentContentIndex}
                    onClick={this.onClickSelectorButton}
                />
                <CSSTransition 
                    nodeRef={this.contentRef}
                    in={this.state.animate}
                    timeout={300}
                    classNames="alert"
                    unmountOnExit
                    onExited={this.onExited.bind(this)}
                >
                    <div ref={this.contentRef}>
                        {this.state.content[this.state.currentContentIndex]}
                    </div>
                </CSSTransition>
                </div>
                {!this.props.disableArrows && <div className="previous-button" onClick={this.onClickPrev.bind(this)} aria-hidden="true"></div>}
                {!this.props.disableArrows && <div className="next-button" onClick={this.onClickNext.bind(this)} aria-hidden="true"></div>}
            </div>
        )
    }
}

export default ContentSelector;
