
import { Phone } from 'lucide-react'
import { useState } from 'react'
import BotaoAcao from './BotaoAcao'

function Hero({
  etiqueta,
  titulo,
  descricao,
  textoAuxiliar,
  textoNormal,
  imagem,
  linha
}) {
  const [iconAparece, setIconAparece] = useState(false)

  return (


<section className="hero">
      <div>
        <span className="etiqueta">{etiqueta}</span>
        <h1 className="titulo">{titulo}</h1>
        <p className="descricao">{descricao}</p>
        <div className="hero-botoes">
          <BotaoAcao
            texto="Agendar pelo WhatsApp"
            link="https://wa.me/5511912345678"
          />
          <div className={`hero-child-botoes ${iconAparece ? 'aberto' : ''}`}>
        
                    {iconAparece && (
                      <BotaoAcao
                        texto="Onde está doendo?"
                        link="#onde-esta-doendo"
                        icone={null}
                        novaAba={false}
                        className="agendarWhats--outline"
                      />
                    )}
                    <button
                      type="button"
                      className='agendarWhats--icone'
                      onClick={() => setIconAparece(!iconAparece)}
                      aria-label="Mostrar onde está doendo"
                      aria-expanded={iconAparece}
                    >
                      <Phone  size={28} strokeWidth={1.8} />
                    </button>
          </div>
        
        </div>
        {textoAuxiliar && (
          <p className="textoAuxiliar">{textoAuxiliar}</p>
        )}
        {linha && <hr />}
           {textoNormal && (
          <p className="textoNormal">{textoNormal}</p>
        )}
      </div>
        
        
      {imagem && <img src={imagem} alt="" />}
    </section>
          
  )
}

export default Hero
