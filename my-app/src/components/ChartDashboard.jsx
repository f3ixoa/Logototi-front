import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function ChartDashboard(){
    const data={
        labels:["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл","Авг","Сен","Окт","Дек"],
        datasets:[{
            label:"Методология",
            data:[25,38,52,70,95,120,150,180,220,260,300,340],
            borderColor: "#0F6B4B",
            backgroundColor: "rgba(15,107,75,0.1)",
            tension: 0.4,
            borderWidth: 4,
            },
            {
            label: "Дети",
            data: [420,590,510,670, 600,760,850,940,1030,1110,1170,1210,1240],
            borderColor: "#4CAF50",
            backgroundColor: "rgba(76,175,80,0.1)",
            tension: 0.4,
            borderWidth: 4,
            }
        ]
    };
   
    return(
        <div className="chart-conteiner">
            <h3>Загруженная методология и детей</h3>
            <div className="chart-wrapper">
                <Line data={data} />
            </div>
        </div>
    )
    
}
export default ChartDashboard