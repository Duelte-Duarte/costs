import { useNavigate } from 'react-router-dom'
import ProjetoForm from '../Projeto/ProjetoForm'
import styles from './NovoProjeto.module.css'

function NovoProjeto() {

  const navigate = useNavigate()

  function createPost(projeto) {
    projeto.cost = 0
    projeto.servicos = []

    fetch('http://localhost:5000/projetos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(projeto),
    })
      .then((resp) => resp.json())
      .then((data) => {
        console.log(data)
        navigate('/projetos', {
          state: { message: 'Projeto salvo com sucesso!' },
        })
      })
      .catch((err) => console.log(err))
  }

  return (
    <div className={styles.novoprojeto_container}>
      <h1>Criar Projeto</h1>
      <p>Crie seu projeto para depois adicionar serviços</p>
      <ProjetoForm handleSubmit={createPost} btnText="Criar projeto" />
    </div>
  )
}

export default NovoProjeto
