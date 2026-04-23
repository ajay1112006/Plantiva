import { Leaf, Camera, Send, Share2, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#030803] text-white py-16 border-t border-white/5">
      <div className="premium-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="text-accent w-6 h-6" />
              <span className="text-2xl font-bold tracking-tight">Plantiva</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              Empowering plant lovers with AI-driven insights for healthier, happier greenery. Join our community of thousands.
            </p>
            <div className="flex items-center gap-4">
              <Camera className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Send className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Share2 className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Resources</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Plant Care Guides</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Disease Database</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API for Developers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community Forum</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <p className="text-gray-400 mb-6">Get tips and tricks directly to your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-accent"
              />
              <button className="p-3 bg-[#00ff88] rounded-xl hover:bg-white transition-all shadow-[0_0_15px_rgba(0,255,136,0.3)] hover:shadow-[0_0_25px_rgba(0,255,136,0.5)]">
                <Mail className="w-5 h-5 text-[#050a06]" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 mt-16 pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Plantiva AI. All rights reserved. Made with 💚 by botanical enthusiasts.
        </div>
      </div>
    </footer>
  );
}
