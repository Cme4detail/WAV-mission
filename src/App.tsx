/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  Car, 
  Award, 
  Users, 
  ArrowRight, 
  Mail, 
  Linkedin, 
  Presentation, 
  ExternalLink, 
  CheckCircle2,
  MapPin,
  ShieldCheck,
  BrainCircuit,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WAV_MISSION_CONTENT = {
  story: {
    title: "He Served This Country. Now He Can't Get to His Doctor.",
    description: "An 84-year-old veteran in Florida. Born in Alabama. Raised his family in Los Angeles. He gave this country decades of his life — and right now, he can't get a ride to his next appointment.",
    context: "Through the WAV mission — a collaboration between TYME INC, LADYDAYDAO, and a growing network of partners — we're working to secure wheelchair-accessible veteran transportation (WAV) for veterans who have aged past the point where independence is guaranteed, but whose dignity is non-negotiable."
  },
  grants: [
    { name: "Hiring Our Heroes", amount: "Up to $25,000", description: "Grants for veteran employment and entrepreneurship." },
    { name: "Warrior Rising", amount: "Up to $20,000", description: "Business program and funding for veteran entrepreneurs." },
    { name: "SBA SDVOSB", amount: "5% Federal Set-aside", description: "Service-Disabled Veteran-Owned Small Business certification." },
    { name: "Farmer Veteran Fellowship", amount: "Direct Vendor Payment", description: "Funding for equipment and supplies for farmer veterans." }
  ],
  partners: [
    { 
      name: "AI Ready Veteran", 
      type: "501(c)(3) Nonprofit", 
      description: "Equipping military members and families with essential AI skills for transitions and entrepreneurship.",
      icon: <BrainCircuit className="w-6 h-6" />
    },
    { 
      name: "Guam APEX Accelerator", 
      type: "Government Contracting", 
      description: "Providing education and training for local businesses to participate in federal and local government contracting.",
      icon: <Globe className="w-6 h-6" />
    },
    { 
      name: "LADYDAYDAO", 
      type: "Web3 Infrastructure", 
      description: "Building access through $AZUSD token rewards and transparent fund flows for underserved communities.",
      icon: <ShieldCheck className="w-6 h-6" />
    }
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'newsletter' | 'social' | 'pitch'>('newsletter');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Car className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight">WAV MISSION</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#story" className="hover:text-blue-600 transition-colors">The Story</a>
              <a href="#resources" className="hover:text-blue-600 transition-colors">Resources</a>
              <a href="#partners" className="hover:text-blue-600 transition-colors">Partners</a>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all shadow-sm">
                Support Mission
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="story" className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold tracking-wider uppercase mb-4">
                Urgent Mission
              </span>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight mb-6">
                {WAV_MISSION_CONTENT.story.title}
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                {WAV_MISSION_CONTENT.story.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-all group shadow-lg">
                  Fund Transportation <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition-all">
                  Read Full Story
                </button>
              </div>
              
              <div className="mt-12 flex items-center gap-6 border-t border-slate-200 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/v${i}/100/100`}
                      className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                      alt="Supporter"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-500 font-medium">
                  Joined by <span className="text-slate-900 font-bold">500+ supporters</span> this week
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative">
                <img 
                  src="https://picsum.photos/seed/veteran-support/1200/1200" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                  alt="Veteran Support"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium">Florida, USA</span>
                  </div>
                  <p className="text-lg font-medium italic">"Dignity is non-negotiable."</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-600/5 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Suite Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">The Content Suite</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Repurposing the mission across platforms to maximize awareness and impact.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: 'newsletter', label: 'Newsletter', icon: <Mail className="w-4 h-4" /> },
              { id: 'social', label: 'Social Post', icon: <Linkedin className="w-4 h-4" /> },
              { id: 'pitch', label: 'Pitch Deck', icon: <Presentation className="w-4 h-4" /> }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                  activeTab === tab.id 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200 shadow-sm"
              >
                {activeTab === 'newsletter' && (
                  <div className="prose prose-slate max-w-none">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">
                      <Mail className="w-4 h-4" /> Substack Draft
                    </div>
                    <h3 className="text-2xl font-bold mb-6">Subject: He Served This Country. Now He Can't Get to His Doctor.</h3>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      There's a veteran in Florida. He's 84 years old. Born in Alabama. Raised his family in Los Angeles. He gave this country decades of his life — and right now, he can't get a ride to his next appointment.
                    </p>
                    <p className="text-slate-700 leading-relaxed mb-6">
                      This isn't a story about the system failing. It's a story about what happens when communities step in where systems fall short.
                    </p>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 mb-6">
                      <h4 className="font-bold mb-2">What TYME INC and LADYDAYDAO are doing:</h4>
                      <p className="text-sm text-slate-600">
                        We're connecting the dots. Climate education. Token rewards through $AZUSD. Impact storytelling. And direct advocacy for veterans like the one in Florida who just needs a safe, accessible ride.
                      </p>
                    </div>
                    <button className="text-blue-600 font-bold flex items-center gap-2 hover:underline">
                      Read full newsletter <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {activeTab === 'social' && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-4 uppercase tracking-widest">
                      <Linkedin className="w-4 h-4" /> LinkedIn / Social
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200">
                      <p className="text-slate-800 whitespace-pre-line leading-relaxed">
                        An 84-year-old veteran in Florida can't get a wheelchair-accessible ride to his doctor.
                        {"\n\n"}
                        He was born in Alabama. Raised a family in Los Angeles. Served this country with everything he had.
                        {"\n\n"}
                        Now we're fighting for him.
                        {"\n\n"}
                        The WAV mission — led by TYME INC and LADYDAYDAO — is about more than transportation. It's about proving that the communities veterans built deserve to catch them on the way down.
                      </p>
                    </div>
                    <div className="flex gap-4">
                      <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-bold shadow-md">Copy Post</button>
                      <button className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg text-sm font-bold">Download Assets</button>
                    </div>
                  </div>
                )}

                {activeTab === 'pitch' && (
                  <div className="grid md:grid-cols-2 gap-6">
                    {[
                      { title: "The Problem", content: "Over 4 million veterans over age 65 face transportation barriers to healthcare." },
                      { title: "The Mission", content: "Direct-action initiative to fund accessible transportation for aging veterans." },
                      { title: "The Ecosystem", content: "Leveraging AI Ready Veteran, Guam APEX, and SBA SDVOSB programs." },
                      { title: "The Ask", content: "Fund the immediate WAV need and partner with LADYDAYDAO to scale." }
                    ].map((point, i) => (
                      <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blue-300 transition-colors">
                        <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-blue-600" />
                          {point.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed">{point.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section id="resources" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Grant Landscape</h2>
              <p className="text-slate-600">The infrastructure exists. The gap is awareness and connection.</p>
            </div>
            <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
              View All Grants <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WAV_MISSION_CONTENT.grants.map((grant, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-6">
                  <Award className="text-blue-600 w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{grant.name}</h3>
                <p className="text-blue-600 font-bold text-sm mb-4">{grant.amount}</p>
                <p className="text-sm text-slate-500 leading-relaxed">{grant.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">The WAV Ecosystem</h2>
              <div className="space-y-8">
                {[
                  { 
                    title: "Direct Action", 
                    desc: "Funding immediate wheelchair-accessible transportation for aging veterans in underserved metros.",
                    color: "bg-blue-500"
                  },
                  { 
                    title: "Web3 Infrastructure", 
                    desc: "LADYDAYDAO provides the rails: $AZUSD token rewards and transparent fund flows.",
                    color: "bg-purple-500"
                  },
                  { 
                    title: "Skill Empowerment", 
                    desc: "AI Ready Veteran equips families with essential AI skills for financial stability.",
                    color: "bg-emerald-500"
                  },
                  { 
                    title: "Federal Access", 
                    desc: "Guam APEX and SBA SDVOSB programs open doors to federal contracting revenue.",
                    color: "bg-orange-500"
                  }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6"
                  >
                    <div className={`shrink-0 w-1 h-16 ${item.color} rounded-full`} />
                    <div>
                      <h4 className="font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-blue-600/20 rounded-full absolute inset-0 blur-3xl animate-pulse" />
              <div className="relative bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-8 rounded-[2rem] shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center">
                    <BrainCircuit className="w-8 h-8 text-blue-400 mb-4" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">AI Ready</span>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center">
                    <Globe className="w-8 h-8 text-emerald-400 mb-4" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Guam APEX</span>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center">
                    <ShieldCheck className="w-8 h-8 text-purple-400 mb-4" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">LADYDAYDAO</span>
                  </div>
                  <div className="bg-slate-900 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center">
                    <Award className="w-8 h-8 text-orange-400 mb-4" />
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">SBA SDVOSB</span>
                  </div>
                </div>
                <div className="mt-6 p-6 bg-blue-600 rounded-2xl text-center shadow-lg shadow-blue-900/40">
                  <Car className="w-10 h-10 text-white mx-auto mb-2" />
                  <p className="font-bold">WAV MISSION HUB</p>
                  <p className="text-xs text-blue-100 opacity-80">Centralizing Support & Access</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Strategic Partners</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Collaborating with organizations that provide the tools, training, and infrastructure to support our veterans.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {WAV_MISSION_CONTENT.partners.map((partner, i) => (
              <div key={i} className="group p-8 rounded-3xl bg-slate-50 border border-transparent hover:border-blue-200 hover:bg-white transition-all duration-300">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {partner.icon}
                </div>
                <h3 className="font-bold text-xl mb-1">{partner.name}</h3>
                <p className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-4">{partner.type}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{partner.description}</p>
                <button className="flex items-center gap-2 text-slate-900 font-bold text-sm hover:text-blue-600 transition-colors">
                  Learn More <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px]" />
            </div>
            
            <div className="relative z-10">
              <Heart className="w-16 h-16 text-blue-500 mx-auto mb-8 animate-pulse" />
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Support the WAV Mission Today
              </h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
                Join TYME INC and LADYDAYDAO in closing the gap for veterans who have already waited long enough.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/20">
                  Donate Now
                </button>
                <button className="bg-white/10 text-white backdrop-blur-md border border-white/20 px-10 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all">
                  Become a Partner
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Car className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-lg tracking-tight">WAV MISSION</span>
              </div>
              <p className="text-slate-500 max-w-sm leading-relaxed">
                A direct-action initiative to fund accessible transportation for aging veterans, powered by community trust and decentralized infrastructure.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Our Partners</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Grant List</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6">Connect</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Twitter / X</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Substack</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Linktree</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-slate-400">
              © 2026 WAV Mission. A collaboration between TYME INC & LADYDAYDAO.
            </p>
            <div className="flex items-center gap-6">
              <Users className="w-4 h-4 text-slate-300" />
              <Heart className="w-4 h-4 text-slate-300" />
              <ShieldCheck className="w-4 h-4 text-slate-300" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
