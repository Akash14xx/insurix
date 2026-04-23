import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../components/UI/GlassCard';
import GlowButton from '../components/UI/GlowButton';
import { 
  Shield, Zap, FileCheck, BarChart3, Clock, Lock, TrendingUp, 
  Sparkles, Users, ChevronRight, Brain, Database, Cloud, Smartphone
} from 'lucide-react';

const Home = () => {
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const fullText = "Automated Health Insurance Claim Verification";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTyping(false);
      }
    }, 50);

    return () => clearInterval(typingInterval);
  }, []);

  // Scroll reveal effect
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    
    const revealOnScroll = () => {
      revealElements.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('active');
        }
      });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    
    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  const features = [
    {
      icon: <Shield className="w-8 h-8 text-neon" />,
      title: 'Secure Claims',
      description: 'End-to-end encryption ensuring your sensitive health data stays protected with military-grade security.',
    },
    {
      icon: <Zap className="w-8 h-8 text-neon" />,
      title: 'Instant Verification',
      description: 'AI-powered validation that processes claims in seconds, reducing wait time from weeks to minutes.',
    },
    {
      icon: <FileCheck className="w-8 h-8 text-neon" />,
      title: 'Smart Document Check',
      description: 'Automated cross-verification of medical documents, prescriptions, and policy details.',
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-neon" />,
      title: 'Fraud Detection',
      description: 'Advanced ML algorithms to detect and prevent fraudulent claims with 99.9% accuracy.',
    },
  ];

  const stats = [
    { value: '99.9%', label: 'Accuracy Rate', icon: <TrendingUp className="w-5 h-5" /> },
    { value: '< 5min', label: 'Processing Time', icon: <Clock className="w-5 h-5" /> },
    { value: '100%', label: 'Data Security', icon: <Lock className="w-5 h-5" /> },
    { value: '24/7', label: 'Real-time Tracking', icon: <Zap className="w-5 h-5" /> },
  ];

  const benefits = [
    { icon: <Clock className="w-6 h-6 text-neon" />, title: 'Save Time', description: 'Reduce claim processing time from weeks to minutes' },
    { icon: <Shield className="w-6 h-6 text-neon" />, title: 'Reduce Fraud', description: 'AI-powered detection catches fraudulent claims instantly' },
    { icon: <Users className="w-6 h-6 text-neon" />, title: 'Better Experience', description: 'Seamless digital experience for policyholders' },
    { icon: <TrendingUp className="w-6 h-6 text-neon" />, title: 'Cost Efficient', description: 'Reduce operational costs by up to 60%' },
  ];

  const technologies = [
    { icon: <Brain className="w-8 h-8 text-neon" />, name: 'Machine Learning', description: 'Advanced ML models for fraud detection' },
    { icon: <Database className="w-8 h-8 text-neon" />, name: 'Blockchain', description: 'Immutable claim records and transactions' },
    { icon: <Cloud className="w-8 h-8 text-neon" />, name: 'Cloud Computing', description: 'Scalable and secure infrastructure' },
    { icon: <Smartphone className="w-8 h-8 text-neon" />, name: 'Mobile Ready', description: 'Access claims from anywhere, anytime' },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Policyholder',
      content: 'The claim process used to take weeks. Now it\'s done in minutes! Highly recommended.',
      rating: 5,
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Hospital Administrator',
      content: 'This system has revolutionized how we process insurance claims. Incredible efficiency!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Insurance Agent',
      content: 'My clients love the transparency and speed. Best investment we\'ve made.',
      rating: 5,
    },
  ];

  return (
    <div className="relative z-10 min-h-screen pt-20">
      <div className="container mx-auto px-4">
        {/* Hero Section - Smaller text */}
        <div className="text-center py-12 reveal">
          <div className="inline-block mb-4 px-4 py-1 rounded-full glass-effect border border-neon/30 animate-fade-in-scale">
            <Sparkles className="inline w-3 h-3 text-neon mr-2" />
            <span className="text-neon text-xs">AI-POWERED INSURANCE VERIFICATION</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-5">
            <span className="gradient-text animate-text-glow inline-block">
              {displayText}
              {isTyping && <span className="animate-pulse">|</span>}
            </span>
          </h1>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-6">
            Experience the future of health insurance claims with AI-powered automation,
            instant verification, and advanced fraud detection technology.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/register">
              <GlowButton variant="primary" size="lg">Get Started Free</GlowButton>
            </Link>
            <Link to="/login">
              <GlowButton variant="outline" size="lg">Login to Account</GlowButton>
            </Link>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 reveal">
          {stats.map((stat, index) => (
            <GlassCard key={index} className="text-center p-3">
              <div className="flex items-center justify-center gap-2 mb-1 text-neon">
                {stat.icon}
                <div className="text-xl font-bold">{stat.value}</div>
              </div>
              <div className="text-gray-400 text-xs">{stat.label}</div>
            </GlassCard>
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
            <span className="gradient-text">Powerful Features</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feature, index) => (
              <div key={index} className="reveal-scale" style={{ transitionDelay: `${index * 0.1}s` }}>
                <GlassCard className="text-center group h-full p-5">
                  <div className="mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
            <span className="gradient-text">How It Works</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Submit Claim', desc: 'Upload documents and fill claim details', icon: <FileCheck /> },
              { step: '02', title: 'AI Verification', desc: 'System automatically verifies documents', icon: <Brain /> },
              { step: '03', title: 'Fraud Detection', desc: 'Advanced algorithms check for fraud', icon: <Shield /> },
              { step: '04', title: 'Instant Decision', desc: 'Get approval in minutes', icon: <Zap /> },
            ].map((item, index) => (
              <div key={index} className="reveal-left" style={{ transitionDelay: `${index * 0.1}s` }}>
                <GlassCard className="text-center p-5">
                  <div className="text-3xl font-bold gradient-text mb-3">{item.step}</div>
                  <div className="mb-2 flex justify-center text-neon">{item.icon}</div>
                  <h3 className="text-md font-semibold mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="reveal-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-5">
                <span className="gradient-text">Why Choose Us?</span>
              </h2>
              <div className="space-y-3">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1">{benefit.icon}</div>
                    <div>
                      <h3 className="font-semibold text-md">{benefit.title}</h3>
                      <p className="text-gray-400 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link to="/register">
                  <GlowButton variant="primary">Get Started Now <ChevronRight className="inline w-4 h-4 ml-1" /></GlowButton>
                </Link>
              </div>
            </div>
            <div className="reveal-right">
              <GlassCard className="p-6">
                <div className="text-center">
                  <div className="text-4xl font-bold gradient-text mb-3">98%</div>
                  <p className="text-gray-400 text-sm">Customer Satisfaction Rate</p>
                  <div className="mt-4 flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Based on 10,000+ reviews</p>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Technology Stack Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
            <span className="gradient-text">Powered By Advanced Technology</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {technologies.map((tech, index) => (
              <div key={index} className="reveal-scale" style={{ transitionDelay: `${index * 0.1}s` }}>
                <GlassCard className="text-center p-5">
                  <div className="mb-3 flex justify-center">{tech.icon}</div>
                  <h3 className="font-semibold text-md mb-1">{tech.name}</h3>
                  <p className="text-gray-400 text-xs">{tech.description}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
            <span className="gradient-text">What Our Clients Say</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                <GlassCard className="p-5">
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm mb-3">"{testimonial.content}"</p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon to-cyan-500 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-gray-400">{testimonial.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { q: 'How long does claim processing take?', a: 'Most claims are processed within 5 minutes with our AI-powered system.' },
              { q: 'Is my data secure?', a: 'Yes, we use military-grade encryption and comply with all data protection regulations.' },
              { q: 'What documents do I need?', a: 'Medical bills, prescriptions, discharge summaries, and policy details.' },
              { q: 'How does fraud detection work?', a: 'Our AI analyzes patterns and flags suspicious claims for review.' },
            ].map((faq, index) => (
              <div key={index} className="reveal-left" style={{ transitionDelay: `${index * 0.1}s` }}>
                <GlassCard className="p-5">
                  <h3 className="font-semibold text-md mb-2">{faq.q}</h3>
                  <p className="text-gray-400 text-sm">{faq.a}</p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 mb-12 reveal-scale">
          <GlassCard className="text-center p-8">
            <h2 className="text-2xl font-bold mb-3">Ready to Transform Your Claims Process?</h2>
            <p className="text-gray-400 text-sm mb-5 max-w-2xl mx-auto">
              Join thousands of satisfied policyholders who have switched to automated claim processing.
              Get started today and experience the future of health insurance.
            </p>
            <Link to="/register">
              <GlowButton variant="primary" size="lg">Start Your Journey</GlowButton>
            </Link>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

// Star component for ratings
const Star = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2Z" />
  </svg>
);

export default Home;










// import React, { useEffect, useState, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import GlowButton from '../components/UI/GlowButton';
// import { 
//   Shield, Zap, FileCheck, Clock, Lock, TrendingUp, 
//   Sparkles, ChevronRight, Brain, Database, Cloud, Smartphone,
//   Users, Award, Rocket, Upload, CheckCircle,
//   Heart, Stethoscope, Activity, Bell, Eye, Fingerprint, Cpu,
//   Pill, MessageCircle, Star, Send, FileText
// } from 'lucide-react';

// const Home = () => {
//   const [displayText, setDisplayText] = useState('');
//   const [isTyping, setIsTyping] = useState(true);
//   const canvasRef = useRef(null);
//   const fullText = "Automated Health Insurance Claim Verification";

//   // Typing animation
//   useEffect(() => {
//     let i = 0;
//     const typingInterval = setInterval(() => {
//       if (i < fullText.length) {
//         setDisplayText(fullText.substring(0, i + 1));
//         i++;
//       } else {
//         clearInterval(typingInterval);
//         setIsTyping(false);
//       }
//     }, 50);
//     return () => clearInterval(typingInterval);
//   }, []);

//   // Clean Claim Verification Animation
//   useEffect(() => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
    
//     const ctx = canvas.getContext('2d');
//     let animationId;
//     let time = 0;
//     let currentStep = 0;
//     let progress = 0;
    
//     // Set canvas size
//     const resizeCanvas = () => {
//       canvas.width = canvas.clientWidth;
//       canvas.height = canvas.clientHeight;
//     };
//     resizeCanvas();
//     window.addEventListener('resize', resizeCanvas);
    
//     // Steps configuration
//     const steps = [
//       { name: 'Upload', icon: '📄', x: 0, y: 0 },
//       { name: 'AI Verify', icon: '🧠', x: 0, y: 0 },
//       { name: 'Fraud Check', icon: '🛡️', x: 0, y: 0 },
//       { name: 'Approved', icon: '✅', x: 0, y: 0 }
//     ];
    
//     // Draw step circle
//     const drawStep = (x, y, name, icon, isActive, isCompleted) => {
//       ctx.save();
      
//       // Circle background
//       ctx.beginPath();
//       ctx.arc(x, y, 35, 0, Math.PI * 2);
      
//       if (isCompleted) {
//         ctx.fillStyle = 'rgba(0, 200, 100, 0.2)';
//         ctx.fill();
//         ctx.strokeStyle = '#0c6';
//         ctx.lineWidth = 2;
//         ctx.stroke();
//       } else if (isActive) {
//         ctx.fillStyle = 'rgba(0, 200, 255, 0.2)';
//         ctx.fill();
//         ctx.strokeStyle = '#0ff';
//         ctx.lineWidth = 2.5;
//         ctx.stroke();
//       } else {
//         ctx.fillStyle = 'rgba(100, 100, 100, 0.1)';
//         ctx.fill();
//         ctx.strokeStyle = '#4a6a8a';
//         ctx.lineWidth = 1.5;
//         ctx.stroke();
//       }
      
//       // Icon
//       ctx.font = `${isActive ? 28 : 24}px monospace`;
//       ctx.fillStyle = isActive ? '#0ff' : isCompleted ? '#0c6' : '#8aaeff';
//       ctx.textAlign = 'center';
//       ctx.textBaseline = 'middle';
//       ctx.fillText(icon, x, y);
      
//       // Label
//       ctx.font = `12px 'Inter', monospace`;
//       ctx.fillStyle = isActive ? '#0ff' : '#8aaeff';
//       ctx.fillText(name, x, y + 50);
      
//       ctx.restore();
//     };
    
//     // Draw connecting line
//     const drawLine = (x1, y1, x2, y2, isActive) => {
//       ctx.save();
//       ctx.beginPath();
//       ctx.moveTo(x1, y1);
//       ctx.lineTo(x2, y2);
//       ctx.strokeStyle = isActive ? '#0ff' : '#4a6a8a';
//       ctx.lineWidth = 2;
//       ctx.stroke();
      
//       // Animated dot on active lines
//       if (isActive) {
//         const t = progress;
//         const dotX = x1 + (x2 - x1) * t;
//         const dotY = y1 + (y2 - y1) * t;
//         ctx.beginPath();
//         ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
//         ctx.fillStyle = '#0ff';
//         ctx.fill();
//         ctx.shadowBlur = 8;
//         ctx.shadowColor = '#0ff';
//         ctx.fill();
//       }
      
//       ctx.restore();
//     };
    
//     // Animation loop
//     const animate = () => {
//       if (!canvas || !ctx) return;
      
//       ctx.clearRect(0, 0, canvas.width, canvas.height);
      
//       time += 0.02;
//       progress = (progress + 0.01) % 1;
      
//       // Update current step (cycle through 0-3)
//       if (Math.floor(time * 1.5) % 8 < 2) currentStep = 0;
//       else if (Math.floor(time * 1.5) % 8 < 4) currentStep = 1;
//       else if (Math.floor(time * 1.5) % 8 < 6) currentStep = 2;
//       else currentStep = 3;
      
//       // Calculate positions
//       const centerX = canvas.width / 2;
//       const startY = canvas.height / 2 - 40;
//       const stepWidth = 120;
//       const startX = centerX - (stepWidth * 1.5);
      
//       const positions = [
//         { x: startX, y: startY },
//         { x: startX + stepWidth, y: startY },
//         { x: startX + stepWidth * 2, y: startY },
//         { x: startX + stepWidth * 3, y: startY }
//       ];
      
//       // Draw connecting lines
//       for (let i = 0; i < positions.length - 1; i++) {
//         const isActive = currentStep === i || (currentStep > i && currentStep <= i + 1);
//         drawLine(positions[i].x + 35, positions[i].y, positions[i + 1].x - 35, positions[i + 1].y, isActive);
//       }
      
//       // Draw steps
//       steps.forEach((step, index) => {
//         const pos = positions[index];
//         const isActive = currentStep === index;
//         const isCompleted = currentStep > index;
//         drawStep(pos.x, pos.y, step.name, step.icon, isActive, isCompleted);
//       });
      
//       // Draw status text below
//       const statusMessages = [
//         { text: 'Uploading medical documents...', color: '#0ff' },
//         { text: 'AI analyzing claim data...', color: '#0ff' },
//         { text: 'Running fraud detection...', color: '#0ff' },
//         { text: 'Claim approved!', color: '#0c6' }
//       ];
      
//       const currentStatus = statusMessages[currentStep];
//       ctx.fillStyle = currentStatus.color;
//       ctx.font = `bold ${Math.min(14, canvas.width / 35)}px 'Inter', monospace`;
//       ctx.textAlign = 'center';
//       ctx.fillText(currentStatus.text, centerX, startY + 100);
      
//       // Draw progress indicator
//       const barWidth = 300;
//       const barHeight = 4;
//       const barX = centerX - barWidth / 2;
//       const barY = startY + 130;
      
//       ctx.fillStyle = '#2a3a5a';
//       ctx.fillRect(barX, barY, barWidth, barHeight);
//       ctx.fillStyle = '#0ff';
//       ctx.fillRect(barX, barY, barWidth * ((currentStep + progress) / steps.length), barHeight);
      
//       animationId = requestAnimationFrame(animate);
//     };
    
//     animate();
    
//     return () => {
//       window.removeEventListener('resize', resizeCanvas);
//       if (animationId) cancelAnimationFrame(animationId);
//     };
//   }, []);

//   const features = [
//     { icon: <Shield className="w-8 h-8 text-neon" />, title: 'Secure Claims', description: 'End-to-end encryption ensuring your sensitive health data stays protected.' },
//     { icon: <Zap className="w-8 h-8 text-neon" />, title: 'Instant Verification', description: 'AI-powered validation that processes claims in seconds.' },
//     { icon: <FileCheck className="w-8 h-8 text-neon" />, title: 'Smart Document Check', description: 'Automated cross-verification of medical documents.' },
//     { icon: <Brain className="w-8 h-8 text-neon" />, title: 'Fraud Detection', description: 'Advanced ML algorithms to detect fraudulent claims.' },
//     { icon: <Heart className="w-8 h-8 text-neon" />, title: 'Health Analytics', description: 'Insights into your health spending patterns.' },
//     { icon: <Bell className="w-8 h-8 text-neon" />, title: 'Real-time Alerts', description: 'Instant notifications for claim status updates.' },
//   ];

//   const stats = [
//     { value: '99.9%', label: 'Accuracy Rate', icon: <TrendingUp className="w-5 h-5" /> },
//     { value: '< 5min', label: 'Processing Time', icon: <Clock className="w-5 h-5" /> },
//     { value: '100%', label: 'Data Security', icon: <Lock className="w-5 h-5" /> },
//     { value: '24/7', label: 'Real-time Tracking', icon: <Zap className="w-5 h-5" /> },
//     { value: '10K+', label: 'Active Users', icon: <Users className="w-5 h-5" /> },
//     { value: '98%', label: 'Satisfaction', icon: <Award className="w-5 h-5" /> },
//   ];

//   const benefits = [
//     { icon: <Clock className="w-6 h-6 text-neon" />, title: 'Save Time', description: 'Reduce claim processing time from weeks to minutes' },
//     { icon: <Shield className="w-6 h-6 text-neon" />, title: 'Reduce Fraud', description: 'AI-powered detection catches fraudulent claims instantly' },
//     { icon: <Users className="w-6 h-6 text-neon" />, title: 'Better Experience', description: 'Seamless digital experience for policyholders' },
//     { icon: <TrendingUp className="w-6 h-6 text-neon" />, title: 'Cost Efficient', description: 'Reduce operational costs by up to 60%' },
//     { icon: <Eye className="w-6 h-6 text-neon" />, title: 'Full Transparency', description: 'Track every step of your claim process' },
//     { icon: <Fingerprint className="w-6 h-6 text-neon" />, title: 'Biometric Security', description: 'Advanced authentication methods' },
//   ];

//   const testimonials = [
//     { name: 'Sarah Johnson', role: 'Policyholder', content: 'The claim process used to take weeks. Now it\'s done in minutes! Highly recommended.', rating: 5, icon: '👩‍⚕️' },
//     { name: 'Dr. Michael Chen', role: 'Hospital Administrator', content: 'This system has revolutionized how we process insurance claims. Incredible efficiency!', rating: 5, icon: '👨‍⚕️' },
//     { name: 'Emily Rodriguez', role: 'Insurance Agent', content: 'My clients love the transparency and speed. Best investment we\'ve made.', rating: 5, icon: '💼' },
//     { name: 'David Kim', role: 'Healthcare Provider', content: 'Seamless integration with our hospital systems. Game changer!', rating: 5, icon: '🏥' },
//   ];

//   const partners = [
//     { name: 'HealthCare Plus', icon: <Heart className="w-8 h-8" /> },
//     { name: 'MediCorp', icon: <Stethoscope className="w-8 h-8" /> },
//     { name: 'Wellness Inc', icon: <Activity className="w-8 h-8" /> },
//     { name: 'PharmaCare', icon: <Pill className="w-8 h-8" /> },
//   ];

//   const pricing = [
//     { name: 'Basic', price: 'Free', features: ['Up to 5 claims/month', 'Basic support', 'Email notifications'], popular: false },
//     { name: 'Pro', price: '$29', features: ['Unlimited claims', 'Priority support', 'Real-time tracking', 'Fraud alerts'], popular: true },
//     { name: 'Enterprise', price: 'Custom', features: ['API access', 'Dedicated support', 'Custom integration', 'Analytics dashboard'], popular: false },
//   ];

//   // Scroll reveal effect
//   useEffect(() => {
//     const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
//     const revealOnScroll = () => {
//       revealElements.forEach(element => {
//         const windowHeight = window.innerHeight;
//         const elementTop = element.getBoundingClientRect().top;
//         const elementVisible = 150;
//         if (elementTop < windowHeight - elementVisible) {
//           element.classList.add('active');
//         }
//       });
//     };
//     window.addEventListener('scroll', revealOnScroll);
//     revealOnScroll();
//     return () => window.removeEventListener('scroll', revealOnScroll);
//   }, []);

//   // Star Rating Component
//   const StarRating = ({ rating }) => {
//     return (
//       <div className="flex gap-1">
//         {[...Array(5)].map((_, i) => (
//           <Star
//             key={i}
//             className={`w-4 h-4 ${i < rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'}`}
//           />
//         ))}
//       </div>
//     );
//   };

//   return (
//     <div className="relative z-10 min-h-screen">
//       {/* Hero Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 pt-16">
//         {/* Main Heading - Smaller size */}
//         <div className="text-center mb-10">
//           <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
//             <span className="gradient-text">
//               {displayText}
//               {isTyping && <span className="animate-pulse">|</span>}
//             </span>
//           </h1>
//         </div>
        
//         {/* Content below heading - Left side text, Right side animation */}
//         <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
//           {/* Left Side - Content */}
//           <div className="reveal-left">
//             <div className="inline-block mb-4 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-neon/30">
//               <Sparkles className="inline w-3 h-3 text-neon mr-2" />
//               <span className="text-neon text-xs">AI-POWERED INSURANCE VERIFICATION</span>
//             </div>
            
//             <p className="text-base md:text-lg text-gray-300 mb-6 leading-relaxed">
//               Experience the future of health insurance claims with AI-powered automation,
//               instant verification, and advanced fraud detection technology.
//             </p>
            
//             <div className="flex gap-4 flex-wrap mb-8">
//               <Link to="/register">
//                 <GlowButton variant="primary" size="lg">
//                   <Rocket className="inline w-4 h-4 mr-2" />
//                   Get Started Free
//                 </GlowButton>
//               </Link>
//               <Link to="/login">
//                 <GlowButton variant="outline" size="lg">
//                   Login to Account
//                 </GlowButton>
//               </Link>
//             </div>
            
//             {/* Stats Grid */}
//             <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//               {stats.map((stat, index) => (
//                 <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center hover:scale-105 transition-all duration-300 hover:border-neon/30">
//                   <div className="flex items-center justify-center gap-1 mb-1 text-neon">
//                     {stat.icon}
//                     <span className="text-lg font-bold">{stat.value}</span>
//                   </div>
//                   <p className="text-gray-400 text-xs">{stat.label}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
          
//           {/* Right Side - Clean Verification Animation */}
//           <div className="reveal-right">
//             <div className="w-full h-[380px] md:h-[420px] lg:h-[450px] relative">
//               <canvas
//                 ref={canvasRef}
//                 className="w-full h-full rounded-2xl"
//                 style={{ background: 'rgba(0, 0, 0, 0.15)', backdropFilter: 'blur(2px)' }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal">
//           <span className="gradient-text">Powerful Features</span>
//         </h2>
//         <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto reveal">
//           Everything you need to manage health insurance claims efficiently and securely
//         </p>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {features.map((feature, index) => (
//             <div key={index} className="reveal-scale" style={{ transitionDelay: `${index * 0.1}s` }}>
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center group hover:border-neon/30 hover:scale-105 transition-all duration-300">
//                 <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
//                   <div className="p-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20">
//                     {feature.icon}
//                   </div>
//                 </div>
//                 <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
//                 <p className="text-gray-400 text-sm">{feature.description}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* How It Works Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal">
//           <span className="gradient-text">How It Works</span>
//         </h2>
//         <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto reveal">
//           Simple 4-step process to get your claims verified and approved
//         </p>
//         <div className="grid md:grid-cols-4 gap-6">
//           {[
//             { step: '01', title: 'Submit Claim', desc: 'Upload medical documents and fill claim details', icon: <Upload className="w-8 h-8" />, color: 'from-cyan-500 to-blue-500' },
//             { step: '02', title: 'AI Verification', desc: 'AI analyzes documents and verifies authenticity', icon: <Brain className="w-8 h-8" />, color: 'from-blue-500 to-indigo-500' },
//             { step: '03', title: 'Fraud Detection', desc: 'Advanced algorithms check for fraud patterns', icon: <Shield className="w-8 h-8" />, color: 'from-indigo-500 to-purple-500' },
//             { step: '04', title: 'Instant Decision', desc: 'Get approval in minutes with real-time notification', icon: <CheckCircle className="w-8 h-8" />, color: 'from-purple-500 to-pink-500' },
//           ].map((item, index) => (
//             <div key={index} className="reveal-left" style={{ transitionDelay: `${index * 0.1}s` }}>
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center group hover:border-neon/30 hover:scale-105 transition-all duration-300">
//                 <div className={`text-4xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-4`}>
//                   {item.step}
//                 </div>
//                 <div className="mb-4 flex justify-center text-neon group-hover:scale-110 transition-transform duration-300">
//                   <div className="p-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20">
//                     {item.icon}
//                   </div>
//                 </div>
//                 <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
//                 <p className="text-gray-400 text-sm">{item.desc}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Benefits Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           <div className="reveal-left">
//             <h2 className="text-3xl md:text-4xl font-bold mb-6">
//               <span className="gradient-text">Why Choose Us?</span>
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               {benefits.map((benefit, index) => (
//                 <div key={index} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-300">
//                   <div className="mt-1 p-2 rounded-lg bg-cyan-500/10">
//                     {benefit.icon}
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-md">{benefit.title}</h3>
//                     <p className="text-gray-400 text-sm">{benefit.description}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-8">
//               <Link to="/register">
//                 <GlowButton variant="primary">Get Started Now <ChevronRight className="inline w-4 h-4 ml-1" /></GlowButton>
//               </Link>
//             </div>
//           </div>
//           <div className="reveal-right">
//             <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-neon/20 rounded-2xl p-8 text-center">
//               <div className="text-6xl font-bold gradient-text mb-4">98%</div>
//               <p className="text-gray-400">Customer Satisfaction Rate</p>
//               <div className="mt-6 flex justify-center gap-1">
//                 <StarRating rating={5} />
//               </div>
//               <p className="text-sm text-gray-500 mt-2">Based on 10,000+ reviews</p>
//               <div className="mt-6 flex justify-center gap-3">
//                 {[...Array(4)].map((_, i) => (
//                   <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white font-bold">
//                     {String.fromCharCode(65 + i)}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Pricing Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal">
//           <span className="gradient-text">Simple Pricing</span>
//         </h2>
//         <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto reveal">
//           Choose the plan that works best for you
//         </p>
//         <div className="grid md:grid-cols-3 gap-6">
//           {pricing.map((plan, index) => (
//             <div key={index} className={`reveal-scale ${plan.popular ? 'relative' : ''}`} style={{ transitionDelay: `${index * 0.1}s` }}>
//               {plan.popular && (
//                 <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-neon to-cyan-500 text-black text-xs font-bold z-10">
//                   MOST POPULAR
//                 </div>
//               )}
//               <div className={`bg-white/5 backdrop-blur-sm border ${plan.popular ? 'border-neon/50' : 'border-white/10'} rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 h-full`}>
//                 <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
//                 <div className="text-4xl font-bold gradient-text mb-4">{plan.price}</div>
//                 <div className="space-y-3 mb-8">
//                   {plan.features.map((feature, i) => (
//                     <div key={i} className="flex items-center justify-center gap-2 text-gray-400 text-sm">
//                       <CheckCircle className="w-4 h-4 text-neon" />
//                       {feature}
//                     </div>
//                   ))}
//                 </div>
//                 <Link to="/register">
//                   <GlowButton variant={plan.popular ? 'primary' : 'outline'} size="sm">
//                     Get Started
//                   </GlowButton>
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Testimonials Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal">
//           <span className="gradient-text">What Our Clients Say</span>
//         </h2>
//         <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto reveal">
//           Trusted by thousands of healthcare providers and policyholders
//         </p>
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-neon/30 transition-all duration-300 h-full">
//                 <StarRating rating={testimonial.rating} />
//                 <p className="text-gray-300 text-sm mb-4 mt-3">"{testimonial.content}"</p>
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 rounded-full bg-gradient-to-r from-neon to-cyan-500 flex items-center justify-center text-xl">
//                     {testimonial.icon}
//                   </div>
//                   <div>
//                     <p className="font-semibold text-sm">{testimonial.name}</p>
//                     <p className="text-xs text-gray-400">{testimonial.role}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Partners Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 reveal">
//           <span className="gradient-text">Trusted By Leading Healthcare Providers</span>
//         </h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//           {partners.map((partner, index) => (
//             <div key={index} className="reveal-scale" style={{ transitionDelay: `${index * 0.1}s` }}>
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:border-neon/30 transition-all duration-300">
//                 <div className="text-neon flex justify-center mb-2">
//                   {partner.icon}
//                 </div>
//                 <p className="text-gray-400 text-sm">{partner.name}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* FAQ Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16">
//         <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 reveal">
//           <span className="gradient-text">Frequently Asked Questions</span>
//         </h2>
//         <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto reveal">
//           Got questions? We've got answers
//         </p>
//         <div className="grid md:grid-cols-2 gap-6">
//           {[
//             { q: 'How long does claim processing take?', a: 'Most claims are processed within 5 minutes with our AI-powered system.' },
//             { q: 'Is my data secure?', a: 'Yes, we use military-grade encryption and comply with all data protection regulations.' },
//             { q: 'What documents do I need?', a: 'Medical bills, prescriptions, discharge summaries, and policy details.' },
//             { q: 'How does fraud detection work?', a: 'Our AI analyzes patterns and flags suspicious claims for review.' },
//             { q: 'Can I track my claim status?', a: 'Yes, real-time tracking is available 24/7 through your dashboard.' },
//             { q: 'Is there mobile app support?', a: 'Yes, we offer mobile apps for iOS and Android devices.' },
//           ].map((faq, index) => (
//             <div key={index} className="reveal-left" style={{ transitionDelay: `${index * 0.1}s` }}>
//               <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-neon/30 transition-all duration-300">
//                 <div className="flex items-start gap-3">
//                   <div className="p-2 rounded-lg bg-cyan-500/10">
//                     <MessageCircle className="w-4 h-4 text-neon" />
//                   </div>
//                   <div>
//                     <h3 className="font-semibold text-md mb-2">{faq.q}</h3>
//                     <p className="text-gray-400 text-sm">{faq.a}</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* CTA Section */}
//       <div className="w-full px-6 md:px-8 lg:px-12 mt-16 mb-12 reveal-scale">
//         <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-neon/30 rounded-2xl p-12 text-center">
//           <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Claims Process?</h2>
//           <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
//             Join thousands of satisfied policyholders who have switched to automated claim processing.
//             Get started today and experience the future of health insurance.
//           </p>
//           <Link to="/register">
//             <GlowButton variant="primary" size="lg">
//               <Rocket className="inline w-4 h-4 mr-2" />
//               Start Your Journey
//             </GlowButton>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;