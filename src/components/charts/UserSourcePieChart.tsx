// src/components/UserSourcePieChart.tsx
import { lazy, Suspense } from 'react';
import { Box, Typography, Skeleton } from '@mui/material';
import { Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

const LazyPieChartContent = lazy(() => import('./UserSourcePieChartContent'));

const UserSourcePieChart = () => {
  const { t } = useTranslation();

  return (
    <Grid size={{ xs: 12, md: 6 }}>
      <Box
        sx={{
          bgcolor: 'background.paper',
          borderRadius: 3,
          p: 3,
          height: { xs: 380, md: 440 },
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: 1,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography variant="h6" mb={3} color="text.primary">
          {t('User Access Sources')}
        </Typography>

        <Box sx={{ flex: 1, minHeight: 0, position: 'relative' }}>
          <Suspense
            fallback={
              <Skeleton
                variant="rectangular"
                width="100%"
                height="100%"
                sx={{ borderRadius: 2 }}
              />
            }
          >
            <LazyPieChartContent />
          </Suspense>
        </Box>
      </Box>
    </Grid>
  );
};

export default UserSourcePieChart;
