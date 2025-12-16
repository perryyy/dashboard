import { Box, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import { Bar } from 'react-chartjs-2';
import type { ChartOptions } from 'chart.js';

const WeeklyActiveBarChart = () => {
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
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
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
        ticks: {
          color: textColor,
        },
        grid: {
          color: gridColor,
        },
      },
      y: {
        ticks: {
          color: textColor,
          callback: value => {
            if (typeof value === 'number') {
              return value.toLocaleString();
            }
            return value;
          },
        },
        grid: {
          color: gridColor,
        },
      },
    },
  } satisfies ChartOptions<'bar'>;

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
      <Typography variant="h6" mb={3} color="text.primary">
        {t('Weekly Active Users')}
      </Typography>

      <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Bar key="weekly-active" data={barData} options={options} />
      </Box>
    </Box>
  );
};

export default WeeklyActiveBarChart;
