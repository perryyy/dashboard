import { useState, useEffect } from 'react';
import { Box, CircularProgress, Backdrop, Grid } from '@mui/material';
import { useTabs } from '../context/TabsContext';
import { useLocation } from 'react-router-dom';

import StatCardsSection from '../components/StatCardsSection';
import UserSourcePieChart from '../components/UserSourcePieChart';
import WeeklyActiveBarChart from '../components/WeeklyActiveBarChart';
import MonthlySalesLineChart from '../components/MonthlySalesLineChart';

const DashboardPage = () => {
  const { refreshKey } = useTabs();
  const { pathname } = useLocation();

  const currentRefreshCount = refreshKey[pathname] || 0;
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [currentRefreshCount]);

  return (
    <>
      <Box
        sx={{ bgcolor: 'background.default', minHeight: '100%', width: '100%' }}
      >
        <Box sx={{ px: 1, py: 1 }}>
          {/* Statistics card area */}
          <StatCardsSection />
          {/* chart area */}
          <Grid container spacing={1} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <UserSourcePieChart />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <WeeklyActiveBarChart />
            </Grid>
            <Grid size={12}>
              <MonthlySalesLineChart />
            </Grid>
          </Grid>
        </Box>
      </Box>

      {/* Refresh loading animation */}
      <Backdrop
        sx={{
          color: '#fff',
          zIndex: theme => theme.zIndex.drawer + 1,
          bgcolor: 'rgba(0, 0, 0, 0.6)',
        }}
        open={loading}
      >
        <CircularProgress color="inherit" size={60} thickness={4} />
      </Backdrop>
    </>
  );
};

export default DashboardPage;
