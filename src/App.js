import React, { useState } from 'react';

const doctors = [
  { name: 'Dr. Ahmed Hassan', spec: 'General Practice & Family Medicine', exp: '15 Years Experience', edu: 'MD, Cairo University', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face' },
  { name: 'Dr. Mona Khalil', spec: "Pediatrics & Children's Health", exp: '10 Years Experience', edu: 'MD, Ain Shams University', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face' },
  { name: 'Dr. Omar Farouk', spec: 'Internal Medicine', exp: '12 Years Experience', edu: 'MD, Alexandria University', img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop&crop=face' },
  { name: 'Dr. Sarah Ahmed', spec: 'Dermatology & Skin Care', exp: '8 Years Experience', edu: 'MD, Mansoura University', img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop&crop=face' },
  { name: 'Dr. Nadia Hassan', spec: 'Gynecology & Obstetrics', exp: '14 Years Experience', edu: 'MD, Cairo University', img: 'https://images.unsplash.com/photo-1643297654416-05795d62e39c?w=200&h=200&fit=crop&crop=face' },
  { name: 'Dr. Karim Mansour', spec: 'Orthopedics & Bone Health', exp: '11 Years Experience', edu: 'MD, Ain Shams University', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop&crop=face' },
];

const galleryImages = [
  { label: 'Reception Area', img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=250&fit=crop' },
  { label: 'Consultation Room', img: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?w=400&h=250&fit=crop' },
  { label: 'Laboratory', img: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&h=250&fit=crop' },
  { label: 'Pediatrics Ward', img: 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=400&h=250&fit=crop' },
  { label: 'Waiting Lounge', img: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=250&fit=crop' },
  { label: 'Modern Equipment', img: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=400&h=250&fit=crop' },
];

function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to Al Shifa Clinic! How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', service: '', notes: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMessage = { role: 'user', content: input };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch('/api/clinic-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are Sara, a friendly assistant for Al Shifa Family Clinic in Cairo. Respond in the same language the user writes in - Arabic or English. Hours: Sat-Thu 9am-9pm, Friday closed. Location: 42 Makram Ebeid St, Nasr City, Cairo. Phone: +20 100 111 2222. WhatsApp: +20 100 111 2222. Fees: 200 EGP first visit, 150 EGP follow-up. Services: General practice, pediatrics, vaccinations, lab tests, dermatology, gynecology, orthopedics. Keep replies short and helpful.' },
            ...updatedMessages.filter(m => m.role === 'user' || (m.role === 'assistant' && !m.content.includes('Welcome')))
          ],
          max_tokens: 300
        })
      });
      const data = await response.json();
      if (data.choices && data.choices[0]) {
        setMessages(prev => [...prev, { role: 'assistant', content: data.choices[0].message.content }]);
      } else throw new Error('No response');
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Please call us at +20 100 111 2222' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#doctors', label: 'Doctors' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#location', label: 'Location' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">

      {/* TOP BAR */}
      <div className="bg-blue-800 text-white text-xs py-2 px-6 hidden md:flex justify-between items-center">
        <span>Sat-Thu: 9:00 AM - 9:00 PM | Friday: Closed</span>
        <span>Emergency: +20 100 111 2222</span>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white shadow-md sticky top-0 z-40 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">AS</div>
            <div>
              <h1 className="text-blue-800 font-bold text-xl leading-tight">Al Shifa Clinic</h1>
              <p className="text-gray-400 text-xs tracking-wider hidden md:block">FAMILY HEALTHCARE CENTER</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-sm text-gray-600 items-center">
            {navLinks.map((l, i) => <a key={i} href={l.href} className="hover:text-blue-700 font-medium transition">{l.label}</a>)}
            <a href="#booking" className="bg-blue-700 text-white px-5 py-2 rounded hover:bg-blue-800 transition font-medium">Book Now</a>
          </div>

          {/* Mobile Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-gray-700 transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            {navLinks.map((l, i) => (
              <a key={i} href={l.href} onClick={() => setMenuOpen(false)} className="text-gray-700 font-medium hover:text-blue-700 transition">{l.label}</a>
            ))}
            <a href="#booking" onClick={() => setMenuOpen(false)} className="bg-blue-700 text-white px-5 py-2 rounded text-center font-medium">Book Now</a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 py-20 md:py-28 px-6 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&fit=crop" alt="clinic" className="absolute inset-0 w-full h-full object-cover opacity-10" />
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="flex-1 text-white text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <div className="w-8 h-0.5 bg-blue-300"></div>
              <span className="text-blue-300 text-sm font-medium tracking-widest">TRUSTED SINCE 2009</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Your Family Health<br />Is Our <span className="text-yellow-400">Priority</span></h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">Comprehensive medical care for your entire family. Expert doctors, modern facilities, and compassionate service in Nasr City.</p>
            <div className="flex gap-4 justify-center md:justify-start flex-wrap">
              <a href="#booking" className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 px-8 py-3 rounded font-bold transition">Book Appointment</a>
              <a href="https://wa.me/201001112222" target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-400 text-white px-8 py-3 rounded font-bold transition flex items-center gap-2">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L0 24l6.302-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.034-1.388l-.36-.214-3.742.897.934-3.617-.235-.372A9.795 9.795 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
                WhatsApp Us
              </a>
            </div>
            <div className="flex gap-10 mt-12 pt-8 border-t border-blue-600 justify-center md:justify-start">
              <div><p className="text-3xl font-bold text-yellow-400">15+</p><p className="text-blue-200 text-sm">Years Experience</p></div>
              <div><p className="text-3xl font-bold text-yellow-400">5000+</p><p className="text-blue-200 text-sm">Patients Served</p></div>
              <div><p className="text-3xl font-bold text-yellow-400">6</p><p className="text-blue-200 text-sm">Specialist Doctors</p></div>
            </div>
          </div>
          <div className="flex-1 flex justify-center w-full">
            <div className="bg-white bg-opacity-10 backdrop-blur rounded-2xl p-8 border border-white border-opacity-20 w-full max-w-sm">
              <h3 className="text-white font-bold text-lg mb-6">Quick Appointment</h3>
              {formSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">✓</div>
                  <p className="text-white font-semibold">Booking Received!</p>
                  <p className="text-blue-200 text-sm mt-2">We will call you within 2 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleBooking} className="flex flex-col gap-3">
                  <input required placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-white bg-opacity-20 text-white placeholder-blue-200 border border-white border-opacity-30 rounded px-4 py-2.5 text-sm outline-none focus:border-yellow-400" />
                  <input required placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="bg-white bg-opacity-20 text-white placeholder-blue-200 border border-white border-opacity-30 rounded px-4 py-2.5 text-sm outline-none focus:border-yellow-400" />
                  <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="bg-white bg-opacity-20 text-white placeholder-blue-200 border border-white border-opacity-30 rounded px-4 py-2.5 text-sm outline-none focus:border-yellow-400" />
                  <select required value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="bg-white bg-opacity-20 text-white border border-white border-opacity-30 rounded px-4 py-2.5 text-sm outline-none focus:border-yellow-400">
                    <option value="" className="text-gray-800">Select Service</option>
                    <option value="general" className="text-gray-800">General Practice</option>
                    <option value="pediatrics" className="text-gray-800">Pediatrics</option>
                    <option value="vaccination" className="text-gray-800">Vaccination</option>
                    <option value="lab" className="text-gray-800">Lab Tests</option>
                    <option value="dermatology" className="text-gray-800">Dermatology</option>
                    <option value="gynecology" className="text-gray-800">Gynecology</option>
                    <option value="orthopedics" className="text-gray-800">Orthopedics</option>
                  </select>
                  <button type="submit" className="bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold py-3 rounded transition mt-1">Book Now</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* STATS BAR */}
      <div className="bg-blue-700 py-6 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          <div><p className="font-bold text-lg">Sat-Thu</p><p className="text-blue-200 text-sm">9:00 AM - 9:00 PM</p></div>
          <div><p className="font-bold text-lg">6 Doctors</p><p className="text-blue-200 text-sm">Specialists Available</p></div>
          <div><p className="font-bold text-lg">200 EGP</p><p className="text-blue-200 text-sm">First Visit</p></div>
          <div><p className="font-bold text-lg">150 EGP</p><p className="text-blue-200 text-sm">Follow-up</p></div>
        </div>
      </div>

      {/* SERVICES */}
      <div id="services" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-blue-700"></div>
              <span className="text-blue-700 text-sm font-semibold tracking-widest">WHAT WE OFFER</span>
              <div className="w-10 h-0.5 bg-blue-700"></div>
            </div>
            <h3 className="text-4xl font-bold text-gray-800">Our Medical Services</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Family Medicine', desc: 'Complete healthcare for all family members, from newborns to elderly patients.' },
              { num: '02', title: "Children's Health", desc: 'Specialized pediatric care, growth monitoring, and child-focused treatments.' },
              { num: '03', title: 'Vaccinations', desc: 'Comprehensive vaccination programs following international health guidelines.' },
              { num: '04', title: 'Laboratory Tests', desc: 'On-site diagnostic testing with accurate results delivered quickly.' },
              { num: '05', title: 'Dermatology', desc: 'Skin care, treatment of skin conditions, and cosmetic dermatology.' },
              { num: '06', title: 'Gynecology', desc: 'Women health services including prenatal care and routine checkups.' },
              { num: '07', title: 'Orthopedics', desc: 'Bone, joint, and muscle care for pain relief and injury recovery.' },
              { num: '08', title: 'Chronic Disease', desc: 'Ongoing management of diabetes, hypertension, and long-term conditions.' },
              { num: '09', title: 'General Practice', desc: 'Diagnosis and treatment of acute illnesses and routine health check-ups.' },
            ].map((s, i) => (
              <div key={i} className="bg-white p-6 border-l-4 border-blue-700 shadow-sm hover:shadow-md transition group">
                <p className="text-blue-200 font-bold text-2xl mb-3 group-hover:text-blue-700 transition">{s.num}</p>
                <h4 className="text-gray-800 font-bold text-lg mb-2">{s.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DOCTORS */}
      <div id="doctors" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-blue-700"></div>
              <span className="text-blue-700 text-sm font-semibold tracking-widest">MEDICAL TEAM</span>
              <div className="w-10 h-0.5 bg-blue-700"></div>
            </div>
            <h3 className="text-4xl font-bold text-gray-800">Our Doctors</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((d, i) => (
              <div key={i} className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition border border-gray-100">
                <img src={d.img} alt={d.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h4 className="text-gray-800 font-bold text-lg mb-1">{d.name}</h4>
                  <p className="text-blue-700 text-sm font-medium mb-1">{d.spec}</p>
                  <p className="text-gray-400 text-xs mb-3">{d.edu}</p>
                  <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full font-medium">{d.exp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GALLERY */}
      <div id="gallery" className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-blue-700"></div>
              <span className="text-blue-700 text-sm font-semibold tracking-widest">OUR FACILITY</span>
              <div className="w-10 h-0.5 bg-blue-700"></div>
            </div>
            <h3 className="text-4xl font-bold text-gray-800">Clinic Gallery</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((g, i) => (
              <div key={i} className="relative rounded-lg overflow-hidden group cursor-pointer">
                <img src={g.img} alt={g.label} className="w-full h-48 object-cover group-hover:scale-105 transition duration-300" />
                <div className="absolute inset-0 bg-blue-900 bg-opacity-40 group-hover:bg-opacity-20 transition flex items-end">
                  <p className="text-white font-semibold text-sm p-4">{g.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GOOGLE MAPS */}
      <div id="location" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-blue-700"></div>
              <span className="text-blue-700 text-sm font-semibold tracking-widest">FIND US</span>
              <div className="w-10 h-0.5 bg-blue-700"></div>
            </div>
            <h3 className="text-4xl font-bold text-gray-800">Our Location</h3>
            <p className="text-gray-500 mt-3">42 Makram Ebeid St, Nasr City, Cairo</p>
          </div>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1 rounded-xl overflow-hidden shadow-lg">
              <iframe
                title="Al Shifa Clinic Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3452.4!2d31.3400!3d30.0630!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAzJzQ2LjgiTiAzMcKwMjAnMjQuMCJF!5e0!3m2!1sen!2seg!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
            <div className="flex flex-col gap-6 md:w-72">
              <div className="p-6 border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition">
                <p className="text-blue-700 font-bold text-sm mb-2">ADDRESS</p>
                <p className="text-gray-600 text-sm">42 Makram Ebeid St, Nasr City, Cairo, Egypt</p>
              </div>
              <div className="p-6 border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition">
                <p className="text-blue-700 font-bold text-sm mb-2">HOURS</p>
                <p className="text-gray-600 text-sm">Sat - Thu: 9:00 AM - 9:00 PM</p>
                <p className="text-gray-600 text-sm">Friday: Closed</p>
              </div>
              <div className="p-6 border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-sm transition">
                <p className="text-blue-700 font-bold text-sm mb-2">CONTACT</p>
                <p className="text-gray-600 text-sm">+20 100 111 2222</p>
                <p className="text-gray-600 text-sm">info@alshifaclinic.com</p>
              </div>
              <a href="https://wa.me/201001112222" target="_blank" rel="noreferrer" className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-bold text-center transition flex items-center justify-center gap-2">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L0 24l6.302-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.034-1.388l-.36-.214-3.742.897.934-3.617-.235-.372A9.795 9.795 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* BOOKING */}
      <div id="booking" className="py-24 px-6 bg-blue-900">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-10 h-0.5 bg-yellow-400"></div>
              <span className="text-yellow-400 text-sm font-semibold tracking-widest">SCHEDULE A VISIT</span>
              <div className="w-10 h-0.5 bg-yellow-400"></div>
            </div>
            <h3 className="text-4xl font-bold text-white">Book an Appointment</h3>
            <p className="text-blue-300 mt-3">Fill in the form and we will confirm within 2 hours</p>
          </div>
          {formSubmitted ? (
            <div className="text-center py-12 bg-white bg-opacity-10 rounded-2xl">
              <div className="w-20 h-20 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-3xl font-bold">✓</div>
              <p className="text-white text-xl font-bold">Booking Confirmed!</p>
              <p className="text-blue-300 mt-2">We will call you at {formData.phone} within 2 hours.</p>
              <button onClick={() => { setFormSubmitted(false); setFormData({ name: '', phone: '', date: '', service: '', notes: '' }); }} className="mt-6 bg-yellow-400 text-blue-900 px-6 py-2 rounded font-bold hover:bg-yellow-300 transition">Book Another</button>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="bg-white rounded-2xl p-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm font-medium">Full Name *</label>
                <input required placeholder="Your full name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="border border-gray-200 rounded px-4 py-2.5 text-sm outline-none focus:border-blue-700" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm font-medium">Phone Number *</label>
                <input required placeholder="+20 1XX XXX XXXX" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="border border-gray-200 rounded px-4 py-2.5 text-sm outline-none focus:border-blue-700" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm font-medium">Preferred Date *</label>
                <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="border border-gray-200 rounded px-4 py-2.5 text-sm outline-none focus:border-blue-700" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-gray-600 text-sm font-medium">Service *</label>
                <select required value={formData.service} onChange={e => setFormData({...formData, service: e.target.value})} className="border border-gray-200 rounded px-4 py-2.5 text-sm outline-none focus:border-blue-700">
                  <option value="">Select a service</option>
                  <option value="general">General Practice</option>
                  <option value="pediatrics">Pediatrics</option>
                  <option value="vaccination">Vaccination</option>
                  <option value="lab">Lab Tests</option>
                  <option value="dermatology">Dermatology</option>
                  <option value="gynecology">Gynecology</option>
                  <option value="orthopedics">Orthopedics</option>
                </select>
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="text-gray-600 text-sm font-medium">Additional Notes</label>
                <textarea placeholder="Any symptoms or special requests..." value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} rows={3} className="border border-gray-200 rounded px-4 py-2.5 text-sm outline-none focus:border-blue-700 resize-none" />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded transition text-sm tracking-wider">CONFIRM APPOINTMENT</button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-blue-900 py-8 text-center text-blue-300 text-sm border-t border-blue-800">
        <p className="font-bold text-white mb-1">Al Shifa Family Clinic</p>
        <p>2024 All rights reserved | Built by Jaida Zeidan</p>
      </div>

      {/* WHATSAPP FLOATING BUTTON */}
      <a href="https://wa.me/201001112222" target="_blank" rel="noreferrer"
        className="fixed bottom-24 right-6 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-xl transition z-50 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-7 h-7 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.857L0 24l6.302-1.51A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 01-5.034-1.388l-.36-.214-3.742.897.934-3.617-.235-.372A9.795 9.795 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/></svg>
      </a>

      {/* AI CHAT BUTTON */}
      <button onClick={() => setChatOpen(!chatOpen)} className="fixed bottom-6 right-6 bg-blue-700 hover:bg-blue-800 text-white w-14 h-14 rounded-full shadow-xl transition z-50 font-bold text-lg">
        {chatOpen ? 'X' : 'Chat'}
      </button>

      {/* CHAT WINDOW */}
      {chatOpen && (
        <div className="fixed bottom-24 right-24 w-80 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 flex flex-col" style={{ height: '420px' }}>
          <div className="bg-blue-700 px-4 py-3 rounded-t-xl">
            <p className="text-white font-bold text-sm">Sara - Al Shifa Assistant</p>
            <p className="text-blue-200 text-xs">Available in Arabic and English</p>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((msg, i) => (
              <div key={i} className={`text-sm px-3 py-2 rounded-lg max-w-xs ${msg.role === 'assistant' ? 'bg-gray-100 text-gray-700 self-start' : 'bg-blue-700 text-white self-end'}`}>
                {msg.content}
              </div>
            ))}
            {loading && <div className="text-sm px-3 py-2 rounded-lg bg-gray-100 text-gray-400 self-start italic">Sara is typing...</div>}
          </div>
          <div className="p-3 border-t border-gray-100 flex gap-2">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && sendMessage()} placeholder="Ask in English or Arabic..." className="flex-1 bg-gray-50 text-gray-800 text-sm px-3 py-2 rounded-lg outline-none border border-gray-200 focus:border-blue-700" />
            <button onClick={sendMessage} disabled={loading} className="bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white px-3 py-2 rounded-lg text-sm transition">
              {loading ? '...' : 'Send'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;