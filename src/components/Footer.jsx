export default function Footer() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <div>
          <p className="font-semibold text-ink">SocialFeed</p>
          <p>© 2026 SocialFeed. Crafted for thoughtful creators.</p>
        </div>
        <div className="flex gap-6">
          <a href="#" className="underline hover:text-ink">
            Privacy
          </a>
          <a href="#" className="underline hover:text-ink">
            Terms
          </a>
          <a href="#" className="underline hover:text-ink">
            Guidelines
          </a>
          <a href="#" className="underline hover:text-ink">
            Help
          </a>
        </div>
      </div>
    </footer>
  );
}
