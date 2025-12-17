// src/components/LazyLineChartContent.tsx
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Line } from 'react-chartjs-2';

const LazyLineChartContent = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const textColor = isDark ? 'rgb(255, 255, 255, 0.8)' : 'rgb(0, 0, 0, 0.8)';
  const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
  const tooltipBg = isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)';

  const lineData = {
    labels: [
      t('Jan'),
      t('Feb'),
      t('Mar'),
      t('Apr'),
      t('May'),
      t('Jun'),
      t('Jul'),
      t('Aug'),
      t('Sep'),
      t('Oct'),
      t('Nov'),
      t('Dec'),
    ],
    datasets: [
      {
        label: t('Expected'),
        data: [100, 120, 140, 160, 180, 200, 220, 240, 220, 200, 180, 160],
        borderColor: '#8884d8',
        backgroundColor: 'rgba(136, 132, 216, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: t('Actual'),
        data: [90, 130, 150, 170, 190, 210, 230, 220, 210, 190, 170, 150],
        borderColor: '#82ca9d',
        backgroundColor: 'rgba(130, 202, 157, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 0 }, // 首次渲染關閉動畫，加快顯示
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: textColor,
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: theme.palette.divider,
        borderWidth: 1,
      },
    },
    scales: {
      x: { grid: { color: gridColor }, ticks: { color: textColor } },
      y: { grid: { color: gridColor }, ticks: { color: textColor } },
    },
  };

  return (
    <Line key="monthly-sales-line-chart" data={lineData} options={options} />
  );
};

export default LazyLineChartContent;
