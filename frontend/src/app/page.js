import Navbar from '@/components/Navbar';
import { Shield, MapPin, Brain, Bell, Users, Star, ArrowRight, Phone, Mail, ChevronRight, Heart, Zap, Lock, Send, MessageCircle, Globe, Camera } from 'lucide-react';
export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />

      {/* ═══════════════════════════════════════════
          🎯 HERO SECTION
      ═══════════════════════════════════════════ */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700 overflow-hidden"
      >
        {/* Animated background blobs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float" style={{ animationDelay: '2s' }} />

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-2 mb-8 animate-fadeIn">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium">AI-Powered Safety Ecosystem</span>
          </div>

          {/* Main heading */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fadeInUp leading-tight">
            🌸 <span className="block">Safety of</span>
            <span className="bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
              Women
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-4 opacity-90 animate-fadeInUp max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
            Empowering women everywhere with smart wearable technology,
            real-time AI threat detection, and instant emergency response.
          </p>

          <p className="text-base md:text-lg mb-10 opacity-70 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            Because every woman deserves to feel safe — anywhere, anytime.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <button className="group flex items-center justify-center gap-2 bg-white text-purple-700 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-2 border-2 border-white/50 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 hover:border-white transition-all duration-300 backdrop-blur-sm">
              Watch Demo
              <span className="w-6 h-6 flex items-center justify-center bg-white/20 rounded-full text-sm">▶</span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 opacity-70 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
            {[
              { icon: '🛡️', text: '99.9% Uptime' },
              { icon: '⚡', text: '<3s Response Time' },
              { icon: '🌍', text: '50+ Cities' },
              { icon: '👩', text: '10,000+ Women Protected' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-medium">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/60 animate-bounce">
          <span className="text-xs">Scroll down</span>
          <div className="w-5 h-8 border-2 border-white/40 rounded-full flex justify-center pt-1">
            <div className="w-1 h-2 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          💡 WHAT IS SOW SECTION
      ═══════════════════════════════════════════ */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-pink-50 text-pink-600 rounded-full px-4 py-2 text-sm font-semibold mb-6">
                <Heart className="w-4 h-4" />
                Our Mission
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                What is{' '}
                <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  SOW?
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                <strong className="text-gray-900">SOW (Safety of Women)</strong> is an intelligent safety
                ecosystem that combines cutting-edge wearable technology with AI-powered threat
                detection to protect women in real-time.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our system continuously monitors your environment, detects potential threats,
                and instantly alerts your trusted contacts and local authorities — so you're
                never alone, even when you are.
              </p>

              {/* Mission pillars */}
              <div className="space-y-4">
                {[
                  { icon: Shield, title: 'Proactive Protection', desc: 'AI detects threats before they escalate', color: 'text-pink-500', bg: 'bg-pink-50' },
                  { icon: Zap, title: 'Instant Response', desc: 'Emergency alerts sent in under 3 seconds', color: 'text-purple-500', bg: 'bg-purple-50' },
                  { icon: Lock, title: 'Privacy First', desc: 'Your data is encrypted and always secure', color: 'text-indigo-500', bg: 'bg-indigo-50' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`${item.bg} ${item.color} p-3 rounded-lg flex-shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Visual card */}
            <div className="relative">
              <div className="bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl">
                <div className="text-center mb-8">
                  <div className="text-8xl mb-4 animate-float">🌸</div>
                  <h3 className="text-2xl font-bold">SOW Device</h3>
                  <p className="text-white/70 text-sm mt-1">Smart Wearable Safety Band</p>
                </div>

                {/* Feature pills */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: '📍', label: 'GPS Tracking' },
                    { icon: '🤖', label: 'AI Detection' },
                    { icon: '🔔', label: 'SOS Alert' },
                    { icon: '❤️', label: 'Heart Rate' },
                    { icon: '🔊', label: 'Loud Alarm' },
                    { icon: '📱', label: 'App Sync' },
                  ].map((f, i) => (
                    <div key={i} className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
                      <span className="text-xl">{f.icon}</span>
                      <span className="text-sm font-medium">{f.label}</span>
                    </div>
                  ))}
                </div>

                {/* Status indicator */}
                <div className="mt-6 bg-white/10 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-sm font-medium">System Status</span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-sm text-green-300 font-semibold">Active & Protected</span>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-500">10K+</div>
                  <div className="text-xs text-gray-500">Women Protected</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-500">99%</div>
                  <div className="text-xs text-gray-500">Accuracy Rate</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ⚙️ HOW IT WORKS SECTION
      ═══════════════════════════════════════════ */}
      <section id="how-it-works" className="py-24 bg-gradient-to-br from-gray-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
              <Zap className="w-4 h-4" />
              Simple & Powerful
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                SOW Works
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three simple steps to complete protection — set up once, stay safe always.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-pink-300 to-purple-300" />

            {[
              {
                step: '01',
                icon: '⌚',
                title: 'Wear the Device',
                desc: 'Wear the SOW smart band on your wrist. It continuously monitors your vitals, location, and surrounding environment using built-in sensors.',
                color: 'from-pink-500 to-rose-500',
                features: ['GPS Module', 'Heart Rate Sensor', 'Accelerometer', 'Mic Detection'],
              },
              {
                step: '02',
                icon: '🤖',
                title: 'AI Analyzes Threats',
                desc: 'Our AI engine processes real-time data from your device, detecting abnormal patterns like sudden movement, unusual sounds, or distress signals.',
                color: 'from-purple-500 to-indigo-500',
                features: ['Threat Detection', 'Pattern Analysis', 'Voice Recognition', 'Anomaly Detection'],
              },
              {
                step: '03',
                icon: '🚨',
                title: 'Instant Alert Sent',
                desc: 'Within seconds, SOW alerts your emergency contacts with your GPS location, sends an SOS to nearby authorities, and activates the onboard alarm.',
                color: 'from-indigo-500 to-blue-500',
                features: ['SMS & Call Alert', 'Live Location Share', 'Police Notification', '110dB Siren'],
              },
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100">
                  {/* Step number */}
                  <div className="text-7xl font-black text-gray-100 absolute top-4 right-6 leading-none select-none">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg`}>
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{item.desc}</p>

                  {/* Feature list */}
                  <ul className="space-y-2">
                    {item.features.map((f, fi) => (
                      <li key={fi} className="flex items-center gap-2 text-sm text-gray-600">
                        <ChevronRight className="w-4 h-4 text-pink-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          ✨ FEATURES GRID SECTION
      ═══════════════════════════════════════════ */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 rounded-full px-4 py-2 text-sm font-semibold mb-4">
              <Star className="w-4 h-4" />
              Everything You Need
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Powerful{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Features
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A complete safety ecosystem designed with women's needs at the center.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '⌚',
                title: 'Smart Wearable',
                desc: 'Lightweight ESP32-powered band with GPS, sensors, and a panic button. Waterproof and all-day battery life.',
                color: 'from-pink-500 to-rose-500',
                tags: ['ESP32', 'GPS', 'Waterproof'],
              },
              {
                icon: '📍',
                title: 'Real-Time Tracking',
                desc: 'Live GPS location sharing with trusted contacts. Automatic check-ins and safe route suggestions.',
                color: 'from-purple-500 to-pink-500',
                tags: ['Live GPS', 'Safe Routes', 'Check-ins'],
              },
              {
                icon: '🧠',
                title: 'AI Threat Detection',
                desc: 'Machine learning models analyze voice patterns, movement, and vitals to detect threats instantly.',
                color: 'from-indigo-500 to-purple-500',
                tags: ['ML Model', 'Voice AI', 'Vitals'],
              },
              {
                icon: '🚨',
                title: 'Emergency Response',
                desc: 'One-tap SOS, automatic alerts to contacts, and direct notification to local law enforcement.',
                color: 'from-red-500 to-pink-500',
                tags: ['One-tap SOS', 'Auto Alert', 'Police Link'],
              },
              {
                icon: '🔒',
                title: 'End-to-End Encryption',
                desc: 'All your data — location, health stats, messages — is encrypted with military-grade security.',
                color: 'from-green-500 to-teal-500',
                tags: ['AES-256', 'Zero-Knowledge', 'Private'],
              },
              {
                icon: '👥',
                title: 'Trusted Circle',
                desc: 'Add up to 5 trusted contacts who receive instant alerts, your live location, and can call you directly.',
                color: 'from-blue-500 to-indigo-500',
                tags: ['5 Contacts', 'Instant Alert', 'Live Link'],
              },
              {
                icon: '📊',
                title: 'Safety Analytics',
                desc: 'Weekly safety reports, route history, and threat analysis to help you make informed safety decisions.',
                color: 'from-orange-500 to-red-500',
                tags: ['Reports', 'History', 'Insights'],
              },
              {
                icon: '🌙',
                title: '24/7 Monitoring',
                desc: 'Round-the-clock system monitoring ensures you\'re protected day and night, even while you sleep.',
                color: 'from-violet-500 to-purple-500',
                tags: ['Always On', 'Night Mode', 'Sleep Track'],
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group bg-white border border-gray-100 rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                {/* Icon */}
                <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{feature.desc}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {feature.tags.map((tag, ti) => (
                    <span key={ti} className="text-xs bg-gray-100 text-gray-600 rounded-full px-2 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          📊 IMPACT STATS SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-24 bg-gradient-to-br from-pink-600 via-purple-600 to-indigo-700 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl opacity-80">
              Real results from real women who trust SOW every day.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Women Protected', icon: '👩', desc: 'Active users across India' },
              { number: '50+', label: 'Cities Covered', icon: '🏙️', desc: 'And growing every month' },
              { number: '< 3s', label: 'Alert Response', icon: '⚡', desc: 'Average emergency response' },
              { number: '99.9%', label: 'Uptime Guarantee', icon: '🛡️', desc: 'Always there when needed' },
            ].map((stat, i) => (
              <div key={i} className="text-center text-white group">
                <div className="text-5xl mb-3 group-hover:animate-float">{stat.icon}</div>
                <div className="text-4xl md:text-5xl font-black mb-2">{stat.number}</div>
                <div className="text-lg font-semibold mb-1">{stat.label}</div>
                <div className="text-white/60 text-sm">{stat.desc}</div>
              </div>
            ))}
          </div>

          {/* Testimonial strip */}
          <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="text-5xl">💬</div>
              <div className="flex-1 text-white text-center md:text-left">
                <p className="text-lg italic opacity-90 mb-2">
                  "SOW gave me confidence to travel alone at night. When I felt unsafe, one press of the button 
                  and my family knew exactly where I was. This device is a lifesaver."
                </p>
                <p className="text-sm font-semibold opacity-70">— Priya S., Mumbai | SOW User since 2024</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          🚀 CALL TO ACTION SECTION
      ═══════════════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-12 border border-pink-100 shadow-xl">
            <div className="text-6xl mb-6 animate-float">🌸</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Start Your Safety{' '}
              <span className="bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                Journey Today
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of women who've taken control of their safety.
              Set up in minutes. Protected for life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="group flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 px-10 py-4 rounded-full font-bold text-lg hover:border-pink-400 hover:text-pink-600 transition-all duration-300">
                Learn More
              </button>
            </div>

            <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
              <Shield className="w-4 h-4" />
              No credit card required · Free 30-day trial · Cancel anytime
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          📄 FOOTER SECTION
      ═══════════════════════════════════════════ */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-pink-500 to-purple-600 p-2 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">SOW</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Empowering women with smart technology, AI protection, and instant emergency response.
              </p>
              {/* Social links */}
              <div className="flex gap-3">
                {[
  { icon: Send, href: '#', label: 'Telegram' },
  { icon: MessageCircle, href: '#', label: 'Chat' },
  { icon: Globe, href: '#', label: 'Website' },
  { icon: Camera, href: '#', label: 'Instagram' },
].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-br hover:from-pink-500 hover:to-purple-600 transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: 'Product',
                links: ['Features', 'How It Works', 'Pricing', 'Download App', 'Hardware'],
              },
              {
                title: 'Company',
                links: ['About Us', 'Our Mission', 'Team', 'Careers', 'Press'],
              },
              {
                title: 'Support',
                links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Community'],
              },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, li) => (
                    <li key={li}>
                      <a href="#" className="text-gray-400 text-sm hover:text-pink-400 transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact bar */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex flex-wrap gap-6">
                <a href="tel:+911800" className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors text-sm">
                  <Phone className="w-4 h-4" />
                  Emergency: 1800-SOW-SAFE
                </a>
                <a href="mailto:help@sow.in" className="flex items-center gap-2 text-gray-400 hover:text-pink-400 transition-colors text-sm">
                  <Mail className="w-4 h-4" />
                  help@sow.in
                </a>
              </div>
              <div className="flex items-center gap-2 bg-green-900/30 border border-green-700/50 rounded-full px-4 py-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-medium">All systems operational</span>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
            <p>© 2025 SOW – Safety of Women. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> for women everywhere
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}