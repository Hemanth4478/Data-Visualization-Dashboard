import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

function PieChart({ data }) {

    const sectorCount = {};

    data.forEach((item) => {
        if (item.sector) {
            sectorCount[item.sector] =
                (sectorCount[item.sector] || 0) + 1;

        }

    });

    const chartData = {

        labels: Object.keys(sectorCount),
        datasets: [
            {
                data: Object.values(sectorCount),

                backgroundColor: [

                    "#36A2EB",
                    "#FF6384",
                    "#FFCE56",
                    "#4BC0C0",
                    "#9966FF",
                    "#FF9F40"
                ]
            }
        ]
    };

    return <Pie data={chartData} />;

}

export default PieChart;