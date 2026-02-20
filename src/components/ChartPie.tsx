import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ChartPie() {
  const data = {
    labels: ["Rent", "Shopping", "Food", "Utilities"],
    datasets: [
      {
        data: [1200, 800, 600, 400],
        backgroundColor: ["#FF6A00", "#7B2FF7", "#FFD700", "#00BFFF"],
      },
    ],
  };

  return <Pie data={data} />;
}