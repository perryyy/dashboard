// src/components/charts/UserSourcePieChartContent.tsx
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Doughnut } from 'react-chartjs-2';

const UserSourcePieChartContent = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const textColor = isDark ? 'rgb(255, 255, 255, 0.8)' : 'rgb(0, 0, 0, 0.8)';
  const tooltipBg = isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.95)';

  const pieData = {
    labels: [
      t('Direct Access'),
      t('Email Marketing'),
      t('Affiliate Ads'),
      t('Video Ads'),
      t('Search Engine'),
    ],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          '#8884d8',
          '#82ca9d',
          '#ffc658',
          '#ff8042',
          '#0088fe',
        ],
        borderWidth: 3,
        borderColor: isDark ? '#1e1e1e' : '#ffffff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: textColor, padding: 20 },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: theme.palette.divider,
        borderWidth: 1,
      },
    },
  };

  return <Doughnut key="user-source-pie" data={pieData} options={options} />;
};

export default UserSourcePieChartContent;
