import React from "react";
import Text from '../text';

// The row of buttons above a slider, one per slide. The button under the mouse and the button of the
// slide `activeSlide` show the active icon.
//   buttons                 [{ name, icon, activeIcon, text }]; `name` ends the class "scrollSlide..."
//   onSelect                gets the number of the clicked button
//   color, activeColor      colours of the text
//   style, buttonStyle, textStyle(number)   inline styles of the row, of a button and of its text
class SliderButtons extends React.PureComponent {
  state = { hovered: null };

  render() {
    const { buttons, activeSlide, onSelect, color, activeColor, style, buttonStyle, textStyle } = this.props;

    return (
      <div className="scrollLinksWrapper" style={style}>
        {buttons.map(({ name, icon, activeIcon, text }, i) => {
          const isActive = this.state.hovered === i || activeSlide === i;

          return (
            <div
              key={name}
              onMouseEnter={() => this.setState({ hovered: i })}
              onMouseLeave={() => this.setState({ hovered: null })}
              className={`scrollSlide${name}`}
              aria-hidden="true"
            >
              <div
                onClick={() => onSelect(i)}
                style={{ backgroundImage: `url(${isActive ? activeIcon : icon})`, ...buttonStyle }}
                className="scrollToButton"
                aria-hidden="true"
              >
                <Text color={isActive ? activeColor : color} align="center" style={textStyle && textStyle(i)}>{text}</Text>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}

export default SliderButtons;
