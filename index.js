import React from "react";

// Componente SaudacaoUsuario
const SaudacaoUsuario = (props) => {
  return <h1>Olá, {props.nome}! Bem-vindo(a)!</h1>;
};

// Componente principal App
const App = () => {
  return (
    <div>
      <SaudacaoUsuario nome="Seu Nome" />
      <SaudacaoUsuario nome="Turma LPV" />
    </div>
  );
};

export default App1;

import React from "react";

// Componente ProfileCard
const ProfileCard = (props) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px", textAlign: "center" }}>
      <img src={props.imagemUrl} alt={props.nome} style={{ width: "100px", borderRadius: "50%" }} />
      <h2>{props.nome}</h2>
      <p>{props.descricao}</p>
    </div>
  );
};

// Componente principal App
const App1 = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <ProfileCard 
        nome="Alice Silva" 
        imagemUrl="https://via.placeholder.com/100" 
        descricao="Desenvolvedora frontend apaixonada por tecnologia e design."
      />
      <ProfileCard 
        nome="Carlos Mendes" 
        imagemUrl="https://via.placeholder.com/100" 
        descricao="Engenheiro de software focado em backend e segurança."
      />
    </div>
  );
};

import React from "react";

// Componente ProfileCard
const ProfileCard1 = (props) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px", textAlign: "center" }}>
      <img src={props.imagemUrl} alt={props.nome} style={{ width: "100px", borderRadius: "50%" }} />
      <h2>{props.nome}</h2>
      <p>{props.descricao}</p>
    </div>
  );
};

// Componente principal App
const App2 = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <ProfileCard 
        nome="Alice Silva" 
        imagemUrl="https://via.placeholder.com/100" 
        descricao="Desenvolvedora frontend apaixonada por tecnologia e design."
      />
      <ProfileCard 
        nome="Carlos Mendes" 
        imagemUrl="https://via.placeholder.com/100" 
        descricao="Engenheiro de software focado em backend e segurança."
      />
    </div>
  );
};

import React from "react";

// Componente Wrapper
const Wrapper = (props) => {
  return (
    <div style={{ border: "2px dashed blue", padding: "10px", margin: "10px" }}>
      {props.children}
    </div>
  );
};

// Componente ProfileCard (caso precise novamente)
const ProfileCard2 = (props) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", width: "200px", textAlign: "center" }}>
      <img src={props.imagemUrl} alt={props.nome} style={{ width: "100px", borderRadius: "50%" }} />
      <h2>{props.nome}</h2>
      <p>{props.descricao}</p>
    </div>
  );
};

// Componente principal App
const App3 = () => {
  return (
    <div>
      <Wrapper>
        <p>Texto simples dentro do wrapper.</p>
      </Wrapper>
      
      <Wrapper>
        <ProfileCard 
          nome="Alice Silva" 
          imagemUrl="https://via.placeholder.com/100" 
          descricao="Desenvolvedora frontend apaixonada por tecnologia e design."
        />
      </Wrapper>
    </div>
  );
};


