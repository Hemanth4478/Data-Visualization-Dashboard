import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

function BarChart({ data }) {

    const countryCount = {};

    data.forEach((item) => {

        if (item.country) {

            countryCount[item.country] =
                (countryCount[item.country] || 0) + 1;
        }

    });

    const chartData = {
        labels: Object.keys(countryCount),

        datasets: [

            {
                label: "Countries",
                data: Object.values(countryCount),
                backgroundColor: "rgba(54,162,235,0.6)",
            },

        ],

    };

    return <Bar data={chartData} />;
}

export default BarChart;