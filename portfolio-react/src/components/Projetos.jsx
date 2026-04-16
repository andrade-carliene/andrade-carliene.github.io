function Projetos() {

  const projetos = [
    {
      nome: "LCA Beach",
      descricao: "Marca de moda fitness e praia com peças exclusivas.",
      link: "#"
    },
    {
      nome: "Produção Fitness",
      descricao: "Confecção de conjuntos com qualidade e acabamento profissional.",
      link: "#"
    },
    {
      nome: "Projeto Acadêmico",
      descricao: "Desenvolvimento de sistemas e estudos em tecnologia.",
      link: "#"
    }
  ]

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>

      <div className="cards">
        {projetos.map((proj, index) => (
          <div className="card" key={index}>
            <h3>{proj.nome}</h3>
            <p>{proj.descricao}</p>

            <a href={proj.link} target="_blank">
              Ver projeto
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projetos