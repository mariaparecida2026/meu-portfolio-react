import imgProjeto from '../assets/projeto.png'

const projetosData = [
  {
    id: 1,
    titulo: 'Meu Portfólio',
    imagem: imgProjeto,
    url: 'https://github.com/mariaparecida2026/meu-portfolio'
  },
  {
    id: 2,
    titulo: 'Meu Portfólio React',
    desc: 'Estiloso e Moderno.',
    imagem: imgProjeto,
    url: 'https://github.com/mariaparecida2026/meu-portfolio-react'
  }
];

const Projects = () => {
  return (
    <section id="projetos">
      <div className="cabecalho-secao">
        <h2>Projetos em Destaque</h2>
        <span className="linha"></span>
      </div>
      
      <div className="grade-projetos" id="lista-projetos">
        {projetosData.map((projeto) => (
          <article key={projeto.id} className="cartao-projeto">
            <img src={projeto.imagem} alt={projeto.titulo} className="capa-projeto" />
            <div className="info-projeto">
              <h3>{projeto.titulo}</h3>
              <a href={projeto.url} className="link-projeto">Explorar no GitHub →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
