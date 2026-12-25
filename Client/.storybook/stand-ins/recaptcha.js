import React from "react";

// A box of the size of reCAPTCHA with the same methods. A click on it is the answer "not a robot".
export default class ReCAPTCHA extends React.Component {
  state = { checked: false };

  getValue = () => (this.state.checked ? "storybook" : "");

  reset = () => this.setState({ checked: false });

  onChange = e => this.setState({ checked: e.target.checked }, () => this.props.onChange(this.getValue()));

  render() {
    return (
      <label style={{ display: "flex", alignItems: "center", gap: 12, boxSizing: "border-box", width: 304, height: 78, padding: 16, border: "1px dashed #999", background: "#fafafa", color: "#333", font: "14px sans-serif" }}>
        <input type="checkbox" checked={this.state.checked} onChange={this.onChange} />
        reCAPTCHA (stand-in)
      </label>
    );
  }
}
