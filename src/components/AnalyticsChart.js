import React from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function AnalyticsChart({ events }) {
    const data = {
        labels: events.map(e => e.name),
        datasets: [
            {
                label: "Registrations",
                data: events.map(e => e.students),
                backgroundColor: "rgba(255, 99, 132, 0.6)"
            }
        ]
    };

    return <Bar data={data} />;
}

export default AnalyticsChart;