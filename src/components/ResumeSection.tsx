import React, { useState } from "react";
import { CAREER_EXPERIENCES, SKILLS_DATA, EDUCATION_DATA, CV_SUMMARY } from "../data";
import { Briefcase, GraduationCap, Award, Compass, Sparkles, Languages, CheckCircle2, TrendingUp, Cpu, Server } from "lucide-react";

export function ResumeSection() {
  const [activeTab, setActiveTab] = useState<"experience" | "skills" | "education">("experience");
  const [selectedExpId, setSelectedExpId] = useState<string | null>("exp_1");
  const [skillFilter, setSkillFilter] = useState<string>("All");

  // DevOps Impact Simulator variables
  const [vpsMigrationSavings, setVpsMigrationSavings] = useState(35);
  const [sprintMultiplier, setSprintMultiplier] = useState(20);
  const [loadTimeOptimization, setLoadTimeOptimization] = useState(25);

  const categories = ["All", "Frontend", "Backend", "DevOps & Cloud", "Management & Agile"];
  
  const filteredSkills = skillFilter === "All"
    ? SKILLS_DATA
    : SKILLS_DATA.filter(s => s.category.includes(skillFilter.replace(" & ", " & ")));

  // Simulated calculations for Patrick's impact
  const calculatedSavings = Math.round(14500 * (vpsMigrationSavings / 100));
  const developerHoursSaved = Math.round(160 * (sprintMultiplier / 100) * 8); 

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="resume-section">
      {/* Sidebar Profile & Resume Metadata */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl"></div>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-950/50 border border-cyan-800/40 flex items-center justify-center text-cyan-400">
              <Cpu className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-100 tracking-tight">Patrick Hermez</h3>
              <p className="font-mono text-xs text-cyan-400">Senior Full-Stack Web Developer</p>
            </div>
          </div>
          
          <p className="text-slate-400 text-xs leading-relaxed mb-4">
            {CV_SUMMARY}
          </p>

          <div className="border-t border-slate-800/80 pt-4 space-y-2.5 font-mono text-xs">
            <div className="flex justify-between items-center text-slate-400">
              <span>Status:</span>
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                ACTIVE & AVAILABLE
              </span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Location:</span>
              <span className="text-slate-200">Mount Lebanon Governorate</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Relocation:</span>
              <span className="text-cyan-400">Yes, open globally</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Email:</span>
              <span className="text-slate-200 text-right hover:text-cyan-400 transition-colors">
                <a href="mailto:patrick.e.hermez@gmail.com">patrick.e.hermez@gmail.com</a>
              </span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>LinkedIn:</span>
              <span className="text-slate-200 text-right hover:text-cyan-400 transition-colors">
                <a href="https://lb.linkedin.com/in/patrick-hermez-03a722197" target="_blank" rel="noopener noreferrer" className="underline decoration-cyan-500/30 hover:decoration-cyan-400">patrick-hermez</a>
              </span>
            </div>
          </div>
        </div>

        {/* DevOps ROI Simulation Tool - Interactive Proof of understanding of Patrick's work */}
        <div className="bg-slate-900/40 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-md space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h4 className="font-sans font-bold text-slate-200 text-sm">Interactive DevOps ROI Estimator</h4>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Patrick's CV showcases real-world infrastructure results. Adjust parameters below to simulate the projected annual business value Patrick unblocks based on his metrics.
          </p>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Core Web Vitals Improvement:</span>
                <span className="text-cyan-400">{loadTimeOptimization}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="50" 
                value={loadTimeOptimization} 
                onChange={(e) => setLoadTimeOptimization(Number(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Migration VPS Savings:</span>
                <span className="text-cyan-400">{vpsMigrationSavings}%</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="60" 
                value={vpsMigrationSavings} 
                onChange={(e) => setVpsMigrationSavings(Number(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Sprint Speedup:</span>
                <span className="text-cyan-400">+{sprintMultiplier}%</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="45" 
                value={sprintMultiplier} 
                onChange={(e) => setSprintMultiplier(Number(e.target.value))}
                className="w-full accent-cyan-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800/60 p-3.5 rounded-xl space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-[11px]">Hosting Cost Cut:</span>
              <span className="text-emerald-400 font-mono font-bold text-xs">${calculatedSavings}/yr</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-[11px]">Developer Capacity Freed:</span>
              <span className="text-emerald-400 font-mono font-bold text-xs">+{developerHoursSaved} hours/yr</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-[11px]">Projected Bounce Rate reduction:</span>
              <span className="text-cyan-400 font-mono font-bold text-xs">-{Math.round(loadTimeOptimization * 0.45)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Tab content Container */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        {/* Navigation Tab Elements */}
        <div className="bg-slate-950/60 border border-slate-800 p-1 rounded-xl grid grid-cols-3 gap-1 w-full sm:flex sm:w-auto sm:self-start">
          <button
            onClick={() => setActiveTab("experience")}
            className={`px-1.5 py-2.5 sm:px-4 sm:py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-xs font-mono rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center sm:text-left h-full ${
              activeTab === "experience"
                ? "bg-slate-800 text-cyan-400 border border-slate-700/60 shadow-lg"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5 shrink-0" />
            <span className="leading-tight">Work History</span>
          </button>
          
          <button
            onClick={() => setActiveTab("skills")}
            className={`px-1.5 py-2.5 sm:px-4 sm:py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-xs font-mono rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center sm:text-left h-full ${
              activeTab === "skills"
                ? "bg-slate-800 text-cyan-400 border border-slate-700/60 shadow-lg"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <Award className="w-3.5 h-3.5 shrink-0" />
            <span className="leading-tight">Skills Matrix</span>
          </button>
          
          <button
            onClick={() => setActiveTab("education")}
            className={`px-1.5 py-2.5 sm:px-4 sm:py-2 text-[9.5px] min-[360px]:text-[10.5px] sm:text-xs font-mono rounded-lg transition-all flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 text-center sm:text-left h-full ${
              activeTab === "education"
                ? "bg-slate-800 text-cyan-400 border border-slate-700/60 shadow-lg"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 shrink-0" />
            <span className="leading-tight">Education & Langs</span>
          </button>
        </div>

        {/* Tab 1: Experience Timeline */}
        {activeTab === "experience" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {CAREER_EXPERIENCES.map((exp) => (
                <button
                  key={exp.id}
                  onClick={() => setSelectedExpId(exp.id)}
                  className={`p-4 rounded-xl text-left border transition-all relative ${
                    selectedExpId === exp.id
                      ? "bg-slate-900 border-cyan-500/50 shadow-md shadow-cyan-950/10"
                      : "bg-slate-900/30 border-slate-800 hover:bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  {selectedExpId === exp.id && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                  )}
                  <h5 className="font-sans font-bold text-slate-200 text-xs truncate">{exp.company}</h5>
                  <p className="font-mono text-[10px] text-slate-400 truncate">{exp.role}</p>
                  <p className="font-mono text-[9px] text-cyan-400/80 mt-1">{exp.period}</p>
                </button>
              ))}
            </div>

            {/* Selected Work Details */}
            {CAREER_EXPERIENCES.map((exp) => {
              if (exp.id !== selectedExpId) return null;
              return (
                <div 
                  key={exp.id} 
                  className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl space-y-6 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Briefcase className="w-32 h-32" />
                  </div>

                  <div>
                    <h4 className="font-sans text-lg font-bold text-slate-100 flex items-center gap-2">
                      {exp.role}
                      <span className="text-cyan-400 text-sm font-mono">@{exp.company}</span>
                    </h4>
                    <p className="font-mono text-[11px] text-slate-400 mt-1">{exp.location} | {exp.period}</p>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="space-y-3">
                    <h5 className="font-mono text-xs font-semibold text-slate-300 tracking-wider uppercase">Key Achievements & Operations</h5>
                    <ul className="space-y-2.5">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex gap-2.5 text-xs text-slate-400 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Key Experience metrics */}
                  <div className="border-t border-slate-800 pt-5">
                    <h5 className="font-mono text-xs font-semibold text-slate-300 mb-3 uppercase">Quantified Project Outputs</h5>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {exp.metrics.map((metric, idx) => (
                        <div key={idx} className="bg-slate-950/50 border border-slate-800/80 p-3 rounded-lg flex flex-col justify-between">
                          <span className="font-mono text-[10px] text-slate-400">{metric.label}</span>
                          <span className="font-sans text-xl font-extrabold text-cyan-400 my-1">{metric.value}</span>
                          <span className="font-mono text-[9px] text-slate-400">{metric.impact}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tab 2: Skills Grid */}
        {activeTab === "skills" && (
          <div className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl space-y-6">
            <div className="flex flex-wrap gap-1.5 border-b border-slate-800/85 pb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillFilter(cat)}
                  className={`px-3 py-1.5 font-mono text-xs rounded-lg transition-all ${
                    skillFilter === cat
                      ? "bg-cyan-550/20 text-cyan-400 border border-cyan-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSkills.map((skill, idx) => (
                <div key={idx} className="bg-slate-950/40 border border-slate-800/60 p-4 rounded-xl flex flex-col justify-between space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-sans font-bold text-slate-200 text-xs">{skill.name}</span>
                      <p className="font-mono text-[9px] text-slate-500 py-0.5">{skill.category}</p>
                    </div>
                    <span className="font-mono text-xs text-cyan-400 font-bold">{skill.level}%</span>
                  </div>
                  
                  {/* Skill loading bar */}
                  <div className="w-full bg-slate-800/85 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-cyan-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>

                  <p className="text-slate-400 text-[10.5px] leading-relaxed pt-1">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Education & Languages */}
        {activeTab === "education" && (
          <div className="space-y-4">
            <div className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <h4 className="font-sans font-bold text-slate-100 text-sm">Academic Development</h4>
              </div>

              <div className="space-y-6 relative border-l-2 border-slate-800/80 pl-6 ml-1">
                {EDUCATION_DATA.map((edu, idx) => (
                  <div key={idx} className="relative space-y-1">
                    <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-slate-950 border-2 border-cyan-400 shadow-sm flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400"></div>
                    </div>
                    <div className="flex justify-between items-start">
                      <h5 className="font-sans font-bold text-slate-200 text-sm">{edu.degree}</h5>
                      <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/40 border border-cyan-950 px-2 py-0.5 rounded-md">{edu.period}</span>
                    </div>
                    <p className="font-mono text-xs text-slate-300">{edu.school} &bull; <span className="text-slate-400">{edu.location}</span></p>
                    <p className="text-slate-400 text-[11px] leading-relaxed pt-1">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/35 border border-slate-800 p-6 rounded-2xl">
              <div className="flex items-center gap-2 mb-4">
                <Languages className="w-5 h-5 text-cyan-400" />
                <h4 className="font-sans font-bold text-slate-100 text-sm">Language Mastery</h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                <div className="bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center">
                  <span className="text-slate-300">Arabic</span>
                  <span className="text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-2.5 py-1 rounded-lg text-[10px]">NATIVE</span>
                </div>
                <div className="bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center">
                  <span className="text-slate-300">English</span>
                  <span className="text-emerald-405 bg-emerald-950/40 border border-emerald-900/30 text-emerald-400 px-2.5 py-1 rounded-lg text-[10px]">BILINGUAL (C2)</span>
                </div>
                <div className="bg-slate-950/50 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center">
                  <span className="text-slate-300">French</span>
                  <span className="text-cyan-400 bg-cyan-950/40 border border-cyan-900/30 px-2.5 py-1 rounded-lg text-[10px]">PROFESSIONAL (C1)</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
