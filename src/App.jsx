import { useState, useEffect } from 'react'

function Carte({ nom, role, avatar }) {
    const [contacte, setContacte] = useState(false)

    return (
        <div className="carte" style={{ backgroundColor: contacte ? "lightblue" : "white" }}>
            <div className="avatar">{avatar}</div>
            <div className="infos">
                <p className="nom">{nom}</p>
                <p className="role">{role}</p>
            </div>
            <button onClick={() => setContacte(!contacte)}>
                {contacte ? "✅ Message envoyé !" : "Contacter"}
            </button>
        </div>
    )
}

function App() {
    const [profils, setProfils] = useState([])

    useEffect(() => {
        async function charger() {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await response.json()
            setProfils(data)
        }
        charger()
    }, [])

    return (
        <div>
            <h1>Mes cartes de profil</h1>
            {profils.map(profil => (
                <Carte
                    key={profil.id}
                    nom={profil.name}
                    role={profil.email}
                    avatar={profil.name.split(' ').map(m => m[0]).join('')}
                />
            ))}
        </div>
    )
}

export default App