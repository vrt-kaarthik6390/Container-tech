import React, { useState, useEffect } from 'react';
import { MessageCircle, Send, Star, CheckCircle, Home, Info, MessageSquare, Sparkles } from 'lucide-react';

const FeedbackPortal = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: ''
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState('feedback');

  // Animated background particles
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 1,
          speed: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.1
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: (particle.y + particle.speed * 0.1) % 100,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.05
        }))
      );
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.feedback.trim()) {
      newErrors.feedback = 'Feedback is required';
    } else if (formData.feedback.trim().length < 10) {
      newErrors.feedback = 'Please provide more detailed feedback (at least 10 characters)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call - replace with your Flask backend integration
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setShowSuccess(true);
    setIsSubmitting(false);
    
    // Reset form after success
    setTimeout(() => {
      setFormData({ name: '', email: '', feedback: '' });
      setShowSuccess(false);
    }, 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 flex items-center justify-center relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          {particles.map(particle => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                opacity: particle.opacity,
                transform: `scale(${particle.size})`
              }}
            />
          ))}
        </div>

        <div className="text-center z-10 animate-bounce">
          <div className="mb-8">
            <CheckCircle className="w-24 h-24 text-green-400 mx-auto mb-4 animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              Thank You! 🎉
            </h1>
            <p className="text-xl text-white/80 mb-8 max-w-md mx-auto">
              Your feedback has been received and means the world to us! We'll get back to you soon.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex justify-center space-x-2">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className="w-8 h-8 text-yellow-400 fill-current animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <p className="text-white/60 text-sm">
              Redirecting you back to the form...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-teal-500 relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
              transform: `scale(${particle.size})`
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-blue-900/30" />

      {/* Navigation */}
      <nav className="relative z-20 p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">FeedbackHub</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {[
              { name: 'Home', icon: Home },
              { name: 'About', icon: Info },
              { name: 'Feedback', icon: MessageSquare }
            ].map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => setActiveTab(name.toLowerCase())}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  activeTab === name.toLowerCase() 
                    ? 'bg-white/20 backdrop-blur-sm text-white' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              We'd Love Your 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-pink-400">
                {' '}Feedback
              </span>
              ✨
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Help us build something amazing together! Your thoughts and suggestions 
              drive our innovation and make our product better for everyone.
            </p>
          </div>

          {/* Feedback Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl">
              <div className="space-y-6">
                {/* Name Field */}
                <div className="group">
                  <label className="block text-white/90 text-sm font-medium mb-3">
                    👋 What's your name? (Optional)
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300 group-hover:bg-white/15"
                  />
                </div>

                {/* Email Field */}
                <div className="group">
                  <label className="block text-white/90 text-sm font-medium mb-3">
                    ✉️ Your email address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`w-full px-6 py-4 bg-white/10 border rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 group-hover:bg-white/15 ${
                      errors.email ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-yellow-400'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-300 text-sm mt-2 animate-fade-in">{errors.email}</p>
                  )}
                </div>

                {/* Feedback Field */}
                <div className="group">
                  <label className="block text-white/90 text-sm font-medium mb-3">
                    💭 Share your thoughts with us *
                  </label>
                  <textarea
                    name="feedback"
                    value={formData.feedback}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell us what you think! What features would you love to see? What could we improve? Your ideas matter to us..."
                    className={`w-full px-6 py-4 bg-white/10 border rounded-2xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-300 resize-none group-hover:bg-white/15 ${
                      errors.feedback ? 'border-red-400 focus:ring-red-400' : 'border-white/20 focus:ring-yellow-400'
                    }`}
                  />
                  {errors.feedback && (
                    <p className="text-red-300 text-sm mt-2 animate-fade-in">{errors.feedback}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-yellow-400 to-pink-400 text-white font-bold py-4 px-8 rounded-2xl hover:from-yellow-500 hover:to-pink-500 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-3"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Sending your feedback...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Feedback 🚀</span>
                    </>
                  )}
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-8 text-center">
                <p className="text-white/60 text-sm">
                  Your feedback is confidential and helps us improve our product. 
                  We typically respond within 24 hours! 💜
                </p>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { number: '1,247', label: 'Happy Users', icon: '😊' },
              { number: '98%', label: 'Satisfaction Rate', icon: '⭐' },
              { number: '24hrs', label: 'Response Time', icon: '⚡' }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 group-hover:bg-white/20 transition-all duration-300">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        .group:hover input,
        .group:hover textarea {
          transform: translateY(-1px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        }
        
        input:focus,
        textarea:focus {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }
      `}</style>
    </div>
  );
};

export default FeedbackPortal;