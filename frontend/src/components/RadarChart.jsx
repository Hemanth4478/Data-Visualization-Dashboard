import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";

import { Radar } from "react-chartjs-2";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

function RadarChart({ data }) {
    const likelihood = {};
    data.forEach((item) => {
        if (item.country && item.likelihood != null) {
            likelihood[item.country] =
                (likelihood[item.country] || 0) + item.likelihood;

        }

    });

    const chartData = {
        labels: Object.keys(likelihood),
        datasets: [
            {

                label: "Likelihood",
                data: Object.values(likelihood),
                backgroundColor: "rgba(54,162,235,0.3)",
                borderColor: "#36A2EB"

            }

        ]

    };

    return <Radar data={chartData} />;

}

export default RadarChart;