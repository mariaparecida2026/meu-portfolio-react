import React from 'react';

const Contact = () => {
  return (
    <section id="contato" className="cartao-contato">
      <h3>Entre em contato pelas redes sociais!</h3>
      <div className="redes-sociais">
        <a href="#" title="E-mail"><i className="fas fa-envelope"></i></a>
        <a target="_blank" rel="noreferrer" href="https://instagram.com/" title="Instagram">
            <i className="fab fa-instagram"></i>
        </a>
        <a href="#" title="LinkedIn"><i className="fab fa-linkedin"></i></a>
      </div>
    </section>
  );
};

export default Contact;