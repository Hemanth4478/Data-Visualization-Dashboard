import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

function LineChart({ data }) {

    const intensity = {};
    data.forEach((item) => {
        if (item.country && item.intensity != null) {

            intensity[item.country] =
                (intensity[item.country] || 0) + item.intensity;
        }

    });

    const chartData = {
        labels: Object.keys(intensity),
        datasets: [
            {

                label: "Intensity",
                data: Object.values(intensity),
                borderColor: "#36A2EB",
                fill: false

            }
        ]
    };

    return <Line data={chartData} />;

}

export default LineChart;