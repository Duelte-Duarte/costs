import styles from './Home.module.css'
import porco from '../Img/porco.png'
import LinkButton from '../Layout/LinkButton'

function Home(){
    return (
        <section className={styles.home_container}>
            <h1>Bem-vindo ao <span>Costs</span></h1>
            <p>Comece a gerenciar seus projetos agora mesmo!</p>
            <LinkButton to="/novoprojeto" text="Criar projeto" />
            <img src={porco} alt='cofre' />
        </section>
    )
}

export default Home