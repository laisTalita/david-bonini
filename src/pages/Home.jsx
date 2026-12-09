import Hero from '../componentes/Hero'
import david from '../assets/dr-david.png'

function Home() {
  return (
    <main>
      <Hero
        etiqueta="ORTOPEDIA E TRAUMA DO ESPORTE"
        titulo="Volte ao esporte com segurança."
        descricao="Prevenção, tratamento e retorno ao esporte para atletas profissionais, amadores e para quem sente dor nas articulações."
       
        textoAuxiliar={
          <>
            Segunda a sábado, das 9h às 20h.
          </>
        }
        textoNormal={  
          <>     <strong>Já atuou como médico</strong> do time feminino do RedBull Bragantino e do Cuiabá Esporte Clube. Mais de 500 pacientes atendidos.</>
        }
        imagem={ david}
        linha
      />
    </main>
  )
}

export default Home