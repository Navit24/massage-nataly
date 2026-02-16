const Navbar: React.FC = () => {
  const scrollToLead = () => {
    document.getElementById("lead")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav className="fixed top-0 z-50 w-full bg-cream-100/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
        <div className="text-warm-brown">
          <span className="text-lg font-semibold">נטלי ברדה</span>
          <span className="mr-2 text-warm-muted text-sm">• צופים</span>
        </div>

        <button
          onClick={scrollToLead}
          className="rounded-full bg-warm-accent px-5 py-2 text-sm font-medium text-white transition hover:bg-warm-accentHover"
        >
          בואי נתאם
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
