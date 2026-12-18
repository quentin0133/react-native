import { useState } from "react";

// --- DONNÉES INITIALES (CRM CLIENTS) ---
const INITIAL_CLIENTS = [
  {
    id: "1",
    name: "Camille Laurent",
    company: "TechSolutions France",
    email: "camille@techsolutions.fr",
    phone: "+33 6 12 34 56 78",
    status: "Actif",
    revenue: "12 500 €",
    notes: "Contrat annuel renouvelé. Intéressée par le module mobile.",
  },
  {
    id: "2",
    name: "Lucas Moreau",
    company: "LogiExpress",
    email: "l.moreau@logiexpress.com",
    phone: "+33 6 98 76 54 32",
    status: "Prospect",
    revenue: "4 800 €",
    notes: "Devis envoyé mardi dernier. Relance prévue vendredi.",
  },
  {
    id: "3",
    name: "Élodie Bernard",
    company: "Studio Créatif",
    email: "elodie@studiocreatif.io",
    phone: "+33 7 45 67 89 10",
    status: "Actif",
    revenue: "8 200 €",
    notes: "Paiements réguliers. Besoin d’une refonte UI en Q2.",
  },
];

// Peut-être refactorer pour faire une requête à la place
const useClient = () => {
  const [clients, setClients] = useState(INITIAL_CLIENTS);

  const addClient = (newClient) => {
    setClients(c => [...c, newClient])
  }

  const removeClient = (removedClient) => {
    setClients(c => c.filter(c => c.id !== removeClient.id))
  }

  return { clients, addClient, removeClient, isLoading, errorMsg };
};

export default useClient;
