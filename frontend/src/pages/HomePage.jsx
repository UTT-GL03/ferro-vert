import { useState, useEffect } from 'react'
import TicketItem from '../components/TicketItem'

export default function HomePage() {
    const [tickets, setTickets] = useState([])

    useEffect(() => {
        async function fetchTickets() {
            const url = `http://localhost:5984/ferrovert-db/_all_docs?include_docs=true`

            try {
                const reponse = await fetch(url);
                if (!reponse.ok) {
                    throw new Error(`Statut de réponse : ${reponse.status}`);
                }

                const resultat = await reponse.json();
                setTickets(resultat.rows);
            } catch (erreur) {
                console.error(erreur.message);
            }
        }

        fetchTickets()
    }, [])

    return (
        <main>
            <ul className="tickets">
                {tickets && tickets.map((ticket, index) => (
                    <TicketItem key={index} ticket={ticket.doc} />
                ))}
            </ul>
        </main>
    )
}