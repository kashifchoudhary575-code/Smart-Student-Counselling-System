import { GraduationCap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-navy-800/10 bg-navy-950 text-cream/80">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                <GraduationCap size={16} />
              </span>
              <span className="font-display text-lg font-semibold text-cream">Rahnuma</span>
            </div>
            <p className="mt-3 text-sm text-cream/50">
              Pakistan ke students ke liye AI-powered career aur education guidance platform.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-cream">Guidance</h4>
            <ul className="space-y-2 text-sm text-cream/50">
              <li>Career Guidance</li>
              <li>University Suggestions</li>
              <li>Scholarships</li>
              <li>Admission Info</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-cream">Company</h4>
            <ul className="space-y-2 text-sm text-cream/50">
              <li>About</li>
              <li>Contact</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-cream">Contact</h4>
            <p className="text-sm text-cream/50">support@rahnuma.pk</p>
            <p className="text-sm text-cream/50">Bahawalpur, Pakistan</p>
          </div>
        </div>
        <div className="thread-divider my-8" />
        <p className="text-center text-xs text-cream/40">
          © {new Date().getFullYear()} Rahnuma — Smart Student Counselling System. Built for students, by students.
        </p>
      </div>
    </footer>
  );
}
