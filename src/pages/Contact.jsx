export default function Contact() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-24 px-6 bg-charcoal text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-gold text-sm uppercase tracking-[0.3em] mb-3">Get In Touch</p>
          <h1 className="text-4xl md:text-6xl font-bold text-cream font-serif leading-tight">
            Let's Build
            <br />
            <span className="text-gold">Together</span>
          </h1>
          <p className="mt-6 text-cream/60 text-lg">
            Whether you're a customer, investor, or just have a question —
            we'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <p className="text-gold text-sm uppercase tracking-[0.3em] mb-3">Contact</p>
            <h2 className="section-title mb-6">Send Us a Message</h2>
            <p className="text-jet-light/70 leading-relaxed mb-8">
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full bg-white border border-gold/20 px-4 py-3 text-charcoal placeholder:text-jet-light/40 focus:outline-none focus:border-gold transition-colors"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full bg-white border border-gold/20 px-4 py-3 text-charcoal placeholder:text-jet-light/40 focus:outline-none focus:border-gold transition-colors"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white border border-gold/20 px-4 py-3 text-charcoal placeholder:text-jet-light/40 focus:outline-none focus:border-gold transition-colors"
              />
              <select className="w-full bg-white border border-gold/20 px-4 py-3 text-charcoal focus:outline-none focus:border-gold transition-colors">
                <option value="">Select a topic</option>
                <option>General Inquiry</option>
                <option>Product Question</option>
                <option>Partnerships</option>
                <option>Investors</option>
                <option>Press & Media</option>
              </select>
              <textarea
                rows={5}
                placeholder="Your message..."
                className="w-full bg-white border border-gold/20 px-4 py-3 text-charcoal placeholder:text-jet-light/40 focus:outline-none focus:border-gold transition-colors resize-none"
              />
              <button className="btn-primary w-full">Send Message</button>
            </div>
          </div>

          <div className="md:pl-12 md:border-l border-gold/20">
            <p className="text-gold text-sm uppercase tracking-[0.3em] mb-3">Info</p>
            <h2 className="section-title mb-6">Other Ways to Reach Us</h2>

            <div className="space-y-8">
              <div>
                <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-1">Email</h4>
                <p className="text-jet-light/70">hello@projectj.com</p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-1">Social</h4>
                <div className="flex flex-col gap-1 text-jet-light/70">
                  <span>@project.j — Instagram / TikTok</span>
                  <span>@projectj — X / Twitter</span>
                  <span>Project J — YouTube</span>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-1">Founding Member Waitlist</h4>
                <p className="text-jet-light/70">
                  Get early access, exclusive drops, and founder-level pricing.
                  Use the form or email <span className="text-gold">founders@projectj.com</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
