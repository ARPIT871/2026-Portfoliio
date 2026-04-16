"use client";

export default function Footer() {
  return (
    <footer className="bg-dark-bg border-t border-dark-border py-8">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-foreground/40 font-mono">
          &copy; {new Date().getFullYear()} Arpit Rajput. Built with Next.js &
          Tailwind.
        </div>
        <div className="flex gap-6">
          <a
            href="https://github.com/ARPIT871"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/40 hover:text-electric transition-colors text-sm"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/arpit-rajput-7420b1217/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/40 hover:text-electric transition-colors text-sm"
          >
            LinkedIn
          </a>
          <a
            href="mailto:arpitrajput871@gmail.com"
            className="text-foreground/40 hover:text-electric transition-colors text-sm"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
