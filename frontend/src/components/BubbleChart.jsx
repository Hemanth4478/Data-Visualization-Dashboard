import {
    Chart as ChartJS,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Bubble } from "react-chartjs-2";

ChartJS.register(
    LinearScale,
    PointElement,
    Tooltip,
    Legend
);

function BubbleChart({ data }) {

    const bubbleData = data
        .filter(item =>
            item.intensity != null &&
            item.likelihood != null &&
            item.relevance != null
        )
        .slice(0, 50)
        .map(item => ({

            x: item.intensity,
            y: item.likelihood,
            r: item.relevance

        }));

    const chartData = {

        datasets: [

            {
                label: "Bubble",
                data: bubbleData,
                backgroundColor: "rgba(255,99,132,0.5)"

            }

        ]

    };
    return <Bubble data={chartData} />;
}

export default BubbleChart;