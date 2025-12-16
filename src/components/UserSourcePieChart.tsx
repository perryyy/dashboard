import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/material/styles';
import { Doughnut } from 'react-chartjs-2';

const UserSourcePieChart = () => {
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
        hoverBorderWidth: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: textColor,
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        titleColor: textColor,
        bodyColor: textColor,
        borderColor: theme.palette.divider,
        borderWidth: 1,
        callbacks: {
          label: (context: any) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce(
              (a: number, b: number) => a + b,
              0
            );
            const percentage = Math.round((value / total) * 100);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 3,
        p: 3,
        height: { xs: 240, md: 340 },
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 1,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Typography
        variant="h6"
        mb={3}
        color="text.primary"
        sx={{ flexShrink: 0 }}
      >
        {t('User Access Sources')}
      </Typography>

      <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Doughnut
          key="user-source-pie-chart"
          data={pieData}
          options={options}
        />
      </Box>
    </Box>
  );
};

export default UserSourcePieChart;
