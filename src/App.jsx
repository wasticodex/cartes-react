function Carte({ nom, role, avatar }) {
    return (
        <div className="carte">
            <div className="avatar">{avatar}</div>
            <div className="infos">
                <p className="nom">{nom}</p>
                <p className="role">{role}</p>
            </div>
            <button>Contacter</button>
        </div>
    )
}

function App() {
    const profils = [
        { id: 1, nom: "Matthieu PIRON", role: "Développeur web", avatar: "MP" },
        { id: 2, nom: "Sophie MARTIN", role: "Designer", avatar: "SM" },
        { id: 3, nom: "Lucas BERNARD", role: "Dev backend", avatar: "LB" }
    ]

    return (
        <div>
            <h1>Mes cartes de profil</h1>
            {profils.map(profil => (
                <Carte
                    key={profil.id}
                    nom={profil.nom}
                    role={profil.role}
                    avatar={profil.avatar}
                />
            ))}
        </div>
    )
}

export default App