import React, { useState, useEffect, useCallback, useRef } from 'react'
import logo from './assets/zona-logo.png'

// ============ CUSTOM HOOKS ============
const useMousePosition = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const updatePosition = (e) => {
      requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY })
      })
    }
    window.addEventListener('mousemove', updatePosition)
    return () => window.removeEventListener('mousemove', updatePosition)
  }, [])
  return position
}

const useScrollProgress = () => {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress((scrollTop / docHeight) * 100)
    }
    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])
  return progress
}

// ============ AI TYPING EFFECT ============
const AITypingEffect = ({ words, typingSpeed = 120, deletingSpeed = 80, delayBetweenWords = 2000 }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[currentWordIndex % words.length]
    let timeout

    if (isDeleting) {
      timeout = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1))
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentWordIndex(prev => prev + 1)
        }
      }, deletingSpeed)
    } else {
      timeout = setTimeout(() => {
        setCurrentText(word.slice(0, currentText.length + 1))
        if (currentText === word) {
          setTimeout(() => setIsDeleting(true), delayBetweenWords)
        }
      }, typingSpeed)
    }

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords])

  return (
    <div className="inline-flex flex-wrap items-center justify-center gap-2">
      <span className="text-gray-300 text-xl sm:text-2xl md:text-3xl">I am a</span>
      <div className="relative inline-block">
        <span className="bg-gradient-to-r from-blue-400 via-slate-400 to-blue-400 bg-clip-text text-transparent font-bold text-xl sm:text-2xl md:text-3xl">
          {currentText}
        </span>
        <span className="absolute -right-3 top-1/2 transform -translate-y-1/2 w-0.5 h-6 sm:h-7 bg-gradient-to-b from-blue-500 to-slate-500 animate-pulse rounded-full" />
      </div>
    </div>
  )
}

// ============ LIVE STATS COUNTER ============
const LiveCounter = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimated) {
        setHasAnimated(true)
        let start = 0
        const increment = target / (duration / 16)
        const timer = setInterval(() => {
          start += increment
          if (start >= target) {
            setCount(target)
            clearInterval(timer)
          } else {
            setCount(Math.floor(start))
          }
        }, 16)
        return () => clearInterval(timer)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration, hasAnimated])

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}

// ============ PROJECT DATA ============
const projectData = [
  {
    id: 1,
    category: "FinTech",
    title: "Nexus Banking Core",
    description: "Enterprise-grade banking infrastructure processing millions of transactions with 99.999% uptime.",
    techStack: ["React", "Node.js", "Kafka", "Redis", "AWS"],
    metrics: ["99.999% Uptime", "$2.5B+ Volume", "<50ms Latency"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
  },
  {
    id: 2,
    category: "Healthcare AI",
    title: "OncoPredict AI",
    description: "Revolutionary cancer detection platform using deep learning with 94% accuracy.",
    techStack: ["Python", "TensorFlow", "FastAPI", "React"],
    metrics: ["94% Accuracy", "50+ Hospitals", "<1s Inference"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
  },
  {
    id: 3,
    category: "SaaS",
    title: "RetailScale AI",
    description: "AI-powered demand forecasting reducing inventory waste by 27%.",
    techStack: ["Next.js", "Python", "Snowflake", "MLflow"],
    metrics: ["27% Waste Reduction", "98% Accuracy", "15M+ Predictions"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
  },
  {
    id: 4,
    category: "Cybersecurity",
    title: "ThreatShield AI",
    description: "Real-time threat detection system using machine learning.",
    techStack: ["Go", "Python", "ElasticSearch", "Kafka"],
    metrics: ["99.9% Detection", "<10ms Response", "10M+ Events"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800",
  },
  {
    id: 5,
    category: "E-Commerce",
    title: "SmartCart Platform",
    description: "Next-gen e-commerce platform with AI-powered recommendations and real-time inventory management.",
    techStack: ["Next.js", "Stripe", "Redis", "PostgreSQL"],
    metrics: ["2M+ Users", "$50M+ Sales", "99.95% Uptime"],
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
  },
  {
    id: 6,
    category: "EdTech",
    title: "LearnSphere AI",
    description: "Personalized learning platform using AI to adapt curriculum to each student's pace and style.",
    techStack: ["React", "Python", "MongoDB", "WebRTC"],
    metrics: ["500k+ Students", "95% Completion", "Real-time Feedback"],
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
  }
]

// ============ TESTIMONIAL DATA ============
const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CTO, TechCorp",
    content: "Anthony delivered an exceptional platform that exceeded our expectations. His expertise in system architecture is truly unmatched.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Product Director, FinTech Inc",
    content: "Working with Anthony transformed our entire infrastructure. The platform he developed processes over $2.5B in transactions.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200",
    rating: 5
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Healthcare Innovator",
    content: "The AI diagnostic tool developed by Anthony is saving lives. His deep understanding of machine learning is remarkable.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    rating: 5
  },
  {
    name: "David Williams",
    role: "CEO, RetailScale",
    content: "Anthony's AI-powered demand forecasting platform reduced our inventory waste by 27%.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    rating: 5
  },
  {
    name: "Lisa Thompson",
    role: "VP of Engineering",
    content: "One of the best engineers I've ever worked with. Anthony's cloud architecture skills are top-tier.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    rating: 5
  },
  {
    name: "James Wilson",
    role: "Founder, StartUp Labs",
    content: "Anthony helped us scale from zero to 1 million users. His expertise was invaluable.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    rating: 5
  }
]

// ============ MAIN APP ============
function App() {
  const scrollProgress = useScrollProgress()
  const mousePosition = useMousePosition()
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [visibleTestimonial, setVisibleTestimonial] = useState(0)
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [formMessage, setFormMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, { threshold: 0.3 })

    document.querySelectorAll('section[id]').forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  // ✅ UPDATED: AJAX Contact Form Handler with your NEW Formspree endpoint
  const handleContactSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFormMessage('')

    const formData = new FormData(e.target)

    try {
      const response = await fetch('https://formspree.io/f/xqeobwke', {  // ✅ UPDATED ENDPOINT
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setFormMessage('success')
        e.target.reset()
      } else {
        setFormMessage('error')
      }
    } catch (error) {
      setFormMessage('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setFormMessage(''), 5000)
    }
  }

  const scrollToSection = useCallback((sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }, [])

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <div className="bg-gradient-to-br from-slate-900 via-gray-900 to-slate-900 text-white antialiased selection:bg-blue-500 selection:text-white">
      
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 z-50 h-1 bg-gradient-to-r from-blue-500 to-slate-500 transition-all duration-150"
           style={{ width: `${scrollProgress}%` }} />

      {/* Custom Mouse Glow */}
      <div 
        className="fixed pointer-events-none z-40 transition-all duration-75"
        style={{
          left: mousePosition.x - 150,
          top: mousePosition.y - 150,
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(59,130,246,0) 70%)',
          borderRadius: '50%'
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-black/80 backdrop-blur-xl border-b border-blue-500/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            
            <button onClick={() => scrollToSection('home')} className="group flex items-center space-x-2 sm:space-x-3">
              <img 
                src={logo}
                alt="ZoNa Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain hover:scale-110 transition-transform"
              />
              <span className="text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-slate-400 bg-clip-text text-transparent">
                ANTHONY
              </span>
            </button>

            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {['home', 'work', 'expertise', 'testimonials', 'contact'].map(item => (
                <button key={item} onClick={() => scrollToSection(item)}
                        className={`text-sm font-medium capitalize transition-colors ${
                          activeSection === item ? 'text-blue-400' : 'text-gray-400 hover:text-white'
                        }`}>
                  {item}
                </button>
              ))}
              <button onClick={() => scrollToSection('contact')}
                      className="px-4 py-2 sm:px-5 sm:py-2.5 bg-gradient-to-r from-blue-500 to-slate-500 text-white text-sm font-medium rounded-lg hover:shadow-lg transition shadow-sm">
                Hire Me
              </button>
            </div>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-blue-500/20">
            <div className="px-4 py-3 space-y-2">
              {['home', 'work', 'expertise', 'testimonials', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`block w-full text-left px-4 py-3 rounded-lg transition-colors capitalize ${
                    activeSection === item 
                      ? 'bg-blue-500/20 text-blue-400' 
                      : 'text-gray-300 hover:bg-white/10'
                  }`}
                >
                  {item}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="w-full mt-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-slate-500 rounded-lg font-medium"
              >
                Hire Me
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ============ HERO SECTION ============ */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-slate-900/60 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-white via-blue-400 to-slate-400 bg-clip-text text-transparent">
                ANTHONY
              </span>
            </h1>
          </div>
          
          <div className="h-20 sm:h-24 mb-6">
            <div className="text-xl sm:text-2xl md:text-3xl text-gray-200">
              <AITypingEffect words={["Frontend Developer", "Backend Developer", "Cyber Security Expert", "Creative Developer", "Full Stack Engineer"]} />
            </div>
          </div>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10 px-4">
            I architect and build high-performance digital solutions for global brands.
            Specializing in Cyber Security, Website Development, and elegant code.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <button onClick={() => scrollToSection('work')}
                    className="px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-500 to-slate-500 text-white font-medium rounded-lg hover:shadow-xl transition shadow-lg">
              Explore Portfolio
            </button>
            <button onClick={() => scrollToSection('contact')}
                    className="px-6 sm:px-8 py-3 border-2 border-white/30 text-white font-medium rounded-lg hover:border-white hover:bg-white/10 transition">
              Contact Me
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto pt-16 mt-8 border-t border-white/20">
            <div><div className="text-2xl sm:text-3xl font-bold text-white"><LiveCounter target={50} />+</div><div className="text-xs sm:text-sm text-gray-400">Projects</div></div>
            <div><div className="text-2xl sm:text-3xl font-bold text-white"><LiveCounter target={98} />%</div><div className="text-xs sm:text-sm text-gray-400">Success Rate</div></div>
            <div><div className="text-2xl sm:text-3xl font-bold text-white"><LiveCounter target={30} />+</div><div className="text-xs sm:text-sm text-gray-400">Clients</div></div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-scroll" />
          </div>
        </div>
      </section>

      {/* ============ WORK SECTION ============ */}
      <section id="work" className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1517292987719-0369a794ec0f?q=80&w=2070" alt="Work Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-black/90 to-gray-900/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">Featured Work</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-slate-500 mx-auto mb-6" />
            <p className="text-base sm:text-lg text-gray-300">Impactful Projects, Real Results</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectData.slice(0, 6).map(project => (
              <div key={project.id} onClick={() => setSelectedProject(project)}
                   className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-105">
                <div className="relative h-48 overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 px-2 sm:px-3 py-1 bg-blue-500/80 backdrop-blur-sm rounded-lg text-white text-xs font-medium">
                    {project.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 text-sm mb-3 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.techStack.slice(0, 3).map(tech => (
                      <span key={tech} className="text-xs px-2 py-1 bg-white/10 text-gray-300 rounded-full">{tech}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-blue-400 text-sm font-medium group-hover:translate-x-2 transition">View →</span>
                    <div className="flex gap-2">
                      {project.metrics.slice(0, 2).map(metric => (
                        <span key={metric} className="text-xs text-gray-400">{metric}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ EXPERTISE SECTION ============ */}
      <section id="expertise" className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070" alt="Expertise Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-slate-900/50 to-black/95" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">My Approach</span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">How I Build Excellence</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-slate-500 mx-auto mb-6" />
            <p className="text-base sm:text-lg text-gray-300">A methodology focused on quality, scalability, and innovation</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-blue-400/50 transition-all hover:scale-105">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-slate-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Modern Technology Stack</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  I leverage cutting-edge technologies to build fast, responsive, and scalable applications. 
                  From React and Next.js for frontend to Node.js and Python for backend, every technology 
                  is chosen to deliver the best performance and user experience.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-blue-400/50 transition-all hover:scale-105">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-slate-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">Scalable Architecture</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Every application is built with scalability in mind. Using cloud-native technologies 
                  like Docker, Kubernetes, and AWS, I ensure your platform can grow seamlessly from 
                  hundreds to millions of users without compromising performance.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:border-blue-400/50 transition-all hover:scale-105">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-slate-500 rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white">AI-Powered Solutions</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">
                  Incorporating artificial intelligence and machine learning to create intelligent 
                  applications that adapt and improve over time. From predictive analytics to 
                  natural language processing, I bring AI capabilities to real-world problems.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-slate-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-500" />
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/20 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop"
                  alt="Developer coding on laptop"
                  className="rounded-2xl w-full h-auto object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-3xl" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <p className="text-white font-semibold">"Code is poetry, and I write epics."</p>
                    <p className="text-blue-400 text-sm mt-1">— Anthony</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS SECTION ============ */}
      <section id="testimonials" className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070" alt="Testimonials Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-slate-900/40 to-black/90" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">Trusted by Leaders</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-slate-500 mx-auto mb-6" />
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className={`transition-all duration-500 ${idx === visibleTestimonial ? 'opacity-100 translate-x-0' : 'opacity-0 absolute inset-0 translate-x-full pointer-events-none'}`}>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6">
                    <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full object-cover border-2 border-blue-500" />
                    <div className="text-center sm:text-left">
                      <h4 className="text-lg font-bold text-white">{testimonial.name}</h4>
                      <p className="text-sm text-blue-300">{testimonial.role}</p>
                      <div className="flex justify-center sm:justify-start gap-1 mt-1 text-yellow-500">
                        {[...Array(testimonial.rating)].map((_, i) => <span key={i}>★</span>)}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-200 text-base italic">"{testimonial.content}"</p>
                </div>
              </div>
            ))}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, idx) => (
                <button key={idx} onClick={() => setVisibleTestimonial(idx)} 
                        className={`h-2 rounded-full transition-all ${idx === visibleTestimonial ? 'w-8 bg-blue-500' : 'w-2 bg-white/30'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT SECTION WITH AJAX FORM - NO REDIRECT ============ */}
      <section id="contact" className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070" alt="Modern Office Workspace" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-slate-900/30 to-black/95" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-blue-400 text-sm font-semibold uppercase tracking-wider">Connect</span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white mt-2 mb-4">Let's Build Something</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-slate-500 mx-auto mb-8" />
          <p className="text-base sm:text-lg text-gray-300 mb-12">Have a project in mind? Let's create something extraordinary.</p>
          
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
            <a href="https://wa.me/2347045455993" className="group bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-green-400/50 transition hover:scale-105">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.032 1.964c-5.524 0-10 4.476-10 10 0 1.824.497 3.57 1.44 5.09l-1.446 4.833 4.987-1.416c1.455.852 3.106 1.31 4.826 1.31 3.143 0 6.086-1.546 7.904-4.147 1.816-2.6 2.382-5.816 1.525-8.86-.858-3.045-3.215-5.484-6.258-6.347-.947-.27-1.916-.45-2.978-.45zm.006 1.663c.977 0 1.925.182 2.816.54 2.45 1.014 4.168 3.292 4.604 5.86.436 2.57-.092 5.117-1.488 7.162-1.396 2.047-3.58 3.357-5.984 3.357-1.58 0-3.12-.43-4.456-1.245l-.297-.175-2.96.84.84-2.886-.192-.313c-.883-1.44-1.35-3.08-1.35-4.768 0-3.168 1.664-6.11 4.353-7.714.902-.537 1.925-.858 2.978-.858z"/>
                  <path d="M15.877 13.672c-.118-.059-1.473-.727-1.702-.81-.228-.083-.394-.124-.56.124-.166.248-.645.81-.79.976-.146.165-.292.186-.54.062-.248-.124-1.048-.386-1.996-1.232-.738-.66-1.237-1.475-1.382-1.724-.145-.249-.016-.384.109-.509.11-.112.246-.28.37-.428.123-.149.166-.26.248-.434.083-.174.041-.324-.021-.454-.062-.13-.56-1.35-.768-1.848-.203-.486-.41-.42-.56-.428-.146-.008-.315-.01-.484-.01-.169 0-.443.062-.675.311-.232.248-.884.864-.884 2.108 0 1.244.905 2.446 1.032 2.615.127.169 1.782 2.72 4.318 3.815.603.26 1.074.416 1.442.533.605.19 1.156.163 1.592.099.486-.072 1.473-.602 1.68-1.183.207-.581.207-1.079.145-1.183-.062-.104-.232-.166-.35-.225z"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">WhatsApp</h3>
              <p className="text-green-400">+2347045455993</p>
            </a>

            <a href="mailto:thatrenchkidarizona1@gmail.com" className="group bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-blue-400/50 transition hover:scale-105">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-500 to-slate-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-blue-400">thatrenchkidarizona1@gmail.com</p>
            </a>
          </div>

          {/* WhatsApp Floating Button */}
          <a 
            href="https://wa.me/2347045455993" 
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all hover:scale-110"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.032 1.964c-5.524 0-10 4.476-10 10 0 1.824.497 3.57 1.44 5.09l-1.446 4.833 4.987-1.416c1.455.852 3.106 1.31 4.826 1.31 3.143 0 6.086-1.546 7.904-4.147 1.816-2.6 2.382-5.816 1.525-8.86-.858-3.045-3.215-5.484-6.258-6.347-.947-.27-1.916-.45-2.978-.45zm.006 1.663c.977 0 1.925.182 2.816.54 2.45 1.014 4.168 3.292 4.604 5.86.436 2.57-.092 5.117-1.488 7.162-1.396 2.047-3.58 3.357-5.984 3.357-1.58 0-3.12-.43-4.456-1.245l-.297-.175-2.96.84.84-2.886-.192-.313c-.883-1.44-1.35-3.08-1.35-4.768 0-3.168 1.664-6.11 4.353-7.714.902-.537 1.925-.858 2.978-.858z"/>
              <path d="M15.877 13.672c-.118-.059-1.473-.727-1.702-.81-.228-.083-.394-.124-.56.124-.166.248-.645.81-.79.976-.146.165-.292.186-.54.062-.248-.124-1.048-.386-1.996-1.232-.738-.66-1.237-1.475-1.382-1.724-.145-.249-.016-.384.109-.509.11-.112.246-.28.37-.428.123-.149.166-.26.248-.434.083-.174.041-.324-.021-.454-.062-.13-.56-1.35-.768-1.848-.203-.486-.41-.42-.56-.428-.146-.008-.315-.01-.484-.01-.169 0-.443.062-.675.311-.232.248-.884.864-.884 2.108 0 1.244.905 2.446 1.032 2.615.127.169 1.782 2.72 4.318 3.815.603.26 1.074.416 1.442.533.605.19 1.156.163 1.592.099.486-.072 1.473-.602 1.68-1.183.207-.581.207-1.079.145-1.183-.062-.104-.232-.166-.35-.225z"/>
            </svg>
          </a>

          {/* Scroll to Top Button */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              className="fixed bottom-6 left-6 z-50 bg-gradient-to-r from-blue-500 to-slate-500 hover:from-blue-600 hover:to-slate-600 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all hover:scale-110"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          )}

          {/* AJAX Contact Form - NO REDIRECT, STAYS ON PAGE */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-slate-600 rounded-2xl blur-xl opacity-20 animate-pulse" />
              <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 border border-white/20">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Send a Message</h3>
                
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Your Name" 
                      required 
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder:text-gray-400" 
                    />
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Your Email" 
                      required 
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder:text-gray-400" 
                    />
                  </div>
                  <textarea 
                    name="message"
                    rows="4" 
                    placeholder="Your Message" 
                    required 
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-white placeholder:text-gray-400 resize-none" 
                  />
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-blue-500 to-slate-500 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message →'}
                  </button>
                  
                  {/* Success Message */}
                  {formMessage === 'success' && (
                    <div className="p-3 bg-green-500/20 border border-green-500/30 text-green-300 rounded-xl text-center text-sm animate-pulse">
                      ✓ Message sent successfully! I'll get back to you soon.
                    </div>
                  )}
                  
                  {/* Error Message */}
                  {formMessage === 'error' && (
                    <div className="p-3 bg-red-500/20 border border-red-500/30 text-red-300 rounded-xl text-center text-sm">
                      ✗ Oops! Something went wrong. Please try again.
                    </div>
                  )}
                  
                  <p className="text-xs text-gray-400 text-center mt-4">
                    Your information is safe. I'll respond within 24 hours.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md" onClick={() => setSelectedProject(null)}>
          <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-white/20" onClick={e => e.stopPropagation()}>
            <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-56 object-cover rounded-t-2xl" />
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-sm text-blue-400 font-semibold">{selectedProject.category}</span>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h2>
                </div>
                <button onClick={() => setSelectedProject(null)} className="text-gray-400 hover:text-white text-2xl">✕</button>
              </div>
              <p className="text-gray-300 mb-4">{selectedProject.description}</p>
              <div className="mb-4">
                <h4 className="font-semibold text-white mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 bg-white/10 text-gray-300 rounded-full text-sm">{tech}</span>
                  ))}
                </div>
              </div>
              <button className="w-full py-3 bg-gradient-to-r from-blue-500 to-slate-500 text-white rounded-xl hover:shadow-lg transition">View Project</button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <div className="flex gap-6">
            <a href="#" className="hover:text-blue-400 transition">GitHub</a>
            <a href="#" className="hover:text-blue-400 transition">LinkedIn</a>
            <a href="#" className="hover:text-blue-400 transition">Twitter</a>
          </div>
          <p>© 2024 Anthony — Precision engineering</p>
        </div>
      </footer>

      <style>{`
        @keyframes scroll {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0; }
        }
        .animate-scroll { animation: scroll 1.5s ease-in-out infinite; }
        .line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
      `}</style>
    </div>
  )
}

export default App