
import styles from './Header.module.css'
import passoia from '../../assets/img/passoia.png'

function Header() {
    return (
        <header className={styles.header}>
<img src={passoia} alt="Titulo do passoia" ></img>    
        </header>
    )
}

export default Header

