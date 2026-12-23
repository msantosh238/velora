import { CATEGORIES } from "@/data/product";
import { NewsletterSection } from "./NewsletterForm";


export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1e2a22]">
    
      <NewsletterSection />
      {/* Footer Bottom Section */}
      <div className="bg-[#141b15] text-white/75 px-5 pt-11 pb-5">
        <div className="max-w-[1180px] mx-auto">
          {/* Footer Grid */}
          <div className="flex flex-col md:flex-row flex-wrap gap-10 justify-between">
            {/* Logo */}
            <div className="font-bold tracking-[0.06em] text-[15px] text-white">
              TRAILHEAD
            </div>

            {/* Footer Columns */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-[50px] flex-wrap">
              {/* Shop Column */}
              <div>
                <h4 className="text-white text-[13px] font-bold mb-2.5">
                  Shop
                </h4>
                <div className="flex flex-col gap-1.5 text-[13px] text-white/75">
                  {CATEGORIES.filter((c) => c !== "All").map((category) => (
                    <a
                      key={category}
                      href="#"
                      className="hover:text-white transition-colors duration-200">
                      {category}
                    </a>
                  ))}
                </div>
              </div>

              {/* Support Column */}
              <div>
                <h4 className="text-white text-[13px] font-bold mb-2.5">
                  Support
                </h4>
                <div className="flex flex-col gap-1.5 text-[13px] text-white/75">
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Shipping
                  </a>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Returns
                  </a>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Size guide
                  </a>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Contact
                  </a>
                </div>
              </div>

              {/* Company Column */}
              <div>
                <h4 className="text-white text-[13px] font-bold mb-2.5">
                  Company
                </h4>
                <div className="flex flex-col gap-1.5 text-[13px] text-white/75">
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    About
                  </a>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Sustainability
                  </a>
                  <a
                    href="#"
                    className="hover:text-white transition-colors duration-200">
                    Careers
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-[34px] pt-[18px] border-t border-white/10 text-[12px] text-white/40 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>© {currentYear} Trailhead. All rights reserved.</span>
            <div className="flex gap-6 text-white/40">
              <a
                href="#"
                className="hover:text-white/60 transition-colors duration-200">
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-white/60 transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
