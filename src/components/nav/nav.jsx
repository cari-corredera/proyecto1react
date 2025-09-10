import style from "./Nav.module.css"
import { NavLink } from "react-router-dom" // esto es especifico para la barra de navegación

const Nav = () => {
    return(

        <nav className= { style.contenedorNav}>
            <NavLink to= {"/"}> Amarillo </NavLink>
            <NavLink to= {"/rojo"}> Rojo </NavLink>
            <NavLink to= {"/azul"}> Azul </NavLink>
        </nav>

    )
}

export default Nav;
// Importo el componente Nav al componente de header.jsx