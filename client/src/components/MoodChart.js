// src/components/MoodChart.js — Line chart for mood history
import React from 'react';
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

export default function MoodChart({ entries }) {
  if (!entries || entries.length === 0) {
    return (
      <div className="text-center py-4 text-muted">
        <i className="bi bi-bar-chart" style={{ fontSize: '2rem' }}></i>
        <p className="mt-2">No mood data yet. Start tracking!</p>
      </div>
    );
  }

  // Reverse to show oldest → newest on the chart
  const reversed = [...entries].reverse();

  const labels = reversed.map((e) =>
    new Date(e.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
  );

  const data = {
    labels,
    datasets: [
      {
        label: 'Mood Score (1–5)',
        data:  reversed.map((e) => e.mood),
        fill:  true,
        borderColor:     '#0f766e',
        backgroundColor: 'rgba(15, 118, 110, 0.12)',
        pointBackgroundColor: '#0f766e',
        pointRadius:    5,
        pointHoverRadius: 7,
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const emojis = ['', '😢', '😕', '😐', '😊', '😄'];
            return ` Mood: ${ctx.raw} ${emojis[ctx.raw] || ''}`;
          },
        },
      },
    },
    scales: {
      y: {
        min: 1,
        max: 5,
        ticks: {
          stepSize: 1,
          callback: (v) => ['', '😢', '😕', '😐', '😊', '😄'][v] || v,
        },
        grid: { color: 'rgba(100,116,139,0.1)' },
      },
      x: {
        grid: { color: 'rgba(100,116,139,0.1)' },
      },
    },
  };

  return (
    <div style={{ maxHeight: '300px' }}>
      <Line data={data} options={options} />
    </div>
  );
}
