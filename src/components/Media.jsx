import Label from "./Label.jsx";
import PhotoStrip from "./PhotoStrip.jsx";

export default function Media() {
  return (
    <section className="home-block p-first tint-teal">
      <div className="wrap">
        <div className="home-center-head">
          <Label n="04">Media</Label>
          <h1 className="p-title">
            Through <span className="hl">the lens.</span>
          </h1>
          <p>Pick a photo to see it bigger.</p>
        </div>
      </div>
      <PhotoStrip className="strip-big" arrows />
    </section>
  );
}
