import { ArrowRight, LogIn } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Features from "../components/Features";
import ImageGallery from "../components/ImageGallery";
import Faqs from "../components/Faqs";
import PathConstellation from "../components/PathConstellation";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { student, loginWithGoogle } = useAuth();

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-grid-glow">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-14 md:grid-cols-2 md:pb-24 md:pt-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-600">
              AI-Powered Career Guidance for Pakistan
            </span>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-navy-900 md:text-5xl">
              Matric ke baad ka raasta,
              <br /> <span className="text-gold-600">ab confuse nahi, clear.</span>
            </h1>
            <p className="mt-5 max-w-lg text-navy-800/70">
              Rahnuma ek AI counsellor hai jo Pakistani students ko career, university aur scholarship
              ka fast, easy aur personalized guidance deta hai — 24/7, bilkul free.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {student ? (
                <a
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-medium text-cream shadow-xl shadow-navy-900/20 hover:bg-navy-800"
                >
                  Go to Dashboard <ArrowRight size={16} />
                </a>
              ) : (
                <button
                  onClick={loginWithGoogle}
                  className="flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-medium text-cream shadow-xl shadow-navy-900/20 hover:bg-navy-800"
                >
                  <LogIn size={16} /> Continue with Google
                </button>
              )}
              <a href="#features" className="text-sm font-medium text-navy-800/70 hover:text-navy-900">
                Features dekhein →
              </a>
            </div>

            <div className="mt-10 flex gap-8 text-sm text-navy-800/60">
              <div><p className="font-display text-2xl font-semibold text-navy-900">24/7</p>Available</div>
              <div><p className="font-display text-2xl font-semibold text-navy-900">100%</p>Free</div>
              <div><p className="font-display text-2xl font-semibold text-navy-900">5+</p>Universities</div>
            </div>
          </div>

          <div className="animate-float">
            <PathConstellation />
            <p className="mt-2 text-center text-xs text-navy-800/40">
              Matric se career tak — har decision point aik roshan raasta
            </p>
          </div>
        </div>
      </section>

      <Features />
      <ImageGallery />
      <Faqs />
      <Footer />
    </div>
  );
}
