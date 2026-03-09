import { Link } from "react-router-dom"
import styles from './NavBar.module.css'
import Container from "./Container"
import Logo from '../Img/favicon_mo/favicon-32x32.png'

function NavBar() {
    return (
        <nav className={styles.navbar}>
            <Container>
                <Link to="/"><img src={Logo} alt="Logo" style={{ borderRadius: '50%', width: '80px', height: '80px' }} /></Link>
                <ul className={styles.list}>
                    <li className={styles.item}><Link to="/">Home</Link></li>
                    <li className={styles.item}><Link to="/projetos">Projetos</Link></li>
                    <li className={styles.item}><Link to="/contato">Contato</Link></li>
                    <li className={styles.item}><Link to="/empresa">Empresa</Link></li>
                </ul>
            </Container>
        </nav>
    )
}

export default NavBar