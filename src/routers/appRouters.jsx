import { Routes, Route } from "react-router-dom"
import PagAmarillo from "../pages/color-amarillo/amarillo";
import PagRojo from "../pages/color-rojo/rojo";
import PagAzul from "../pages/color-azul/azul";

const AppRouter = () => {

    return(
        <>
            <Routes>
                <Route path= "/" element= {<PagAmarillo/>}/>
                <Route path= "/rojo" element= {<PagRojo/>}/>
                <Route path= "/azul" element= {<PagAzul/>}/>

            </Routes>
        </>
    )
}

export default AppRouter;