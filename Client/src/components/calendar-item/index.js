import React from "react";
import PropTypes from "prop-types";

// Status of a calendar day relative to "now": the whole date is compared
// (year, month and day), so the calendar behaves correctly before December too.
export const getDayStatus = (date, now) => {
  if (!now) return "future";
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  if (day < today) return "past";
  if (day === today) return "today";
  return "future";
};

class CalendarItem extends React.Component {
  state = { popupOpened: false };

  componentDidUpdate(prevProps, prevState) {
    if (prevState.popupOpened !== this.state.popupOpened) {
      document.body.style.overflow = this.state.popupOpened ? "hidden" : "";
    }
  }

  componentWillUnmount() {
    if (this.state.popupOpened) document.body.style.overflow = "";
    document.removeEventListener("keydown", this.onKeyDown);
  }

  isOpenable = () => this.props.preview || this.props.status !== "future";

  openPopup = () => {
    if (!this.isOpenable()) return;
    this.setState({ popupOpened: true });
    document.addEventListener("keydown", this.onKeyDown);
  };

  closePopup = () => {
    this.setState({ popupOpened: false });
    document.removeEventListener("keydown", this.onKeyDown);
  };

  onKeyDown = (event) => {
    if (event.key === "Escape") this.closePopup();
  };

  onCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      this.openPopup();
    }
  };

  renderButton() {
    const { button } = this.props;
    if (!button || !button.href) return null;
    const download = button.download ? { download: "", target: "_blank", rel: "noopener noreferrer" } : {};
    const external = !button.download && /^https?:/.test(button.href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
      <a className="ac-popup__button" id={button.id} href={button.href} {...download} {...external}>
        {button.text}
      </a>
    );
  }

  render() {
    const { image, status, preview, title, text, coupon, note, extra, footer, compactTop, label, closeLabel, expiredLabel } = this.props;
    const { popupOpened } = this.state;
    const openable = this.isOpenable();
    const expired = !preview && status === "past";

    return (
      <div className={`ac-day ac-day--${preview ? "today" : status}`}>
        <div
          className="ac-day__card"
          role="button"
          tabIndex={openable ? 0 : -1}
          aria-disabled={!openable}
          aria-label={label}
          onClick={this.openPopup}
          onKeyDown={this.onCardKeyDown}
        >
          <img className="ac-day__image" src={image} alt={label} width="160" height="160" />
        </div>

        {popupOpened && (
          <div className="ac-popup__overlay" onClick={this.closePopup} role="presentation">
            {/* Clicks inside the dialog must not reach the overlay (it closes the popup). */}
            {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
            <div
              className={`ac-popup${compactTop ? " ac-popup--compact" : ""}`}
              role="dialog"
              aria-modal="true"
              aria-label={label}
              onClick={(event) => event.stopPropagation()}
              onKeyDown={(event) => event.stopPropagation()}
            >
              <button className="ac-popup__close" type="button" onClick={this.closePopup} aria-label={closeLabel} />
              <div className="ac-popup__content">
                <p className="ac-popup__title">{title}</p>
                {text && <div className="ac-popup__text">{text}</div>}
                {extra}
                {coupon && (
                  <p className="ac-popup__coupon">
                    {coupon}
                    {note && <span className="ac-popup__asterisk"> *</span>}
                  </p>
                )}
                {expired && coupon && <p className="ac-popup__expired">{expiredLabel}</p>}
                {this.renderButton()}
                {coupon && note && <p className="ac-popup__note">{note}</p>}
                {footer}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

CalendarItem.propTypes = {
  day: PropTypes.number.isRequired,
  image: PropTypes.string.isRequired,
  status: PropTypes.oneOf(["past", "today", "future"]).isRequired,
  preview: PropTypes.bool,
  title: PropTypes.node.isRequired,
  text: PropTypes.node,
  coupon: PropTypes.string,
  note: PropTypes.string,
  button: PropTypes.shape({
    text: PropTypes.string,
    href: PropTypes.string,
    id: PropTypes.string,
    download: PropTypes.bool,
  }),
  extra: PropTypes.node,
  footer: PropTypes.node,
  compactTop: PropTypes.bool,
  label: PropTypes.string,
  closeLabel: PropTypes.string,
  expiredLabel: PropTypes.string,
};

CalendarItem.defaultProps = {
  preview: false,
  closeLabel: "Close",
  expiredLabel: "Offer expired",
};

export default CalendarItem;
