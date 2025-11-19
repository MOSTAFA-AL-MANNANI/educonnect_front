import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Message envoyé avec succès!');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#113566] to-[#4aa1a4] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in-up">
            Contactez-Nous
          </h1>
          <p className="text-xl md:text-2xl max-w-4xl mx-auto text-gray-200">
            Nous sommes là pour répondre à toutes vos questions
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-[#113566] mb-6">
                Envoyez-nous un Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
                      Nom Complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4aa1a4] focus:border-transparent transition duration-300"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4aa1a4] focus:border-transparent transition duration-300"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="subject">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4aa1a4] focus:border-transparent transition duration-300"
                    placeholder="Sujet de votre message"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2" htmlFor="message">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4aa1a4] focus:border-transparent transition duration-300 resize-none"
                    placeholder="Votre message..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#4aa1a4] text-white py-4 rounded-lg font-bold hover:bg-cyan-600 transition duration-300 transform hover:scale-105 shadow-lg"
                >
                  Envoyer le Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#113566] mb-6">
                  Informations de Contact
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Notre équipe est disponible pour vous accompagner dans votre parcours éducatif. 
                  N'hésitez pas à nous contacter pour toute question.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: "📧",
                    title: "Email",
                    content: "contact@educonnect.ma",
                    link: "mailto:contact@educonnect.ma"
                  },
                  {
                    icon: "📞",
                    title: "Téléphone",
                    content: "+212 5 20 123 456",
                    link: "tel:+212520123456"
                  },
                  {
                    icon: "📍",
                    title: "Adresse",
                    content: "Casablanca, Maroc",
                    link: "#"
                  },
                  {
                    icon: "🕒",
                    title: "Horaires",
                    content: "Lun - Ven: 8h00 - 20h00",
                    link: "#"
                  }
                ].map((info, index) => (
                  <div 
                    key={index}
                    className="flex items-start p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
                  >
                    <div className="text-3xl mr-4 text-[#4aa1a4]">{info.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-[#113566] mb-2">{info.title}</h3>
                      <a 
                        href={info.link} 
                        className="text-lg text-gray-600 hover:text-[#4aa1a4] transition duration-300"
                      >
                        {info.content}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold text-[#113566] mb-4">Suivez-nous</h3>
                <div className="flex space-x-4">
                  {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social, index) => (
                    <a 
                      key={index}
                      href="#" 
                      className="w-12 h-12 bg-[#4aa1a4] text-white rounded-full flex items-center justify-center hover:bg-cyan-600 transition duration-300 transform hover:scale-110"
                    >
                      {social[0]}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;