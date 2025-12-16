import {
  Backdrop,
  Box,
  Card,
  CardContent,
  CircularProgress,
} from '@mui/material';
import { Grid } from '@mui/material';
import DeviceTable from '../components/DeviceTable';
import { useTabs } from '../context/TabsContext';
import { useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

const DevicePage = () => {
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
        sx={{
          bgcolor: 'background.default',
          minHeight: '100%',
          width: '100%',
        }}
      >
        <Box
          sx={{
            px: { xs: 3, sm: 4, md: 6, lg: 8 },
            py: { xs: 4, md: 6 },
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <Card
                sx={{
                  bgcolor: 'background.paper',
                  borderRadius: 3,
                  boxShadow: 2,
                  overflow: 'hidden',
                }}
              >
                <CardContent sx={{ p: 0, '&:last-child': { pb: 0 } }}>
                  <DeviceTable />
                </CardContent>
              </Card>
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

export default DevicePage;
