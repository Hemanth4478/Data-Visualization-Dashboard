import "../styles/Charts.css";

import BarChart from "./BarChart";
import PieChart from "./PieChart";
import LineChart from "./LineChart";
import RadarChart from "./RadarChart";
import BubbleChart from "./BubbleChart";
import "../styles/Charts.css";
function Charts({ data }) {

    return (

        <div className="charts-container">

            <div className="chart">
                <BarChart data={data} />
            </div>

            <div className="chart">
                <PieChart data={data} />
            </div>

            <div className="chart">
                <LineChart data={data} />
            </div>

            <div className="chart">
                <RadarChart data={data} />
            </div>

            <div className="chart">
                <BubbleChart data={data} />
            </div>

        </div>

    );

}

export default Charts;