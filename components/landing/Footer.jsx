import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12 bg-green-800 text-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Wekeza</h3>
            <p className="text-primary-foreground/80">
              Empowering SACCOs with modern technology for better financial
              management and growth.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary-foreground/70" />
                <span className="text-primary-foreground/80">
                  info@corbantechnologies.org
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary-foreground/70" />
                <span className="text-primary-foreground/80">
                  +254710584581
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary-foreground/70" />
                <span className="text-primary-foreground/80">Kenya</span>
              </div>
            </div>
          </div>

          {/* Powered By */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Powered By</h4>
            <div className="text-primary-foreground/80">
              <p className="font-medium">Corban Technologies LTD</p>
              <p className="text-sm mt-2">
                Leading provider of innovative financial technology solutions
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60">
            © {new Date().getFullYear()} Wekeza SACCO Management Platform. All
            rights reserved. <br/>A product of Corban Technologies LTD.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
