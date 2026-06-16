function StateCard({title,value,icon}){
    return(
        <div className="card">
            <div className="cardheader">
                <div className="title">{title}</div>
                <img src={icon} alt="icon" />
            </div>
            <h2 className="value">{value}</h2>
        </div>
    )
}
export default StateCard