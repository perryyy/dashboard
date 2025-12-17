// src/components/MonthlySalesLineChart.tsx
import { lazy, Suspense } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { useTranslation } from 'react-i18next';

// 懶加載圖表組件（Chart.js 只在需要時才下載）
const LazyLineChart = lazy(() => import('./LazyLineChartContent'));

const MonthlySalesLineChart = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 3,
        p: 3,
        height: { xs: 380, md: 440 }, // 增加一點高度讓 Skeleton 更自然
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 1,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 標題立即顯示（提升 FCP 感知） */}
      <Typography variant="h6" mb={3} color="text.primary">
        {t('Monthly Sales')} ({t('Expected vs Actual')})
      </Typography>

      {/* 圖表區域：懶加載 + Skeleton 佔位 */}
      <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
        <Suspense
          fallback={
            <Skeleton
              variant="rectangular"
              width="100%"
              height="100%"
              sx={{ borderRadius: 2, bgcolor: 'action.hover' }}
            />
          }
        >
          <LazyLineChart />
        </Suspense>
      </Box>
    </Box>
  );
};

export default MonthlySalesLineChart;
