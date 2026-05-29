export default function GmodForumPortal() {
  const categories = [
    {
      title: "📢 Administration",
      topics: ["Annonces", "Règlement", "Mises à jour"],
    },
    {
      title: "💬 Communauté",
      topics: ["Discussions", "Suggestions", "Médias"],
    },
    {
      title: "🛠 Support",
      topics: ["Débannissement", "Remboursement", "Tickets"],
    },
  ];

  const tickets = [
    {
      title: "Demande de remboursement",
      status: "En attente",
    },
    {
      title: "Débannissement DarkRP",
      status: "Accepté",
    },
  ];

  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* Navbar */}
      <nav className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-black text-orange-400">
            GMod Community
          </h1>

          <div className="flex gap-3">
            <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl transition">
              Forum
            </button>
            <button className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl transition">
              Tickets
            </button>
            <button className="bg-orange-500 hover:bg-orange-400 px-4 py-2 rounded-xl font-semibold transition">
              Connexion Steam
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-blue-500/10" />

        <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-6xl font-black leading-tight">
              Bienvenue sur le portail
              <span className="text-orange-400"> Garry's Mod</span>
            </h2>

            <p className="mt-6 text-zinc-300 text-lg leading-relaxed">
              Discute avec la communauté, ouvre des tickets, fais des
              demandes de remboursement, contacte le staff et consulte les
              règlements du serveur.
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-orange-500 hover:bg-orange-400 px-6 py-3 rounded-2xl font-bold transition">
                Rejoindre le serveur
              </button>

              <button className="bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-2xl transition">
                Rejoindre Discord
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h3 className="text-zinc-400 text-sm">Joueurs connectés</h3>
          <p className="text-4xl font-black mt-2">128</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h3 className="text-zinc-400 text-sm">Tickets ouverts</h3>
          <p className="text-4xl font-black mt-2">14</p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
          <h3 className="text-zinc-400 text-sm">Membres forum</h3>
          <p className="text-4xl font-black mt-2">2 541</p>
        </div>
      </section>

      {/* Forum Categories */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-black">Forum</h2>
          <button className="bg-orange-500 hover:bg-orange-400 px-5 py-3 rounded-2xl font-semibold transition">
            Créer un sujet
          </button>
        </div>

        <div className="grid gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
            >
              <h3 className="text-2xl font-bold mb-4 text-orange-400">
                {category.title}
              </h3>

              <div className="grid md:grid-cols-3 gap-4">
                {category.topics.map((topic, topicIndex) => (
                  <div
                    key={topicIndex}
                    className="bg-zinc-800 hover:bg-zinc-700 transition rounded-2xl p-5 cursor-pointer"
                  >
                    <h4 className="font-semibold text-lg">{topic}</h4>
                    <p className="text-sm text-zinc-400 mt-2">
                      Clique pour accéder à cette section.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tickets */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-4xl font-black">Système de tickets</h2>

          <button className="bg-blue-500 hover:bg-blue-400 px-5 py-3 rounded-2xl font-semibold transition">
            Ouvrir un ticket
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {tickets.map((ticket, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{ticket.title}</h3>

                <span className="bg-orange-500/20 text-orange-300 px-4 py-2 rounded-xl text-sm">
                  {ticket.status}
                </span>
              </div>

              <p className="text-zinc-400 mt-4">
                Ticket administrable depuis le panel staff.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Admin Panel Preview */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-3xl p-8">
          <h2 className="text-4xl font-black mb-6">
            Panel Administration
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              "Modifier bannière",
              "Gérer tickets",
              "Modifier règlement",
              "Créer catégories",
              "Gérer utilisateurs",
              "Ajouter news",
              "Modifier couleurs",
              "Voir logs",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 hover:border-orange-500 transition"
              >
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-orange-400">
              GMod Community
            </h3>
            <p className="text-zinc-400 text-sm">
              Portail communautaire Garry's Mod moderne.
            </p>
          </div>

          <div className="flex gap-4 text-sm text-zinc-400">
            <button>Règlement</button>
            <button>Support</button>
            <button>Discord</button>
          </div>
        </div>
      </footer>
    </div>
  );
}