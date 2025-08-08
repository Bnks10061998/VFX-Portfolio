import React from 'react'
export default function Sections() {
  return (
    <>
      <section id="portfolio" className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-6">Portfolio</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/10 p-6 rounded-xl">Project A</div>
          <div className="bg-white/10 p-6 rounded-xl">Project B</div>
          <div className="bg-white/10 p-6 rounded-xl">Project C</div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-6">About Us</h2>
        <p className="text-lg">I’m a passionate VFX artist who blends creativity with technology.</p>
      </section>

      <section id="services" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-semibold mb-6 text-center">Services</h2>
        <ul className="grid md:grid-cols-3 gap-6">
          <li className="bg-white/10 p-4 rounded-lg">3D Animation</li>
          <li className="bg-white/10 p-4 rounded-lg">Motion Graphics</li>
          <li className="bg-white/10 p-4 rounded-lg">Compositing</li>
        </ul>
      </section>

      <section id="pricing" className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-6">Pricing</h2>
        <p className="text-lg">Flexible pricing for freelancers, agencies & studios.</p>
      </section>

      <section id="testimonials" className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-semibold mb-6">Testimonials</h2>
        <p className="text-lg italic">"Amazing creativity and timely delivery!" - A Happy Client</p>
      </section>

      <section id="contact" className="py-20 px-6 text-center">
        <h2 className="text-4xl font-semibold mb-4">Contact Us</h2>
        <p className="text-lg">Email: <a href="mailto:designer@example.com" className="text-purple-400 underline">designer@example.com</a></p>
      </section>
    </>
  )
}
