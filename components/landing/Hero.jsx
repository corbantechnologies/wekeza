import { Button } from "@/components/ui/button";
// import heroBackground from "@/public/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-green-800">
      {/* Background Image with Overlay */}
      {/* <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
      </div> */}

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="mb-6">
          <span className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
            Trusted by 500+ SACCOs across East Africa
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight">
          Transform Your SACCO with
          <br />
          <span className="bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
            Wekeza Platform
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-4 text-white/90 leading-relaxed max-w-3xl mx-auto">
          Comprehensive SACCO management solution that grows with your
          organization
        </p>

        <p className="text-lg mb-12 text-white/80 max-w-2xl mx-auto">
          From member onboarding to loan disbursement, manage everything
          seamlessly with our intuitive platform built specifically for SACCOs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            variant="default"
            size="lg"
            className="text-lg px-8 py-4 bg-white text-primary hover:bg-white/90 font-semibold"
          >
            Start Free Trial
          </Button>
          <Button variant="hero" size="lg" className="text-lg px-8 py-4 border-1 border-white text-white">
            Watch Demo
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-white/80 text-center">
          <div>
            <div className="text-2xl md:text-3xl font-bold text-white">
              500+
            </div>
            <div className="text-sm">Active SACCOs</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-white">
              50K+
            </div>
            <div className="text-sm">Members Served</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-white">
              $10M+
            </div>
            <div className="text-sm">Loans Processed</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-white">
              99.9%
            </div>
            <div className="text-sm">Uptime</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
