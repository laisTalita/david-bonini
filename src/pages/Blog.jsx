import Hero from '../componentes/Hero'

function Blog() {
  return (
    <main>
      <Hero
        etiqueta="BLOG"
        titulo="Blog"
        descricao="Artigos sobre lesões do esporte, prevenção e tratamento, para você entender o que sente e saber quando procurar um especialista."
        textoAuxiliar="Segunda a sábado, das 9h às 20h."
        imagem={null}
      />
    </main>
  )
}

export default Blog
