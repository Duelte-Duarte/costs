import { v4 as uuidv4 } from "uuid";
import styles from "./Projeto.module.css";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Loading from "../Layout/Loading";
import Container from "../Layout/Container";
import ProjetoForm from "../Projeto/ProjetoForm";
import ServiceForm from "../Servicos/ServiceForm";
import Mensagem from "../Layout/Mensagem";
import ServiceCard from "../Servicos/ServiceCard";

function Projeto() {
  const { id } = useParams();

  const [projeto, setProjeto] = useState({});
  const [services, setServices] = useState([]);
  const [showProjetoForm, setShowProjetoForm] = useState(false);
  const [showServiceForm, setShowServiceForm] = useState(false);
  const [message, setMessage] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    fetch(`http://localhost:5000/projetos/${id}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((resp) => resp.json())
      .then((data) => {
        // ✅ normaliza SEMPRE o projeto para evitar services undefined
        const normalized = {
          ...(data || {}),
          services: data && Array.isArray(data.services) ? data.services : [],
        };

        setProjeto(normalized);
        setServices(normalized.services);
      })
      .catch((err) => console.log(err));
  }, [id]);

  function editPost(projetoEditado) {
    setMessage("");

    if (projetoEditado.budget < projetoEditado.cost) {
      setMessage("O orçamento não pode ser menor que o custo do projeto!");
      setType("error");
      return false;
    }

    fetch(`http://localhost:5000/projetos/${projetoEditado.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projetoEditado),
    })
      .then((resp) => resp.json())
      .then((data) => {
        // ✅ normaliza também aqui (caso PATCH volte sem services)
        const normalized = {
          ...(data || {}),
          services: data && Array.isArray(data.services) ? data.services : [],
        };

        setProjeto(normalized);
        setServices(normalized.services);
        setShowProjetoForm(false);
        setMessage("Projeto atualizado!");
        setType("success");
      })
      .catch((err) => console.log(err));
  }

  function createService(projetoAtualizado) {
    // ✅ garante array (mesmo se vier undefined do ServiceForm)
    projetoAtualizado.services = Array.isArray(projetoAtualizado.services)
      ? projetoAtualizado.services
      : [];

    const lastService =
      projetoAtualizado.services[projetoAtualizado.services.length - 1];

    // segurança extra: se não tiver lastService, nem continua
    if (!lastService) {
      setMessage("Nenhum serviço foi enviado. Preencha o formulário.");
      setType("error");
      return false;
    }

    lastService.id = uuidv4();

    const lastServiceCost = Number(lastService.cost) || 0;
    const currentCost = Number(projetoAtualizado.cost) || 0;
    const budget = Number(projetoAtualizado.budget) || 0;

    const newCost = currentCost + lastServiceCost;

    if (newCost > budget) {
      setMessage("Orçamento ultrapassado, verifique o valor do serviço");
      setType("error");
      projetoAtualizado.services.pop();
      return false;
    }

    projetoAtualizado.cost = newCost;

    fetch(`http://localhost:5000/projetos/${projetoAtualizado.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projetoAtualizado),
    })
      .then((resp) => resp.json())
      .then((data) => {
        // ✅ normaliza retorno
        const normalized = {
          ...(data || {}),
          services: data && Array.isArray(data.services) ? data.services : [],
        };

        setProjeto(normalized);
        setServices(normalized.services);
        setMessage("Projeto atualizado!");
        setType("success");
        setShowServiceForm(false);
      })
      .catch((err) => console.log(err));
  }

  function removeService(id, cost) {
    const servicesUpdated = projeto.services.filter(
      (service) => service.id !== id,
    );
    const projetoAtualizado = projeto;
    projetoAtualizado.services = servicesUpdated;
    projetoAtualizado.cost = parseFloat(projetoAtualizado.cost) - parseFloat(cost);

    fetch(`http://localhost:5000/projetos/${projetoAtualizado.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(projetoAtualizado),
    })
      .then((resp) => resp.json())
      .then((data) => {
        setProjeto(projetoAtualizado)
        setServices(servicesUpdated)
        setMessage('Serviço removido com sucesso!')
      })
      .catch((err) => console.log(err));
  }

  return (
    <>
      {projeto?.name ? (
        <div className={styles.projeto_detalhes}>
          <Container customClass="column">
            {message && <Mensagem type={type} msg={message} />}

            <div className={styles.detalhes_container}>
              <h1>Projeto: {projeto.name}</h1>

              <button
                className={styles.btn}
                onClick={() => setShowProjetoForm(!showProjetoForm)}
              >
                {!showProjetoForm ? "Editar projeto" : "Fechar"}
              </button>

              {!showProjetoForm ? (
                <div className={styles.info}>
                  <p>
                    <span>Categoria: </span>{" "}
                    {projeto?.category?.name || "Sem categoria"}
                  </p>
                  <p>
                    <span>Total de orçamento: </span> R$ {projeto.budget}
                  </p>
                  <p>
                    <span>Total utilizado: </span> R$ {projeto.cost}
                  </p>
                </div>
              ) : (
                <div className={styles.info}>
                  <ProjetoForm
                    handleSubmit={editPost}
                    btnText="Concluir Edição"
                    projetoData={projeto}
                  />
                </div>
              )}
            </div>

            <div className={styles.service_form_container}>
              <h2>Adicione um serviço:</h2>

              <button
                className={styles.btn}
                onClick={() => setShowServiceForm(!showServiceForm)}
              >
                {!showServiceForm ? "Adicionar serviço" : "Fechar"}
              </button>

              <div className={styles.info}>
                {showServiceForm && (
                  <ServiceForm
                    handleSubmit={createService}
                    btnText="Adicionar Serviço"
                    projetoData={projeto} // ✅ agora sempre tem services:[]
                  />
                )}
              </div>
            </div>

            <h2>Serviços</h2>

            <Container customClass="start">
              {services.length > 0 ? (
                services.map((service) => (
                  <ServiceCard
                    id={service.id}
                    name={service.name}
                    cost={service.cost}
                    description={service.description}
                    key={service.id}
                    handleRemove={removeService}
                  />
                ))
              ) : (
                <p>Não há serviços cadastrados.</p>
              )}
            </Container>
          </Container>
        </div>
      ) : (
        <Loading />
      )}
    </>
  );
}

export default Projeto;
