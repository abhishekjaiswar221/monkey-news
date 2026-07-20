const Footer = () => {
  return (
    <footer className="nm-footer">
      <span className="nm-brand-accent">NewsMonkey</span> &middot;{" "}
      {new Date().getFullYear()} &middot; Headlines powered by NewsAPI
    </footer>
  );
};

export default Footer;
