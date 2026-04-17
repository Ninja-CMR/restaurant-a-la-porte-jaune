/**
 * Formats a WhatsApp link with a pre-filled message
 * @param {Object} data - The form data
 * @returns {string} - The WhatsApp URL
 */
export const formatWhatsAppLink = (data) => {
    const phone = "237682438497" // Updated number for Douala, Cameroon
    const message = `Bonjour À La Porte Jaune ! Je souhaite effectuer une réservation :
- Nom : ${data.name}
- Email : ${data.email}
- Téléphone : ${data.phone}
- Date : ${data.date}
- Nombre de convives : ${data.guests}
- Message : ${data.message || 'Aucun message particulier.'}`

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}
