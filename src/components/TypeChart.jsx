import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

export default function TypeChart({ labels, values }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const chart = new Chart(canvasRef.current, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Jumlah Pokémon',
            data: values,
            backgroundColor: '#3B82F6',
            hoverBackgroundColor: '#60A5FA',
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            titleColor: '#F8FAFC',
            bodyColor: '#E2E8F0',
            borderColor: 'rgba(255, 255, 255, 0.15)',
            borderWidth: 1,
          },
        },
        scales: {
          x: {
            ticks: { color: '#CBD5E1' },
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
          },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#CBD5E1' },
            grid: { color: 'rgba(255, 255, 255, 0.08)' },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [labels, values])

  return (
    <div className="relative h-72">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Grafik batang distribusi Pokémon berdasarkan tipe utama"
      />
    </div>
  )
}
