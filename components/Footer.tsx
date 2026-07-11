import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="section-shell flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-ink-600 font-mono">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5 text-xs text-ink-600 font-mono">
          <a href="#hero" className="hover:text-ink-300 transition-colors">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
