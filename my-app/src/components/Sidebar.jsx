import { NavLink } from "react-router-dom"
function Sidebar(){
    return(
        <>
        <aside className="sidebar">
            
                <h3 className="logo"><img src="img/adminpanel.svg" alt="icon" /><span>Админ Панель</span></h3>
            <nav>
                <NavLink className="nav-item" to="/"> <img src="img/dashboardicon.svg" alt="icon" />Дашборд</NavLink>
                <NavLink className="nav-item" to="/patients"><img src="img/patientsicon.svg" alt="icon" />Пациенты</NavLink>
                <NavLink className="nav-item" to="/logopeds"><img src="img/logopedsicon.svg" alt="icon" />Логопеды</NavLink>
                <NavLink className="nav-item" to="/employees"><img src="img/employeersicon.svg" alt="icon" />Сотрудники</NavLink>
                <NavLink className="nav-item" to="/knowledgebase"><img src="img/kbicon.svg" alt="icon" />База знаний</NavLink>
                <NavLink className="nav-item" to="/settings"><img src="img/settingsicon.svg" alt="icon" />Настройки</NavLink>
                <NavLink className="nav-item" to="/tarifs"><img src="img/tarifsicon.svg" alt="icon" />Управление тарифами</NavLink>
                <NavLink className="nav-item" to="/support"><img src="img/supporticon.svg" alt="icon" />Техподдержка</NavLink>
            </nav>
            </aside>
        </>
    )
    
}
export default Sidebar