"use client"

import { useState, useEffect } from "react"
import {
  Moon,
  Sun,
  Menu,
  X,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const skills = {
    programming: ["🐍 Python", "🗄️ SQL", "🟨 JavaScript", "🔵 R", "💻 HTML", "🎨 CSS"],
    dataScience: [
      "📊 Machine Learning",
      "🤖 Deep Learning",
      "📈 Statistical Analysis",
      "🐼 Pandas",
      "🔢 NumPy",
      "⚙️ Scikit-learn",
      "🧠 TensorFlow",
    ],
    tools: ["📓 Jupyter Notebook", "💻 VS Code", "🐙 Git & GitHub", "📊 Tableau", "📈 Power BI", "📊 Excel"],
  }

  const projects = [
    {
      title: "SmartInvoice",
      description: "Invoice management system with automated billing and payment tracking.",
      tech: ["Vue.js", "JavaScript", "Firebase"],
      github: "https://github.com/shaurabghimire/SmartInvoice",
      icon: "💼",
      impact: "Reduced manual billing effort by 40%, automated payment tracking for 50+ clients.",
    },
    {
      title: "AI Attendance System",
      description: "Intelligent attendance tracking using facial recognition and machine learning.",
      tech: ["Python", "Jupyter Notebook", "OpenCV", "ML"],
      github: "https://github.com/shaurabghimire/AI_Attendance_System",
      icon: "🤖",
      impact: "Achieved 95% facial recognition accuracy, reduced manual attendance time by 80%.",
    },
    {
      title: "Inventory Management System",
      description: "Comprehensive inventory tracking solution for businesses.",
      tech: ["C#", ".NET", "SQL Server"],
      github: "https://github.com/shaurabghimire/Inventory_Management_System",
      icon: "📦",
      impact: "Improved stock tracking efficiency, reduced errors by 30%.",
    },
    {
      title: "Android App",
      description: "Native mobile app built with Kotlin for business operations.",
      tech: ["Kotlin", "Android SDK", "Material Design"],
      github: "https://github.com/shaurabghimire/Android-app",
      icon: "📱",
      impact: "Streamlined mobile business operations with intuitive native interface.",
    },
  ]

  const experiences = [
    {
      year: "2024",
      title: "Data Analyst Intern",
      organization: "Learning Projects Inc.",
      description: "Cleaned and analyzed datasets, built predictive models, and created interactive dashboards.",
      highlights: [
        "Cleaned and analyzed sample datasets using Python (Pandas, NumPy)",
        "Built basic predictive models (Linear Regression, Logistic Regression)",
        "Created interactive dashboards with Plotly and Streamlit for visual exploration",
        "Learned to write modular and reusable code for data analysis pipelines",
      ],
    },
    {
      year: "2024",
      title: "Git Training Instructor",
      organization: "College Workshop",
      description: "Conducted comprehensive Git version control training for 50 students.",
      highlights: [
        "Trained 50 students on Git fundamentals, branching, and collaboration",
        "Conducted hands-on exercises with pull requests and code reviews",
        "Demonstrated GitHub features and collaborative workflows",
        "Provided practical experience for real-world version control scenarios",
      ],
    },
    {
      year: "2024",
      title: "LaTeX Training Instructor",
      organization: "College Workshop",
      description: "Delivered LaTeX training for academic documentation and professional typesetting.",
      highlights: [
        "Taught LaTeX for academic documentation, math typesetting, and templates",
        "Helped students produce professional research papers and reports",
        "Covered document structuring and bibliography management",
        "Enabled students to create high-quality technical documentation",
      ],
    },
    {
      year: "2023",
      title: "Frontend Developer (Portfolio Projects)",
      organization: "Self-Learning",
      description: "Developed responsive web applications and integrated data visualization components.",
      highlights: [
        "Built responsive web apps using React and TypeScript",
        "Integrated interactive data visualizations for analysis results",
        "Improved UI/UX with optimized layouts and interactivity",
      ],
    },
  ]

  return (
    <div
      className={`min-h-screen transition-all duration-500 ease-in-out ${darkMode ? "dark bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" : "bg-gradient-to-br from-blue-50 via-white to-red-50"}`}
    >
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${darkMode ? "bg-slate-950/80" : "bg-white/80"} backdrop-blur-xl border-b ${darkMode ? "border-blue-900/50" : "border-blue-100"} shadow-lg`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div
              className={`text-xl font-bold bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-500" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
            >
              SG
            </div>

            <div className="hidden md:flex space-x-8">
              {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-all duration-300 ${darkMode ? "text-blue-200 hover:text-white hover:scale-110" : "text-slate-700 hover:text-blue-600 hover:scale-110"} ${activeSection === item ? "text-red-500 font-bold" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
                className={`transition-all duration-500 ${darkMode ? "text-blue-300 hover:bg-blue-900/50 hover:rotate-180" : "text-slate-700 hover:bg-blue-100 hover:rotate-180"}`}
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className={`md:hidden transition-all duration-300 ${darkMode ? "text-blue-300" : "text-slate-700"}`}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className={`md:hidden transition-all duration-500 ${darkMode ? "bg-slate-950/95" : "bg-white/95"} backdrop-blur-xl border-t ${darkMode ? "border-blue-900/50" : "border-blue-100"}`}
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["home", "about", "skills", "projects", "experience", "contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize block w-full text-left px-3 py-2 rounded-md transition-all duration-300 ${darkMode ? "text-blue-200 hover:bg-blue-900/50" : "text-slate-700 hover:bg-blue-50"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            className={`absolute w-96 h-96 rounded-full blur-3xl opacity-30 transition-all duration-1000 ${darkMode ? "bg-blue-600" : "bg-blue-400"}`}
            style={{
              top: "20%",
              left: "10%",
            }}
          />
          <div
            className={`absolute w-96 h-96 rounded-full blur-3xl opacity-30 transition-all duration-1000 ${darkMode ? "bg-red-600" : "bg-red-400"}`}
            style={{
              bottom: "20%",
              right: "10%",
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center animate-in fade-in duration-1000 relative z-10">
          <div className="mb-8 inline-block animate-in zoom-in duration-700">
            <div className="relative w-40 h-40 mx-auto group">
              <Image
                src="/images/don.jpg"
                alt="Saurab Ghimire"
                width={160}
                height={160}
                className={`rounded-full border-4 transition-all duration-500 shadow-2xl object-cover group-hover:scale-105 ${darkMode ? "border-blue-500" : "border-blue-600"}`}
                priority
              />
              <div
                className={`absolute inset-0 rounded-full opacity-20 animate-pulse transition-all duration-500 ${darkMode ? "bg-gradient-to-br from-blue-500 to-red-500" : "bg-gradient-to-br from-blue-600 to-red-600"}`}
              ></div>
            </div>
          </div>

          <h1
            className={`text-5xl md:text-7xl font-bold mb-4 animate-in slide-in-from-bottom duration-700 delay-100 bg-gradient-to-r ${darkMode ? "from-blue-400 via-white to-red-400" : "from-blue-600 via-slate-800 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            Saurab Ghimire
          </h1>

          <p
            className={`text-xl md:text-2xl mb-6 animate-in slide-in-from-bottom duration-700 delay-200 transition-all duration-500 ${darkMode ? "text-blue-200" : "text-slate-700"}`}
          >
            Data Scientist & Frontend Developer
          </p>

          <p
            className={`text-lg mb-8 max-w-2xl mx-auto leading-relaxed animate-in slide-in-from-bottom duration-700 delay-300 transition-all duration-500 ${darkMode ? "text-slate-300" : "text-slate-600"}`}
          >
            Turning data into actionable insights and building intelligent web solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-in slide-in-from-bottom duration-700 delay-400">
            <Button
              onClick={() => scrollToSection("projects")}
              className={`px-8 py-3 bg-gradient-to-r transition-all duration-500 hover:scale-110 hover:shadow-2xl font-semibold rounded-full ${darkMode ? "from-blue-600 to-red-600 hover:shadow-blue-500/50 text-white" : "from-blue-600 to-red-600 hover:shadow-red-500/50 text-white"}`}
            >
              View Projects
            </Button>
            <Button
              asChild
              className={`px-8 py-3 bg-gradient-to-r transition-all duration-500 hover:scale-110 hover:shadow-2xl font-semibold rounded-full ${darkMode ? "from-red-600 to-blue-600 hover:shadow-red-500/50 text-white" : "from-red-600 to-blue-600 hover:shadow-blue-500/50 text-white"}`}
            >
              <a href="/resume.pdf" download="Saurab_Ghimire_CV.pdf" className="inline-flex items-center gap-2">
                <Download size={20} />
                Download CV
              </a>
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              variant="outline"
              className={`px-8 py-3 rounded-full font-semibold transition-all duration-500 hover:scale-110 ${darkMode ? "border-blue-500 hover:bg-blue-500/20 text-blue-300 hover:border-blue-400" : "border-blue-600 hover:bg-blue-50 text-blue-600 hover:border-blue-700"}`}
            >
              Contact Me
            </Button>
          </div>

          <div className="flex justify-center space-x-6 animate-in slide-in-from-bottom duration-700 delay-500">
            <a
              href="https://github.com/shaurabghimire"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-blue-600"}`}
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/shaurab-ghimire"
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-blue-600"}`}
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:shaurabghimire788@gmail.com"
              className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-red-600"}`}
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </section>

      <section
        id="about"
        className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 ${darkMode ? "bg-slate-900/50" : "bg-white/50"} backdrop-blur-sm`}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center animate-in slide-in-from-bottom duration-700 bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-400" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            About Me
          </h2>

          <Card
            className={`transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in fade-in ${darkMode ? "bg-slate-800/50 border-blue-800/50 hover:border-blue-600" : "bg-white/80 border-blue-200 hover:border-blue-400"} backdrop-blur-md`}
          >
            <CardContent className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <GraduationCap
                  className={`flex-shrink-0 transition-colors duration-500 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
                  size={32}
                />
                <div>
                  <h3
                    className={`text-2xl font-bold mb-2 transition-colors duration-500 ${darkMode ? "text-white" : "text-slate-800"}`}
                  >
                    Education
                  </h3>
                  <p
                    className={`text-lg transition-colors duration-500 ${darkMode ? "text-blue-200" : "text-slate-700"}`}
                  >
                    Bachelor in Computer Engineering
                  </p>
                  <p className={`transition-colors duration-500 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                    Specialization: Data Analytics and Software Development
                  </p>
                </div>
              </div>

              <p
                className={`text-lg leading-relaxed transition-colors duration-500 ${darkMode ? "text-slate-300" : "text-slate-600"}`}
              >
                I am a passionate Data Scientist and Frontend Developer with expertise in Python, SQL, and Machine
                Learning. I specialize in transforming complex datasets into actionable insights and creating end-to-end
                solutions, from analysis to interactive visualizations. I thrive on uncovering patterns in data and
                building intelligent systems that solve real-world problems.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section
        id="skills"
        className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 ${darkMode ? "bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" : "bg-gradient-to-br from-blue-50 via-white to-red-50"}`}
      >
        <div className="max-w-6xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-400" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            Skills & Technologies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <Card
                key={category}
                className={`transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in slide-in-from-bottom ${darkMode ? "bg-slate-800/50 border-blue-800/50 hover:bg-slate-800 hover:border-blue-600" : "bg-white/80 border-blue-200 hover:bg-white hover:border-blue-400"} backdrop-blur-md`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <CardTitle
                    className={`text-xl capitalize transition-colors duration-500 ${darkMode ? "text-white" : "text-slate-800"}`}
                  >
                    {category.replace(/([A-Z])/g, " $1").trim()}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`transition-all duration-300 hover:scale-110 ${darkMode ? "bg-blue-900/50 text-blue-200 hover:bg-blue-800" : "bg-blue-100 text-blue-700 hover:bg-blue-200"}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projects"
        className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 ${darkMode ? "bg-slate-900/50" : "bg-white/50"} backdrop-blur-sm`}
      >
        <div className="max-w-6xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-400" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            Featured Projects
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in slide-in-from-bottom ${darkMode ? "bg-slate-800/50 border-blue-800/50 hover:bg-slate-800 hover:border-blue-600" : "bg-white/80 border-blue-200 hover:bg-white hover:border-blue-400"} backdrop-blur-md`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="text-4xl mb-4 transition-transform duration-300 hover:scale-125">{project.icon}</div>
                  <CardTitle className={`transition-colors duration-500 ${darkMode ? "text-white" : "text-slate-800"}`}>
                    {project.title}
                  </CardTitle>
                  <CardDescription
                    className={`transition-colors duration-500 ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                  >
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className={`transition-all duration-300 hover:scale-110 ${darkMode ? "border-blue-600 text-blue-300" : "border-blue-400 text-blue-700"}`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <p
                    className={`text-sm mb-4 italic transition-colors duration-500 ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                  >
                    <strong>Impact:</strong> {project.impact}
                  </p>

                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full transition-all duration-500 hover:scale-110 hover:shadow-2xl bg-gradient-to-r ${darkMode ? "from-blue-600 to-red-600 hover:shadow-blue-500/50 text-white" : "from-blue-600 to-red-600 hover:shadow-red-500/50 text-white"}`}
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="experience"
        className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 ${darkMode ? "bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" : "bg-gradient-to-br from-blue-50 via-white to-red-50"}`}
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-400" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            Experience
          </h2>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card
                key={index}
                className={`transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in slide-in-from-bottom ${darkMode ? "bg-slate-800/50 border-blue-800/50 hover:bg-slate-800 hover:border-blue-600" : "bg-white/80 border-blue-200 hover:bg-white hover:border-blue-400"} backdrop-blur-md`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle
                        className={`text-2xl mb-2 transition-colors duration-500 ${darkMode ? "text-white" : "text-slate-800"}`}
                      >
                        {exp.title}
                      </CardTitle>
                      <CardDescription
                        className={`text-lg transition-colors duration-500 ${darkMode ? "text-blue-200" : "text-slate-700"}`}
                      >
                        {exp.organization}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={`transition-all duration-500 ${darkMode ? "border-blue-500 text-blue-300" : "border-blue-600 text-blue-600"}`}
                    >
                      <Calendar size={14} className="mr-1" />
                      {exp.year}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p
                    className={`mb-4 transition-colors duration-500 ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                  >
                    {exp.description}
                  </p>
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className={`flex items-start transition-colors duration-500 ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                      >
                        <span className={`mr-2 ${darkMode ? "text-blue-400" : "text-blue-600"}`}>•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className={`min-h-screen flex items-center justify-center py-20 px-4 transition-all duration-500 ${darkMode ? "bg-slate-900/50" : "bg-white/50"} backdrop-blur-sm`}
      >
        <div className="max-w-4xl mx-auto w-full">
          <h2
            className={`text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r ${darkMode ? "from-blue-400 to-red-400" : "from-blue-600 to-red-600"} bg-clip-text text-transparent transition-all duration-500`}
          >
            Get In Touch
          </h2>

          <Card
            className={`transition-all duration-500 hover:shadow-2xl ${darkMode ? "bg-slate-800/50 border-blue-800/50" : "bg-white/80 border-blue-200"} backdrop-blur-md`}
          >
            <CardContent className="p-8">
              <p
                className={`text-lg text-center mb-8 transition-colors duration-500 ${darkMode ? "text-slate-300" : "text-slate-600"}`}
              >
                I'm always open to discussing new projects, creative ideas, or opportunities to contribute.
              </p>

              <div className="space-y-6">
                <a
                  href="mailto:shaurabghimire788@gmail.com"
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-700/50 hover:bg-slate-700 text-blue-200" : "bg-blue-50 hover:bg-blue-100 text-slate-700"}`}
                >
                  <Mail className="flex-shrink-0" size={24} />
                  <span className="break-all">shaurabghimire788@gmail.com</span>
                </a>

                <a
                  href="tel:+9779845346099"
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg transition-all duration-300 hover:scale-105 ${darkMode ? "bg-slate-700/50 hover:bg-slate-700 text-blue-200" : "bg-blue-50 hover:bg-blue-100 text-slate-700"}`}
                >
                  <Phone className="flex-shrink-0" size={24} />
                  <span>+977 9845346099</span>
                </a>

                <div
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg transition-all duration-500 ${darkMode ? "bg-slate-700/50 text-blue-200" : "bg-blue-50 text-slate-700"}`}
                >
                  <MapPin className="flex-shrink-0" size={24} />
                  <span>Kathmandu, Nepal</span>
                </div>
              </div>

              <div className="flex justify-center gap-6 mt-8">
                <a
                  href="https://github.com/shaurabghimire"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-blue-600"}`}
                >
                  <Github size={32} />
                </a>
                <a
                  href="https://www.linkedin.com/in/shaurab-ghimire"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-blue-600"}`}
                >
                  <Linkedin size={32} />
                </a>
                <a
                  href="mailto:shaurabghimire788@gmail.com"
                  className={`transition-all duration-300 hover:scale-125 ${darkMode ? "text-blue-300 hover:text-white" : "text-slate-600 hover:text-red-600"}`}
                >
                  <Mail size={32} />
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer
        className={`py-8 text-center transition-all duration-500 ${darkMode ? "bg-slate-950/80 text-slate-400" : "bg-white/80 text-slate-600"} backdrop-blur-xl border-t ${darkMode ? "border-blue-900/50" : "border-blue-100"}`}
      >
        <p>© 2025 Saurab Ghimire. All rights reserved.</p>
      </footer>
    </div>
  )
}
