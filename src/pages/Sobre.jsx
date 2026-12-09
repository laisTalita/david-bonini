import Hero from '../componentes/Hero'
import david from '../assets/sobre-nos.png'


function Sobre() {
  return (
    <main>
      <Hero
        etiqueta="SOBRE"
        titulo="Dr. David Bonini"
        descricao="Ortopedista e traumatologista do esporte. Cuida de atletas profissionais, amadores e de quem sente dor nas articulações, da prevenção ao retorno ao esporte."
       
        textoAuxiliar="Segunda a sábado, das 9h às 20h."
        imagem={ david}
        
      />
    </main>
  )
}

export default Sobre