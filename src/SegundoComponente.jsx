import TercerComponente from "./TercerComponente"

function SegundoComponente(){
    return(
        <section className="seccion-cards">
            <TercerComponente/>
            <TercerComponente/>
            <TercerComponente/>
            <TercerComponente/>
            <div className="div-bottom">
                <h1>Componente Dos</h1>
            </div>
        </section>
    )
} 
export default SegundoComponente