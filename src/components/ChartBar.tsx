import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ChartBar() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Income",
        data: [5000, 6000, 5500, 7000, 6500, 7200],
        backgroundColor: "#7B2FF7",
      },
      {
        label: "Expenses",
        data: [3000, 3500, 3200, 4000, 3600, 3800],
        backgroundColor: "#FF6A00",
      },
    ],
  };

  return <Bar data={data} />;
}