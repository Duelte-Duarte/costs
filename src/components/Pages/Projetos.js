import { useLocation } from "react-router-dom"
import { useState, useEffect, use } from "react"
import Mensagem from "../Layout/Mensagem"
import LinkButton from "../Layout/LinkButton"
import Container from "../Layout/Container"
import styles from "./Projetos.module.css"
import ProjetoCard from "../Projeto/ProjetoCard"
import Loading from "../Layout/Loading"

function Projetos() {

    const [projeto, setProjeto] = useState([])
    const [removeLoading, setRemoveLoading] = useState(false)
    const [projetoMessage, SetProjetoMessage] = useState('')

    const location = useLocation()
    let message = ''
    if (location.state) {
        message = location.state.message
    }

    useEffect(
        () => {
            setTimeout(
                () => {
                    fetch(
                        'http://localhost:5000/projetos', {
                        method: 'GET',
                        headers: { 'Content-Type': 'application/json' },
                    }
                    ).then(resp => resp.json())
                        .then(data => {
                            setProjeto(data)
                            setRemoveLoading(true)
                        }).catch(err => console.log(err))
                }, 1500
            )
        }, []
    )

    function removeProjeto (id){
        fetch(`http://localhost:5000/projetos/${id}`, {
            method: 'DELETE',
            headers: {'Contente-Type': 'application/json'},
        }).then(resp => resp.json())
        .then((data) => {
            setProjeto(projeto.filter((projeto) => projeto.id !== id))
            SetProjetoMessage('Projeto removido com sucesso!')
        }).catch(err => console.log(err))
    }

    return (
        <div className={styles.projeto_container}>
            <div className={styles.titlo_container}>
                <h1>Meus Projetos</h1>
                <LinkButton to="/novoprojeto" text="Criar projeto" />
            </div>
            {message && <Mensagem type='success' msg={message} />}
            {projetoMessage && <Mensagem type='success' msg={projetoMessage} />}

            <Container customClass="start">
                {projeto.length > 0 && projeto.map((projeto) => <ProjetoCard id={projeto.id} name={projeto.name} budget={projeto.budget} category={projeto.category.name} key={projeto.id} handleRemove={removeProjeto} />)}
                {!removeLoading && <Loading />}
                {removeLoading && projeto.length === 0 && ( <p>Não há projetos cadastrados!</p>)}
            </Container>
        </div>
    )
}

export default Projetos