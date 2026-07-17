export function Footer() {
  return (
    <footer className="bg-cafe-espresso pt-32 pb-12 px-6 border-t border-cafe-gold/20">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="text-6xl md:text-8xl font-serif text-cafe-cream tracking-widest mb-16 opacity-80">
          CRIOLLO
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl text-center md:text-left mb-24">
          <div>
            <h4 className="text-cafe-gold uppercase tracking-widest text-xs mb-6">Location</h4>
            <p className="text-cafe-beige/70 font-light text-sm leading-loose">
              Le press, 29 Naval Kishore Rd<br />
              Hazratganj, Lucknow<br />
              Uttar Pradesh, India
            </p>
          </div>
          <div className="text-center">
            <h4 className="text-cafe-gold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <p className="text-cafe-beige/70 font-light text-sm leading-loose">
              +91 84204 93998<br />
              reservations@criollocafe.com
            </p>
          </div>
          <div className="text-center md:text-right">
            <h4 className="text-cafe-gold uppercase tracking-widest text-xs mb-6">Hours</h4>
            <p className="text-cafe-beige/70 font-light text-sm leading-loose">
              Monday - Sunday<br />
              11:00 AM - 9:30 PM
            </p>
          </div>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-cafe-gold/10 text-xs text-cafe-beige/50">
          <p>&copy; {new Date().getFullYear()} Criollo Cafe. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-cafe-gold transition-colors">Instagram</a>
            <a href="#" className="hover:text-cafe-gold transition-colors">Facebook</a>
            <a href="#" className="hover:text-cafe-gold transition-colors">Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
