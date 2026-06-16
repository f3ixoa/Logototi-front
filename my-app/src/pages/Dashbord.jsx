import Header from "../components/Header"
import Sidebar from "../components/Sidebar"
import StateCard from "../components/StateCard"
import Table from "../components/Table"
import logopedsIcon from "../assets/logopeds.svg"
import childrenIcon from "../assets/childicon.svg"
import parentsIcon from "../assets/parents.svg"
import ChartDashboard from "../components/ChartDashboard"

function Dashbord(){
    return(
        <>
        <div className="layout">
            <Sidebar/>
            
            <div className="main">
                <Header />
                <div className="maincontent">
                <h2 className>Добрый день, Алексей!</h2>
                <p className="subtitle">Вот краткая сводка по системе на сегодня.</p>
                <div className="stats">
                    <StateCard 
                    title="Всего логопедов" 
                    value ="142" 
                    icon={logopedsIcon}/>
                    <StateCard 
                    title="Всего родителей" 
                    value ="856" 
                    icon={parentsIcon}
                    />
                    <StateCard
                     title="Всего детей" 
                     value ="1240"
                     icon={childrenIcon} />
                </div>
                <div className="chartbox">
                    <ChartDashboard/>
                </div>
                <Table />
            </div>
            </div>
        
        </div>
        </>
    )
}
export default Dashbord