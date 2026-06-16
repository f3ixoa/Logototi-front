import Header from "../components/Header"
import Sidebar from "../components/Sidebar"


function Patients(){
    return(
        <>
        <div className="layout">
        <Sidebar/>
        
        <div className="main">
            <Header/>
            <div className="familylist">
                <h1>Список семей и детей</h1>
                <p>Управление речевыми картами и прогрессом</p>
                
            </div>
        </div>
        </div>
        </>
    )
}
export default Patients