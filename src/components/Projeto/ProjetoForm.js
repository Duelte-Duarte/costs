import Input from '../Form/Input'
import Select from '../Form/Select'
import SubmitButton from '../Form/SubmitButton'
import styles from './ProjetoForm.module.css'
import { useEffect, useState } from 'react'

function ProjetoForm({ handleSubmit, btnText, projetoData }) {

  const [categorias, setCategorias] = useState([])
  const [projeto, setProjeto] = useState(projetoData || {})

  useEffect(() => {
    fetch('http://localhost:5000/categorias', {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    })
      .then((resp) => resp.json())
      .then((data) => setCategorias(data))
      .catch((err) => console.log(err))
  }, [])

  function submit(e) {
    e.preventDefault()
    handleSubmit(projeto)
  }

  function handleChange(e) {
    setProjeto({
      ...projeto,
      [e.target.name]: e.target.value,
    })
  }

  function handleCategory(e) {
    setProjeto({
      ...projeto,
      category: {
        id: e.target.value,
        name: e.target.options[e.target.selectedIndex].text,
      },
    })
  }

  return (
    <form onSubmit={submit} className={styles.form}>
      <Input
        type="text"
        text="Nome do Projeto"
        name="name"
        placeholder="Insira o nome do projeto"
        handleOnChange={handleChange}
        value={projeto.name || ''}
      />

      <Input
        type="number"
        text="Orçamento do Projeto"
        name="budget"
        placeholder="Insira o orçamento total"
        handleOnChange={handleChange}
        value={projeto.budget || ''}
      />

      <Select
        name="category"
        text="Selecione a categoria"
        options={categorias}
        handleOnChange={handleCategory}
        value={projeto.category ? projeto.category.id : ''}
      />

      <SubmitButton text={btnText} />
    </form>
  )
}

export default ProjetoForm
