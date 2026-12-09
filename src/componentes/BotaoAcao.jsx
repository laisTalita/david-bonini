import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'

function BotaoAcao({
  texto = 'Agendar pelo WhatsApp',
  link = 'https://wa.me/5511912345678',
  icone = faWhatsapp,
  novaAba = true,
  className = ''
}) {
  const Icone = icone

  return (
    <a
      href={link}
      className={`agendarWhats ${className}`}
      target={novaAba ? '_blank' : undefined}
      rel={novaAba ? 'noopener noreferrer' : undefined}
    >
      {React.isValidElement(icone)
        ? icone
        : icone && <FontAwesomeIcon icon={icone} size="lg" />
      }
      {texto && <span>{texto}</span>}
    </a>
  )
}

export default BotaoAcao
