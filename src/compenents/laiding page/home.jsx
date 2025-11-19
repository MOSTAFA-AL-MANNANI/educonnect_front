import React from 'react';

const Home = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#113566] to-[#ddeded] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                La Plateforme Éducative{' '}
                <span className="text-[#4aa1a4]">Intelligente</span> du Maroc
              </h1>
              <p className="text-xl mb-8 text-gray-200">
                Transformez l'apprentissage avec nos cours en ligne interactifs, 
                exercices corrigés par IA et suivi personnalisé pour les élèves du collège et lycée.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-[#113566] px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition duration-300 transform hover:scale-105 shadow-lg">
                  Commencer Maintenant
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-[#113566] transition duration-300 transform hover:scale-105">
                  Voir la Démo
                </button>
              </div>
            </div>
            <div className="animate-float">
              <img 
                src="edu1.png" 
                alt="EduConnect Platform" 
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#113566] mb-4">
              Pourquoi Choisir EduConnect ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une solution complète qui révolutionne l'apprentissage à distance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎯",
                title: "Apprentissage Progressif",
                description: "Passez au niveau suivant seulement après maîtriser les concepts actuels"
              },
              {
                icon: "🤖",
                title: "Correction IA",
                description: "Exercices et quiz corrigés automatiquement avec intelligence artificielle"
              },
              {
                icon: "📊",
                title: "Suivi Personnalisé",
                description: "Tableau de bord détaillé avec progression en pourcentage et classement"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#113566] mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#113566] mb-4">
              Matières Scientifiques
            </h2>
            <p className="text-xl text-gray-600">
              Programme complet pour exceller dans les matières scientifiques
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Mathématiques", color: "from-blue-500 to-blue-700", icon: "∫" },
              { name: "Physique", color: "from-purple-500 to-purple-700", icon: "⚡" },
              { name: "Chimie", color: "from-green-500 to-green-700", icon: "🧪" },
              { name: "SVT", color: "from-teal-500 to-teal-700", icon: "🔬" }
            ].map((subject, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-[#113566] to-[#4aa1a4] text-white p-6 rounded-2xl text-center hover:shadow-2xl transition duration-300 transform hover:scale-105"
              >
                <div className="text-4xl mb-4">{subject.icon}</div>
                <h3 className="text-xl font-bold">{subject.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;