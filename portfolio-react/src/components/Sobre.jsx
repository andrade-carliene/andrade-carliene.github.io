import foto from "../assets/foto_perfil.jpg"

function Sobre() {

  function scrollParaProjetos() {
    document.getElementById("projetos").scrollIntoView({
      behavior: "smooth"
    })
  }

  return (
    <section id="sobre">
      <h2>Sobre mim</h2>

      <img src={foto} alt="Minha foto" className="foto" />

      <p>
        Me chamo Carliene Andrade, sou estudante de programação web e empreendedora na área de moda fitness e praia.
      </p>

      <p>
        Sou criadora da marca LCA Beach e estou em constante evolução na área de tecnologia.
      </p>

      <div className="links">
        <a href="#">Meu GitHub</a>
      </div>

      <button onClick={scrollParaProjetos}>
        Ver Projetos
      </button>
    </section>
  )
}

export default Sobre