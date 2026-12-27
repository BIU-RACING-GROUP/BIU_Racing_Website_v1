export default function Label({ n, children }) {
  return (
    <div className="home-label">
      <span className="home-label-num">{n}</span>
      {children}
    </div>
  );
}
