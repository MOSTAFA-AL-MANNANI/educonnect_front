import React from 'react';

const Services = () => {
  const services = [
    {
      icon: "🎥",
      title: "Cours en Direct",
      description: "Sessions interactives en direct via Google Meet avec des professeurs experts",
      features: ["Interaction en temps réel", "Questions-réponses", "Groupes de travail"]
    },
    {
      icon: "📹",
      title: "Cours Enregistrés",
      description: "Accédez aux enregistrements des cours à tout moment, où que vous soyez",
      features: ["Visionnage illimité", "Pause et relecture", "Accès 24h/24"]
    },
    {
      icon: "🧩",
      title: "Exercices Intelligents",
      description: "Quiz et exercices corrigés automatiquement par intelligence artificielle",
      features: ["Correction instantanée", "Feedback personnalisé", "Progression adaptative"]
    },
    {
      icon: "📊",
      title: "Suivi Personnalisé",
      description: "Tableau de bord détaillé avec suivi de progression et classement",
      features: ["Progression en %", "Classement des élèves", "Points à améliorer"]
    },
    {
      icon: "🔒",
      title: "Apprentissage Progressif",
      description: "Système de déblocage des leçons après validation des prérequis",
      features: ["Étapes validées", "Apprentissage structuré", "Maîtrise garantie"]
    },
    {
      icon: "👨‍🏫",
      title: "Support Pédagogique",
      description: "Accompagnement continu par notre équipe pédagogique dédiée",
      features: ["Support réactif", "Conseils personnalisés", "Orientation scolaire"]
    }
  ];

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#113566] to-[#4aa1a4] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Nos Services
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-200">
            Une plateforme complète pour révolutionner votre apprentissage
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2 overflow-hidden group"
              >
                <div className="p-8">
                  <div className="text-5xl mb-6 group-hover:scale-110 transition duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[#113566] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-lg">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-700">
                        <span className="w-2 h-2 bg-[#4aa1a4] rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-gradient-to-r from-[#113566] to-[#4aa1a4] h-1 group-hover:h-2 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#113566] mb-6">
            Prêt à Commencer Votre Voyage d'Apprentissage ?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Rejoignez des milliers d'élèves qui ont déjà transformé leur manière d'apprendre avec EduConnect
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#4aa1a4] text-white px-8 py-4 rounded-lg font-bold hover:bg-cyan-600 transition duration-300 transform hover:scale-105 shadow-lg">
              Essayer Gratuitement
            </button>
            <button className="border-2 border-[#113566] text-[#113566] px-8 py-4 rounded-lg font-bold hover:bg-[#113566] hover:text-white transition duration-300 transform hover:scale-105">
              Voir les Tarifs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;