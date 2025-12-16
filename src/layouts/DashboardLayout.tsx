import React, { Suspense, lazy } from 'react';
import { Box } from '@mui/material';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import MultiTabs from '../components/MultiTabs';
import DashboardPage from '../pages/DashboardPage';
import { useTabs } from '../context/TabsContext';
import DevicePage from '../pages/DevicePage';

type PageComponent =
  | React.ReactNode
  | React.LazyExoticComponent<React.ComponentType<any>>;

const pageComponents: Record<string, PageComponent> = {
  '/': <DashboardPage />,
  '/devices': <DevicePage />,
};

const DashboardLayout = () => {
  const { activeTab } = useTabs();

  const currentPage = pageComponents[activeTab] || <DashboardPage />;

  return (
    <Box
      display="flex"
      flexDirection="column"
      height="100vh"
      bgcolor="background.default"
    >
      <Topbar />

      <MultiTabs />

      <Box display="flex" flex={1} overflow="hidden">
        <Sidebar />

        <Box component="main" flexGrow={1} overflow="auto">
          <Suspense
            fallback={<Box sx={{ p: 4, textAlign: 'center' }}>Loading...</Box>}
          >
            {currentPage as React.ReactNode}
          </Suspense>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardLayout;
