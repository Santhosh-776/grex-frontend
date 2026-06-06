export function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant w-full py-lg mt-20">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div className="flex items-center gap-sm">
          <span className="text-headline-sm font-bold text-primary">Grex</span>
        </div>
        <div className="flex flex-wrap justify-center gap-gutter font-sans">
          <a
            className="text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Privacy Policy
          </a>
          <a
            className="text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Terms of Service
          </a>
          <a
            className="text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Security
          </a>
          <a
            className="text-label-sm text-on-surface-variant hover:text-primary transition-colors"
            href="#"
          >
            Contact
          </a>
        </div>
        <div className="text-label-sm text-on-surface-variant font-sans">
          © 2024 Grex Collaboration. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
