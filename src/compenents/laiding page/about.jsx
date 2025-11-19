import React, { useState, useEffect, useRef } from 'react';

// Composant pour l'animation du compteur
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, isVisible]);

  return (
    <div ref={ref}>
      {count}{suffix}
    </div>
  );
};

const About = () => {
  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#113566] to-[#4aa1a4] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            À Propos d'EduConnect
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-200">
            Révolutionner l'éducation au Maroc grâce à la technologie et l'innovation
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-[#113566] mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                EduConnect a été créée pour répondre aux défis des "heures supplémentaires" 
                traditionnelles au Maroc. Nous croyons que chaque élève mérite un accès à 
                une éducation de qualité, personnalisée et accessible.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Notre plateforme combine l'expertise pédagogique avec les dernières 
                technologies pour offrir une expérience d'apprentissage unique, 
                adaptée aux besoins des élèves du collège et lycée.
              </p>
              <div className="bg-[#4aa1a4] text-white px-6 py-3 rounded-lg inline-block hover:bg-cyan-600 transition duration-300 transform hover:scale-105">
                En savoir plus
              </div>
            </div>
            <div className="animate-fade-in-right">
              <img 
                src="edu1.png" 
                alt="Mission EduConnect" 
                className="rounded-2xl shadow-xl transform hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#113566] mb-4">
              Nos Valeurs
            </h2>
            <p className="text-xl text-gray-600">
              Les principes qui guident notre action
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Innovation",
                description: "Nous utilisons les dernières technologies pour améliorer l'apprentissage"
              },
              {
                icon: "🎯",
                title: "Efficacité",
                description: "Des méthodes pédagogiques éprouvées pour des résultats concrets"
              },
              {
                icon: "🤝",
                title: "Accessibilité",
                description: "Une éducation de qualité accessible à tous les élèves marocains"
              }
            ].map((value, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 text-center"
              >
                <div className="text-5xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-bold text-[#113566] mb-4">{value.title}</h3>
                <p className="text-gray-600 text-lg">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section avec animation des nombres */}
      <section className="py-20 bg-gradient-to-r from-[#113566] to-[#4aa1a4] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: 5000, label: "Élèves Actifs", suffix: "+" },
              { number: 100, label: "Professeurs Experts", suffix: "+" },
              { number: 95, label: "Taux de Satisfaction", suffix: "%" },
              { number: 24, label: "Accès Permanent", suffix: "/7" }
            ].map((stat, index) => (
              <div key={index} className="animate-bounce-in">
                <div className="text-4xl md:text-5xl font-bold mb-2">
                  <AnimatedCounter 
                    end={stat.number} 
                    duration={3000} 
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-xl text-gray-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;