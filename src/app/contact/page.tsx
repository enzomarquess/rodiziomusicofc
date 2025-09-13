// Página Contato com formulário básico
import React from 'react';

const ContactPage = () => (
  <main className="main-content">
    <h1>Contato</h1>
    <form className="contact-form">
      <label htmlFor="name">Nome</label>
      <input type="text" id="name" name="name" required />

      <label htmlFor="email">Email</label>
      <input type="email" id="email" name="email" required />

      <label htmlFor="message">Mensagem</label>
      <textarea id="message" name="message" rows={4} required />

      <button type="submit" className="btn">Enviar</button>
    </form>
  </main>
);

export default ContactPage;
