import React from "react";

// "avatar" is the class of the photo in youtube-video-editor.scss
const testimonials = [
  {
    name: "Andy Stephens",
    avatar: "lfb_av_as",
    text: "I love the editor and all your apps which have helped me create nearly 2000 YouTube vids!"
  },
  {
    name: "William Holmes",
    avatar: "lfb_av_wh",
    text: "I've been using AVS Video Editor for more than 10 years and it is an excellent product, in my opinion."
  },
  {
    name: "Olivia Seltzer",
    avatar: "lfb_av_os",
    text: "In spite of being a person who did not have a formal computer training, I was able to edit 40 hours of video into 4 hours. I have been constantly using AVS Video Editor for the past two and half years. I am thrilled with the results"
  }
];

// The customer reviews of the YouTube video editor landings, side by side, in English in every locale.
// The slick class names only carry the styles of youtube-video-editor.scss: this is not a slider.
const Testimonials = () => (
  <div className="testimonials" id="to_testimonials">
    <div className="lfb_ocs">Our customers say</div>
    <div className="lfb_stars">
      <div className="lfb_star"></div>
      <div className="lfb_star"></div>
      <div className="lfb_star"></div>
      <div className="lfb_star"></div>
      <div className="lfb_star"></div>
    </div>
    <div className="lfb_carousel">
      <div className="slick-reviews slick-initialized slick-slider">
        <div aria-live="polite" className="slick-list draggable">
          <div className="slick-track">
            {testimonials.map(({ name, avatar, text }, index) =>
              <div key={name} className="item slick-slide slick-active" data-slick-index={index} aria-hidden="false">
                <div className={`lfb_av ${avatar}`}></div>
                <div className="lfb_profile">
                  <div className="lfb_name">{name}</div>
                  <div className="lfb_vb">Video blogger</div>
                </div>
                <div className="lfb_rev">{text}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default Testimonials;
