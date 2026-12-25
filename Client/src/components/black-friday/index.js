import React from "react";
import PropTypes from "prop-types";

import Cookies from "universal-cookie";
import { Trans } from "react-i18next";

import Wheel from "./wheel";
import { SECTORS, pickSectorIndex, checkoutUrl } from "./prizes";

import BgLines from "../../images/black-friday-2026/bf-bg-lines.svg";
import Logo from "../../images/black-friday-2026/bf-logo.svg";
import IconSoundOn from "../../images/black-friday-2026/bf-icon-sound-on.svg";
import IconSoundOff from "../../images/black-friday-2026/bf-icon-sound-off.svg";
import IconClose from "../../images/black-friday-2026/bf-icon-close.svg";
import SoundSpin from "../../images/black-friday-2026/bf-spin.mp3";
import SoundClick from "../../images/black-friday-2026/bf-click.mp3";
import SoundWin from "../../images/black-friday-2026/bf-win.mp3";
import styles from "./black-friday.module.scss";

// One spin per visitor per day: the won sector is kept until the next local midnight.
const RESULT_COOKIE = "bfWheel2026";
const MUTED_STORAGE_KEY = "bfWheel2026Muted";
// The click marks the stop of the wheel; the result and the bell follow right after it.
const RESULT_DELAY_MS = 200;

const BUTTON_TEXT = {
    percent: "Redeem your coupon",
    dollar: "Claim Your Deal",
    mystery: "Claim Your Free Key",
};

// Layout of the Figma frames "AVS_blackfriday_main / STATIC master" and
// "AVS_blackfriday_result / 10% mystery win" (1920 x 932, under the 64px site header).

const getRestoredIndex = () => {
    const id = new Cookies().get(RESULT_COOKIE);
    const index = SECTORS.findIndex((sector) => sector.id === id);
    return index === -1 ? null : index;
};

const saveResult = (index) => {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    new Cookies().set(RESULT_COOKIE, SECTORS[index].id, { path: "/", expires: nextMidnight });
};

const readMuted = () => {
    try {
        return localStorage.getItem(MUTED_STORAGE_KEY) === "1";
    } catch (e) {
        return false;
    }
};

const writeMuted = (muted) => {
    try {
        localStorage.setItem(MUTED_STORAGE_KEY, muted ? "1" : "0");
    } catch (e) {
        // Storage may be unavailable (private mode); the choice then lasts for this visit only.
    }
};

export class BlackFriday extends React.PureComponent {
    constructor(props) {
        super(props);
        this.wheelRef = React.createRef();
        this.sounds = {};
        this.resultTimer = null;
        // Server render and first client render show the idle wheel; a saved result is applied on mount.
        this.state = {
            phase: "idle",
            winIndex: null,
            muted: false,
        };
    }

    componentDidMount() {
        const muted = readMuted();
        this.sounds = {
            spin: new Audio(SoundSpin),
            click: new Audio(SoundClick),
            win: new Audio(SoundWin),
        };
        Object.keys(this.sounds).forEach((name) => {
            this.sounds[name].preload = "auto";
            this.sounds[name].muted = muted;
        });

        const restoredIndex = getRestoredIndex();
        if (restoredIndex !== null) {
            this.wheelRef.current.showResult(restoredIndex);
            this.setState({ phase: "result", winIndex: restoredIndex, muted });
        } else {
            this.setState({ muted });
        }
    }

    componentWillUnmount() {
        clearTimeout(this.resultTimer);
        Object.keys(this.sounds).forEach((name) => this.sounds[name].pause());
    }

    playSound(name) {
        const sound = this.sounds[name];
        if (!sound) return;
        try {
            sound.currentTime = 0;
            const playing = sound.play();
            if (playing && playing.catch) playing.catch(() => {});
        } catch (e) {
            // Playback is optional.
        }
    }

    toggleSound = () => {
        const muted = !this.state.muted;
        Object.keys(this.sounds).forEach((name) => {
            this.sounds[name].muted = muted;
        });
        writeMuted(muted);
        this.setState({ muted });
    };

    handleSpin = () => {
        if (this.state.phase !== "idle" || !this.wheelRef.current) return;
        const index = pickSectorIndex();
        // Saved right away, so closing the wheel during the spin does not give another try.
        saveResult(index);
        this.setState({ phase: "spinning" });
        if (this.wheelRef.current.isAnimated()) this.playSound("spin");
        this.wheelRef.current.spin(index, () => {
            this.playSound("click");
            this.resultTimer = setTimeout(() => {
                this.setState({ phase: "result", winIndex: index });
                this.playSound("win");
            }, RESULT_DELAY_MS);
        });
    };

    renderStart() {
        const { t } = this.props;
        return (
            <div className="bf-content">
                <img className="bf-logo" src={Logo} alt="AVS4YOU" />
                <div className="bf-main">
                    <h1 className="bf-title">
                        <span className="bf-title-accent">{t("Black Friday")}</span>
                        <span className="bf-title-light">{t("Wheel of Luck")}</span>
                    </h1>
                    <p className="bf-text">
                        <Trans i18nKey="bfWheelText" components={[<b />]} />
                    </p>
                    <button
                        type="button"
                        className="bf-button"
                        id="black_friday_start"
                        onClick={this.handleSpin}
                        disabled={this.state.phase !== "idle"}
                    >
                        {t("Spin the wheel")}
                    </button>
                </div>
                <p className="bf-note">{t("bfWheelNote")}</p>
            </div>
        );
    }

    renderResult() {
        const { t, locale } = this.props;
        const sector = SECTORS[this.state.winIndex];
        const product = t(sector.productKey);

        return (
            <div className="bf-content is-result">
                <h1 className="bf-result-title">
                    {sector.kind === "mystery" ? t("Jackpot!") : t("Congratulations")}
                </h1>
                <div className="bf-result-texts">
                    {sector.kind === "mystery" ? (
                        <>
                            <p className="bf-result-text">{t("The Mystery Box is yours!")}</p>
                            <p className="bf-result-text">
                                <Trans i18nKey="bfWheelMysteryText" values={{ product }} components={[<b />]} />
                            </p>
                        </>
                    ) : (
                        <p className="bf-result-text">
                            <Trans
                                i18nKey="bfWheelUnlocked"
                                values={{ discount: sector.discount, product }}
                                components={[<b />]}
                            />
                        </p>
                    )}
                    {sector.kind === "percent" && (
                        <p className="bf-result-text">
                            <Trans
                                i18nKey="CouponName"
                                values={{ coupon: sector.coupon }}
                                components={[<span />, <span className="bf-coupon" />]}
                            />
                        </p>
                    )}
                </div>
                <a
                    className="bf-button"
                    id="black_friday_redeem"
                    href={checkoutUrl(sector, locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {t(BUTTON_TEXT[sector.kind])}
                </a>
            </div>
        );
    }

    render() {
        const { t, onCloseBanner } = this.props;
        const { phase, winIndex, muted } = this.state;

        return (
            <section className={styles.blackFriday}>
                <div className="bf-lines" style={{ backgroundImage: `url(${BgLines})` }} />
                <div className="bf-controls">
                    <button
                        type="button"
                        className="bf-control"
                        onClick={this.toggleSound}
                        aria-pressed={!muted}
                        aria-label={t("bfWheelSound")}
                        title={t("bfWheelSound")}
                    >
                        <img src={muted ? IconSoundOff : IconSoundOn} alt="" />
                    </button>
                    <button
                        type="button"
                        className="bf-control"
                        onClick={onCloseBanner}
                        aria-label={t("bfWheelClose")}
                        title={t("bfWheelClose")}
                    >
                        <img src={IconClose} alt="" />
                    </button>
                </div>
                <div className="bf-container">
                    <Wheel
                        ref={this.wheelRef}
                        className="bf-wheel"
                        winIndex={phase === "result" ? winIndex : null}
                        t={t}
                    />
                    {phase === "result" ? this.renderResult() : this.renderStart()}
                </div>
            </section>
        );
    }
}

BlackFriday.propTypes = {
    locale: PropTypes.string.isRequired,
    t: PropTypes.func.isRequired,
    onCloseBanner: PropTypes.func.isRequired,
};
