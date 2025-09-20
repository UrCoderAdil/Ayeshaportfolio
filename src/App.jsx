
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";

import {
  Moon,
  Sun,
  Laptop,
  HeartHandshake,
  MessageCircle,
  Globe,
  Briefcase,
  User,
  Mail,
  Send,
  Stethoscope,
  Brain,
  Heart,
  Microscope,
  BookOpen,
  Award,
  Calendar,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Facebook,
  X,
  ChevronDown,
  Play,
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Canvas, useFrame, extend } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, OrbitControls, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const NavItems = [
  { name: 'Home', icon: <Laptop /> },
  { name: 'About', icon: <User /> },
  { name: 'Services', icon: <Stethoscope /> },
  { name: 'Education', icon: <BookOpen /> },
  { name: 'Research', icon: <Microscope /> },
  { name: 'Contact', icon: <Mail /> },
];

const services = [
  {
    title: "Patient Care",
    desc: "Compassionate and professional healthcare services for individuals of all ages.",
    icon: <HeartHandshake size={32} />
  },
  {
    title: "Medical Research",
    desc: "Conducting cutting-edge research to advance medical science and improve patient outcomes.",
    icon: <Globe size={32} />
  },
  {
    title: "Public Health",
    desc: "Dedicated to promoting community wellness through education, prevention, and outreach.",
    icon: <MessageCircle size={32} />
  },
  {
    title: "Neurology",
    desc: "Specialized care for disorders of the nervous system with the latest treatment approaches.",
    icon: <Brain size={32} />
  },
  {
    title: "Cardiology",
    desc: "Comprehensive heart health services from prevention to advanced interventional procedures.",
    icon: <Heart size={32} />
  },
  {
    title: "Preventive Medicine",
    desc: "Focus on disease prevention and health promotion to maintain lifelong wellness.",
    icon: <Award size={32} />
  }
];

const education = [
  {
    degree: "MD in Internal Medicine",
    institution: "Harvard Medical School",
    year: "2015-2019",
    details: "Specialized in internal medicine with focus on patient-centered care."
  },
  {
    degree: "PhD in Medical Research",
    institution: "Johns Hopkins University",
    year: "2012-2015",
    details: "Research focused on neurodegenerative diseases and innovative treatments."
  },
  {
    degree: "MBBS",
    institution: "Stanford University School of Medicine",
    year: "2007-2012",
    details: "Comprehensive medical education with honors in clinical practice."
  }
];

const researchPapers = [
  {
    title: "Advanced Techniques in Neurological Diagnosis",
    journal: "New England Journal of Medicine",
    year: "2022",
    link: "#"
  },
  {
    title: "Impact of Lifestyle Interventions on Cardiac Health",
    journal: "Journal of the American Medical Association",
    year: "2021",
    link: "#"
  },
  {
    title: "Novel Approaches to Early Disease Detection",
    journal: "The Lancet",
    year: "2020",
    link: "#"
  },
  {
    title: "Telemedicine and Patient Outcomes: A Longitudinal Study",
    journal: "Nature Medicine",
    year: "2019",
    link: "#"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Former Patient",
    content: "Dr. Ayesha provided exceptional care during my treatment. His expertise and bedside manner made a difficult time much easier.",
    avatar: "https://placehold.co/100x100/38a169/ffffff?text=SJ"
  },
  {
    name: "Michael Chen",
    role: "Research Colleague",
    content: "Working with Dr. Ayesha on our recent study was inspiring. His innovative approaches to complex medical problems are groundbreaking.",
    avatar: "https://placehold.co/100x100/38a169/ffffff?text=MC"
  },
  {
    name: "Amanda Rodriguez",
    role: "Medical Director",
    content: "Dr. Ayesha's contributions to our hospital have been invaluable. He combines clinical excellence with genuine compassion for patients.",
    avatar: "https://placehold.co/100x100/38a169/ffffff?text=AR"
  }
];

// 3D Animated Sphere Component
const AnimatedSphere = () => {
  return (
    <Canvas>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={3} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[-2, 5, 2]} intensity={1} />
      <Sphere args={[1, 100, 200]} scale={2}>
        <MeshDistortMaterial
          color="#38a169"
          attach="material"
          distort={0.5}
          speed={2}
          roughness={0.2}
          metalness={0.1}
        />
      </Sphere>
    </Canvas>
  );
};
const FloatingText = ({ text, position, fontSize = 0.5, color = "#38a169" }) => {
  return (
    <Float speed={5} rotationIntensity={0.5} floatIntensity={2}>
      <Text
        position={position}
        fontSize={fontSize}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/raleway/v14/1Ptrg8zYS_SKggPNwK4vaqI.woff"
      >
        {text}
      </Text>
    </Float>
  );
};

// 3D DNA Helix Component
const DNAHelix = () => {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <group ref={group}>
      {[...Array(20)].map((_, i) => (
        <mesh key={i} position={[Math.sin(i * 0.3) * 0.8, i * 0.2 - 2, Math.cos(i * 0.3) * 0.8]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={i % 2 === 0 ? "#38a169" : "#10b981"} />
        </mesh>
      ))}
    </group>
  );
};

// 3D Heart Component
const AnimatedHeart = () => {
  const mesh = useRef();

  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.5;
      mesh.current.scale.set(
        1 + Math.sin(state.clock.elapsedTime) * 0.1,
        1 + Math.sin(state.clock.elapsedTime) * 0.1,
        1 + Math.sin(state.clock.elapsedTime) * 0.1
      );
    }
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.8, 16, 16]} />
      <meshStandardMaterial color="#ef4444" roughness={0.2} metalness={0.5} />
    </mesh>
  );
};

// Floating Particles Background
const FloatingParticles = ({ darkMode }) => {
  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {[...Array(50)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${darkMode ? 'bg-green-700/20' : 'bg-green-400/30'}`}
          style={{
            width: Math.random() * 20 + 5,
            height: Math.random() * 20 + 5,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, Math.random() * 50 - 25, 0],
            x: [0, Math.random() * 30 - 15, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Animated ECG Line Component
const ECGAnimation = () => {
  const pathRef = useRef();

  useEffect(() => {
    const path = pathRef.current;
    const length = path.getTotalLength();

    // Set up the initial dash array and offset
    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    // Animation with GSAP
    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2,
      ease: "power1.inOut",
      repeat: -1,
      yoyo: true
    });
  }, []);

  return (
    <div className="w-full h-20">
      <svg viewBox="0 0 500 100" className="w-full h-full">
        <path
          ref={pathRef}
          d="M0,50 L50,50 L75,20 L100,80 L125,50 L175,50 L200,20 L225,80 L250,50 L300,50 L325,20 L350,80 L375,50 L500,50"
          fill="none"
          stroke="#38a169"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

// Audio Player Component
const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg p-3 rounded-full shadow-xl flex items-center gap-2 border border-green-200 dark:border-gray-700">
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-gray-600 transition"
      >
        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="p-2 rounded-full bg-green-100 dark:bg-gray-700 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-gray-600 transition"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </div>
  );
};

// Custom Cursor
const CustomCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const moveCursor = (e) => {
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out"
      });
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed w-6 h-6 rounded-full bg-green-500/30 pointer-events-none z-50 flex items-center justify-center mix-blend-difference"
      style={{ left: -10, top: -10 }}
    >
      <div className="w-2 h-2 rounded-full bg-green-500"></div>
    </div>
  );
};
const Typewriter = ({ phrases, speed = 100, eraseSpeed = 50, pauseDuration = 1500, className = "" }) => {
  const [displayText, setDisplayText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let typingTimeout;
    let erasingTimeout;
    let pauseTimeout;

    const currentPhrase = phrases[phraseIndex];

    if (isTyping) {
      if (charIndex < currentPhrase.length) {
        typingTimeout = setTimeout(() => {
          setDisplayText(prevText => prevText + currentPhrase[charIndex]);
          setCharIndex(charIndex + 1);
        }, speed);
      } else {
        pauseTimeout = setTimeout(() => {
          setIsTyping(false);
        }, pauseDuration);
      }
    } else {
      if (charIndex > 0) {
        erasingTimeout = setTimeout(() => {
          setDisplayText(prevText => prevText.slice(0, -1));
          setCharIndex(charIndex - 1);
        }, eraseSpeed);
      } else {
        setIsTyping(true);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
      }
    }

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(erasingTimeout);
      clearTimeout(pauseTimeout);
    };
  }, [charIndex, isTyping, phraseIndex, phrases, speed, eraseSpeed, pauseDuration]);

  return (
    <div className={`inline-block relative font-medium ${className}`}>
      {displayText}
      <span className="absolute right-0 bottom-1 w-1 h-8 bg-green-500 animate-blink"></span>
    </div>
  );
};

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [activePage, setActivePage] = useState('Home');
  const [cursorVariant, setCursorVariant] = useState("default");
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 100 && rect.bottom >= 100) {
          setActivePage(section.id);
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Initialize GSAP animations with ScrollTrigger
    gsap.utils.toArray(".fade-in").forEach((element) => {
      gsap.fromTo(element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    // Parallax effect for elements with class "parallax"
    gsap.utils.toArray(".parallax").forEach((element) => {
      gsap.to(element, {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    // Save preference to localStorage
    localStorage.setItem('darkMode', !darkMode);
  };

  useEffect(() => {
    // Check for saved theme preference
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    setDarkMode(savedDarkMode);
  }, []);

  const SectionWrapper = ({ id, children, className = "" }) => (
    <section id={id} className={`min-h-screen py-20 flex items-center justify-center relative ${className}`}>
      <div className="max-w-7xl mx-auto px-6 z-10 w-full">
        {children}
      </div>
    </section>
  );

  const HomeSection = () => {
    const phrases = [
      "Medical Doctor",
      "Researcher",
      "Health Innovator",
      "Patient Advocate",
      "Medical Educator"
    ];
    const [displayText, setDisplayText] = useState('');
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
      let typingTimeout;
      let erasingTimeout;
      let pauseTimeout;

      const currentPhrase = phrases[phraseIndex];
      const typingSpeed = 100;
      const erasingSpeed = 50;
      const pauseDuration = 1500;

      if (isTyping) {
        if (charIndex < currentPhrase.length) {
          typingTimeout = setTimeout(() => {
            setDisplayText(prevText => prevText + currentPhrase[charIndex]);
            setCharIndex(charIndex + 1);
          }, typingSpeed);
        } else {
          pauseTimeout = setTimeout(() => {
            setIsTyping(false);
          }, pauseDuration);
        }
      } else {
        if (charIndex > 0) {
          erasingTimeout = setTimeout(() => {
            setDisplayText(prevText => prevText.slice(0, -1));
            setCharIndex(charIndex - 1);
          }, erasingSpeed);
        } else {
          setIsTyping(true);
          setPhraseIndex((phraseIndex + 1) % phrases.length);
        }
      }

      return () => {
        clearTimeout(typingTimeout);
        clearTimeout(erasingTimeout);
        clearTimeout(pauseTimeout);
      };
    }, [charIndex, isTyping, phraseIndex]);

    return (
      <SectionWrapper id="Home" className="pt-0">
        <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-16 text-center md:text-left h-full">
          {/* Left Content */}
          <div className="flex-1">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-7xl font-extrabold text-gray-900 dark:text-white mb-6"
            >
              Hello, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400">Dr. Ayesha Siddqua</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="mt-6 text-2xl md:text-4xl text-gray-700 dark:text-gray-300 h-12 mb-8"
            >
              <div className="inline-block relative font-medium">
                {displayText}
                <span className="absolute right-0 bottom-1 w-1 h-8 bg-green-500 animate-blink"></span>
              </div>
            </motion.div>
            <motion.p
              className="text-lg text-gray-600 dark:text-gray-400 mb-10 max-w-2xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              Dedicated medical professional with a passion for innovation in healthcare, research, and patient-centered treatment approaches.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 8px 30px rgba(16,185,129,0.6)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-400 text-white font-bold shadow-lg hover:opacity-90 transition"
              >
                <a href="#Contact">Schedule Consultation</a>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-2xl bg-white/70 dark:bg-gray-800/70 text-green-700 dark:text-green-400 font-bold shadow-lg border border-green-300 dark:border-gray-600 backdrop-blur-lg transition"
              >
                <a href="#About">Learn More</a>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Content - 3D Sphere and Image */}
          <div className="flex-1 relative h-96 md:h-[500px]">
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white dark:border-gray-800 shadow-2xl"
              >
                <img
                  src=""
                  alt="Dr. Adil"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent"></div>
              </motion.div>
            </div>
            <div className="absolute inset-0 z-0">
              <AnimatedSphere />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span className="text-sm text-gray-600 dark:text-gray-400 mb-2">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown size={24} className="text-green-600 dark:text-green-400" />
          </motion.div>
        </motion.div>
      </SectionWrapper>
    );
  };

  const AboutSection = () => (
    
    <SectionWrapper id="About">
      {/* <DNAHelix/> */}
      {/* <AnimatedHeart/> */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2 gap-16 items-center"
      >
        <div className="relative group">
          <div className="relative w-full h-96 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://placehold.co/600x800/bbf7d0/052e16?text=Dr.+Ayesha+at+Work"
              alt="Dr. Ayesha at work"
              className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 via-transparent to-transparent"></div>
          </div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-green-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-emerald-400 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
        </div>
        <div>
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 text-green-800 dark:text-green-300"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              I am a dedicated medical professional with over 12 years of experience in internal medicine and medical research. My journey in medicine began at Stanford University, where I developed a passion for patient-centered care and innovative treatment approaches.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              After completing my MD at Harvard Medical School, I pursued a PhD in Medical Research at Johns Hopkins University, focusing on neurodegenerative diseases. This unique combination of clinical and research expertise allows me to provide comprehensive care grounded in the latest scientific advancements.
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-8">
              My philosophy of care emphasizes the importance of listening to patients, understanding their unique circumstances, and developing personalized treatment plans that address both immediate health concerns and long-term wellness goals.
            </p>
          </motion.div>
          <motion.div
            className="grid grid-cols-2 gap-6 mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-green-100/50 dark:bg-green-900/20 p-4 rounded-xl">
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">12+</h3>
              <p className="text-gray-600 dark:text-gray-400">Years Experience</p>
            </div>
            <div className="bg-green-100/50 dark:bg-green-900/20 p-4 rounded-xl">
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">5000+</h3>
              <p className="text-gray-600 dark:text-gray-400">Patients Treated</p>
            </div>
            <div className="bg-green-100/50 dark:bg-green-900/20 p-4 rounded-xl">
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">22</h3>
              <p className="text-gray-600 dark:text-gray-400">Research Papers</p>
            </div>
            <div className="bg-green-100/50 dark:bg-green-900/20 p-4 rounded-xl">
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">15+</h3>
              <p className="text-gray-600 dark:text-gray-400">Medical Awards</p>
            </div>
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-400 text-white font-bold shadow-lg hover:opacity-90 transition flex items-center gap-2"
          >
            <BookOpen size={20} />
            View My CV
          </motion.button>
        </div>
      </motion.div>
    </SectionWrapper>
  );

  const ServicesSection = () => (
    <SectionWrapper id="Services">
      <div className="text-center mb-20">
        <motion.h2
                  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-300 mb-4"
        >
          My Medical Services
        </motion.h2>
        <motion.p
                  initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-10"
        >
          Comprehensive healthcare services tailored to meet your unique needs and promote long-term wellness.
        </motion.p>
        <ECGAnimation />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <motion.div
            key={i}
                    initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            viewport={{ once: true }}
            className="group p-8 rounded-3xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-lg hover:shadow-2xl transition-all duration-500 border border-green-200 dark:border-gray-700 flex flex-col"
          >
            <motion.div
              className="text-green-600 dark:text-emerald-400 mb-6 p-3 bg-green-100/50 dark:bg-green-900/20 rounded-xl w-fit group-hover:scale-110 transition-transform"
              whileHover={{ rotate: 5 }}
            >
              {service.icon}
            </motion.div>
            <h3 className="text-2xl font-bold text-green-800 dark:text-green-300 mb-4 group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
              {service.title}
            </h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6 flex-grow">
              {service.desc}
            </p>
            <motion.button
              whileHover={{ x: 5 }}
              className="text-green-600 dark:text-green-400 font-semibold flex items-center gap-2 w-fit group-hover:underline"
            >
              Learn more
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );

  const EducationSection = () => (
    <SectionWrapper id="Education">
      <motion.h2
                initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-center text-green-800 dark:text-green-300 mb-16"
      >
        Education & Qualifications
      </motion.h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200 dark:bg-green-800/50"></div>

        {education.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            viewport={{ once: true }}
            className={`mb-12 flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center justify-between w-full`}
          >
            <div className="md:w-5/12 mb-4 md:mb-0">
              {i % 2 === 0 ? (
                <>
                  <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">{item.degree}</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">{item.institution}</p>
                  <p className="text-green-600 dark:text-green-500 font-medium mt-1">{item.year}</p>
                  <p className="text-gray-700 dark:text-gray-300 mt-4">{item.details}</p>
                </>
              ) : (
                <div className="text-right">
                  <h3 className="text-2xl font-bold text-green-700 dark:text-green-400">{item.degree}</h3>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">{item.institution}</p>
                  <p className="text-green-600 dark:text-green-500 font-medium mt-1">{item.year}</p>
                  <p className="text-gray-700 dark:text-gray-300 mt-4">{item.details}</p>
                </div>
              )}
            </div>

            <div className="relative z-10 flex items-center justify-center w-6 h-6 md:w-8 md:h-8 bg-green-500 rounded-full shadow-lg">
              <div className="w-3 h-3 md:w-4 md:h-4 bg-white rounded-full"></div>
            </div>

            <div className="md:w-5/12">
              {i % 2 === 0 ? (
                <div className="text-right">
                  {/* Empty on purpose for alignment */}
                </div>
              ) : (
                <>
                  {/* Empty on purpose for alignment */}
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );

  const ResearchSection = () => (
    <SectionWrapper id="Research">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-center text-green-800 dark:text-green-300 mb-4"
      >
        Research & Publications
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1}}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-xl text-gray-600 dark:text-gray-400 text-center max-w-3xl mx-auto mb-16"
      >
        Contributing to the advancement of medical science through innovative research
      </motion.p>

      <div className="grid md:grid-cols-2 gap-8">
        {researchPapers.map((paper, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-green-200 dark:border-gray-700"
          >
            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <Microscope className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">{paper.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">{paper.journal} • {paper.year}</p>
                <a href={paper.link} className="text-green-600 dark:text-green-400 font-medium hover:underline flex items-center gap-1">
                  Read publication
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
       animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-16 bg-green-50 dark:bg-green-900/20 rounded-2xl p-8 border border-green-200 dark:border-green-800/50"
      >
        <h3 className="text-2xl font-bold text-green-800 dark:text-green-300 mb-6 text-center">Current Research Focus</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-4">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="text-green-600 dark:text-green-400" size={28} />
            </div>
            <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Neurodegenerative Diseases</h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">Exploring early detection methods and novel treatments for Alzheimer's and Parkinson's</p>
          </div>
          <div className="text-center p-4">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-green-600 dark:text-green-400" size={28} />
            </div>
            <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Preventive Cardiology</h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">Developing personalized heart health programs based on genetic markers</p>
          </div>
          <div className="text-center p-4">
            <div className="bg-green-100 dark:bg-green-900/30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="text-green-600 dark:text-green-400" size={28} />
            </div>
            <h4 className="font-semibold text-green-700 dark:text-green-400 mb-2">Digital Health Solutions</h4>
            <p className="text-gray-700 dark:text-gray-300 text-sm">Leveraging technology to improve healthcare access and outcomes globally</p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );

  const TestimonialsSection = () => (
    <SectionWrapper id="Testimonials">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-center text-green-800 dark:text-green-300 mb-4"
      >
        Patient Testimonials
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
       animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-xl text-gray-600 dark:text-gray-400 text-center max-w-3xl mx-auto mb-16"
      >
        Hear from those I've had the privilege to care for and work with
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-green-200 dark:border-gray-700"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img src={testimonial.avatar} alt={testimonial.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-green-800 dark:text-green-300">{testimonial.name}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-gray-700 dark:text-gray-300 italic">"{testimonial.content}"</p>
            <div className="flex mt-4">
              {[...Array(5)].map((_, star) => (
                <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );

  const ContactSection = () => (
    <SectionWrapper id="Contact">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="grid lg:grid-cols-2 gap-16 items-center"
      >
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-300 mb-6">Get In Touch</h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
            Have questions or want to schedule a consultation? Reach out and I'll get back to you as soon as possible.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <Mail className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Email</h3>
                <p className="text-gray-700 dark:text-gray-300">contact@dradil.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <Phone className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Phone</h3>
                <p className="text-gray-700 dark:text-gray-300">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <MapPin className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Location</h3>
                <p className="text-gray-700 dark:text-gray-300">123 Medical Center Drive, Boston, MA 02115</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
                <Calendar className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Office Hours</h3>
                <p className="text-gray-700 dark:text-gray-300">Mon-Fri: 9am-5pm<br />Sat: 10am-2pm (by appointment)</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <a href="#" className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/50 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/50 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/50 transition">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-3 bg-green-100 dark:bg-green-900/30 rounded-full text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/50 transition">
              <Instagram size={20} />
            </a>
          </div>
        </div>

        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-green-200 dark:border-gray-700">
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 rounded-xl bg-green-50/50 dark:bg-gray-700/50 border border-green-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Your Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 rounded-xl bg-green-50/50 dark:bg-gray-700/50 border border-green-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                placeholder="john.doe@example.com"
                required
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                className="w-full px-4 py-3 rounded-xl bg-green-50/50 dark:bg-gray-700/50 border border-green-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                placeholder="Consultation Request"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 dark:text-gray-300 font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows="5"
                className="w-full px-4 py-3 rounded-xl bg-green-50/50 dark:bg-gray-700/50 border border-green-200 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                placeholder="Your message here..."
                required
              ></textarea>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-400 text-white font-bold shadow-lg hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Send Message
            </motion.button>
          </form>
        </div>
      </motion.div>
    </SectionWrapper>
  );

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-500 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gradient-to-br from-green-50 via-white to-emerald-100 text-gray-900'}`}>
      <FloatingParticles darkMode={darkMode} />
      <CustomCursor />
      <AudioPlayer />

      {/* Animated background elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.1, scale: 1.5, rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-48 h-48 rounded-full bg-green-500/30"
        ></motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: 0 }}
          animate={{ opacity: 0.1, scale: 2, rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-xl bg-emerald-400/30"
        ></motion.div>
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 shadow-lg border-b border-green-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <motion.h1
            className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400 tracking-wide"
            whileHover={{ scale: 1.05 }}
          >
            Dr. Ayesha
          </motion.h1>
          <div className="hidden md:flex gap-8 items-center">
            {NavItems.map((item) => (
              <a
                key={item.name}
                href={`#${item.name}`}
                className={`relative font-semibold transition group flex items-center gap-2 ${activePage === item.name ? 'text-green-600 dark:text-emerald-400' : 'text-gray-700 hover:text-green-600 dark:text-gray-300 dark:hover:text-emerald-400'}`}
                onClick={() => setActivePage(item.name)}
              >
                {item.icon}
                {item.name}
                <span className={`absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-green-500 to-emerald-400 transition-all ${activePage === item.name ? 'w-full' : 'group-hover:w-full'}`}></span>
              </a>
            ))}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-green-700 dark:text-emerald-400 hover:bg-green-100 dark:hover:bg-gray-700 transition"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </div>
          <button
            className="md:hidden text-green-700 dark:text-emerald-400 text-2xl"
            onClick={() => setNavOpen(!navOpen)}
          >
            ☰
          </button>
        </div>
        {navOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden flex flex-col items-center gap-4 py-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg border-t border-green-200 dark:border-gray-700"
          >
            {NavItems.map((item) => (
              <a
                key={item.name}
                href={`#${item.name}`}
                className="text-green-700 dark:text-emerald-400 font-medium hover:text-emerald-500 flex items-center gap-2"
                onClick={() => { setNavOpen(false); setActivePage(item.name); }}
              >
                {item.icon} {item.name}
              </a>
            ))}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-green-700 dark:text-emerald-400 hover:bg-green-100 dark:hover:bg-gray-700 transition mt-4"
            >
              {darkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          </motion.div>
        )}
      </motion.nav>

      <HomeSection />
      <div></div>
      <div></div>
      <AboutSection />
      <div></div>
      <div><br />
      <br />
      <br />
      <br /></div>
      <ServicesSection />
      <div></div>
      <div></div>
      <EducationSection />
      <div></div>
      <div></div>
      <ResearchSection />
      <div></div>
      <div></div>
      <TestimonialsSection />
      <div></div>
      <div></div>
      <ContactSection />
     

      {/* Footer */}
      <footer className="py-12 text-center bg-gradient-to-r from-green-50 to-green-100 dark:from-gray-800 dark:to-gray-900 border-t border-green-200 dark:border-gray-700 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center mb-8"
          >
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-400 mb-4 md:mb-0">
              Dr. Ayesha
            </h3>
            <div className="flex gap-6">
              {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="text-green-700 dark:text-green-400 hover:text-green-600 dark:hover:text-emerald-300 transition"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 dark:text-gray-400 mb-6"
          >
            Dedicated to advancing healthcare through innovation, research, and compassionate patient care.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-gray-600 dark:text-gray-400"
          >
            © {new Date().getFullYear()} Dr. Ayesha. All rights reserved.
          </motion.p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes blink-caret {
          from, to { opacity: 0; }
          50% { opacity: 1; }
        }
        .animate-blink {
          animation: blink-caret .75s step-end infinite;
        }
        html {
          scroll-behavior: smooth;
        }
        body {
          cursor: none;
          overflow-x: hidden;
        }
        body *, button, a {
          cursor: none;
        }
      `}</style>
    </div>
  );
}

