// src/components/WeeklyActiveBarChart.tsx
import { lazy, Suspense } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { useTranslation } from 'react-i18next';

// 懶加載真正圖表內容
const LazyBarChartContent = lazy(() => import('./LazyBarChartContent'));

const WeeklyActiveBarChart = () => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderRadius: 3,
        p: 3,
        height: { xs: 380, md: 440 }, // 與其他圖表統一高度
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: 1,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 標題立即顯示，提升 FCP */}
      <Typography variant="h6" mb={3} color="text.primary">
        {t('Weekly Active Users')}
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
          <LazyBarChartContent />
        </Suspense>
      </Box>
    </Box>
  );
};

export default WeeklyActiveBarChart;
