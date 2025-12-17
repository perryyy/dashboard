// src/components/LazyBarChartContent.tsx
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Bar } from 'react-chartjs-2';
import type { ChartOptions } from 'chart.js';

const LazyBarChartContent = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const textColor = isDark ? 'rgba(255, 255, 255, 0.8)' : 'rgba(0, 0, 0, 0.8)';
  const gridColor = isDark
    ? 'rgba(255, 255, 255, 0.12)'
    : 'rgba(0, 0, 0, 0.12)';

  const barData = {
    labels: [
      t('Monday'),
      t('Tuesday'),
      t('Wednesday'),
      t('Thursday'),
      t('Friday'),
      t('Saturday'),
      t('Sunday'),
    ],
    datasets: [
      {
        label: t('Active Users'),
        data: [12000, 32000, 28000, 25000, 22000, 15000, 8000],
        backgroundColor: '#8884d8',
        borderRadius: 6,
        borderSkipped: false,
        maxBarThickness: 60,
      },
    ],
  };

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 }, // 首次渲染關閉動畫，加快顯示
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: theme.palette.background.paper,
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        callbacks: {
          label: (context: any) =>
            `${context.dataset.label}: ${context.parsed.y.toLocaleString()}`,
        },
      },
    },
    scales: {
      x: {
        ticks: { color: textColor },
        grid: { color: gridColor },
      },
      y: {
        ticks: {
          color: textColor,
          callback: value => {
            if (typeof value === 'number') return value.toLocaleString();
            return value;
          },
        },
        grid: { color: gridColor },
      },
    },
  };

  return <Bar key="weekly-active-bar-chart" data={barData} options={options} />;
};

export default LazyBarChartContent;
