/** Fixed strip above the navbar: this build is a design demo, not the finished site. */
export default function DemoBar() {
  return (
    <div className="demo-bar mono" role="note" aria-label="Demo notice">
      <span className="demo-bar__tag">Demo</span>
      <span className="demo-bar__full">
        Design preview only, not the complete MMA web app. Some images, copy and the contact form are placeholders.
      </span>
      <span className="demo-bar__short">Design preview, not the final site</span>
    </div>
  );
}
