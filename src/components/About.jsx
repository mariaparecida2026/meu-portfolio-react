import imgPerfil from '../assets/perfil.jpeg'

const About = () => {
  return (
    <section id="sobre" className="cartao-apresentacao">
      <div className="foto-perfil">
        <img src={imgPerfil} alt="Maria Aparecida foto-perfil" />
      </div>
      <div className="conteudo-texto">
        <h1>Maria Aparecida Rodrigues de Moura</h1>
        <p>
          Olá, sou Maria Aparecida, estudante do curso de tecnologia em sistemas para Internet pela UAPI. <br /> 
          Buscando sempre novos desafios para a cada dia melhorar, unindo a responsabilidade com a dedicação.
        </p>
      </div>
    </section>
  );
};

export default About;