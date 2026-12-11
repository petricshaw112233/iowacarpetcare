export default function Home() {
  return (
    <main className="page">
      <div className="glow glowOne" />
      <div className="glow glowTwo" />
      <section className="content">
        <div className="brandMark" aria-hidden="true">IC</div>
        <p className="eyebrow">IOWA CARPET CARE</p>
        <h1>A fresher space<br /><span>is on its way.</span></h1>
        <div className="divider" />
        <p className="status">Website Under Development</p>
        <p className="loveNote">I love u Usama ❤️</p>
        <p className="description">
          We’re working on a brand-new online experience. Our website will be
          launching soon — thank you for your patience.
        </p>
        <div className="bottomLine"><span className="dot" /> COMING SOON</div>
      </section>
      <footer>© {new Date().getFullYear()} Iowa Carpet Care. All rights reserved.</footer>
    </main>
  );
}