import {
  Tabs,
  Tab,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Toolbar,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import CloseIcon from '@mui/icons-material/Close';
import { useTabs } from '../context/TabsContext';
import { useTranslation } from 'react-i18next';
import { useSidebar } from '../context/SidebarContext';
import { useState } from 'react';

const MultiTabs = () => {
  const {
    tabs,
    activeTab,
    setActiveTab,
    removeTab,
    removeOtherTabs,
    removeAllTabs,
    refreshTab,
  } = useTabs();

  const { open: sidebarOpen } = useSidebar();
  const SIDEBAR_WIDTH = sidebarOpen ? 240 : 64;

  const { t } = useTranslation();

  const [contextMenu, setContextMenu] = useState<{
    mouseX: number;
    mouseY: number;
    path: string;
  } | null>(null);

  const handleContextMenu = (
    event: React.MouseEvent<HTMLDivElement>,
    path: string
  ) => {
    event.preventDefault();
    setContextMenu(
      contextMenu === null
        ? { mouseX: event.clientX + 2, mouseY: event.clientY - 6, path }
        : null
    );
  };

  const handleCloseMenu = () => setContextMenu(null);

  return (
    <Box
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        ml: `${SIDEBAR_WIDTH}px`,
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
        transition: 'margin-left 0.3s ease, width 0.3s ease',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <Tabs
        value={activeTab}
        onChange={(_, newValue) => setActiveTab(newValue)}
        variant="scrollable"
        scrollButtons="auto"
        aria-label="multi page tabs"
        sx={{
          flex: 1,
          minHeight: 48,
          '& .MuiTabs-indicator': { height: 3 },
        }}
      >
        {tabs.map(tab => (
          <Tab
            key={tab.path}
            value={tab.path}
            label={
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {t(tab.labelKey)}
                {tab.closable && (
                  <IconButton
                    size="small"
                    onClick={e => {
                      e.stopPropagation();
                      removeTab(tab.path);
                    }}
                    sx={{ ml: 1 }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                )}
              </Box>
            }
            onContextMenu={e => handleContextMenu(e, tab.path)}
            sx={{
              textTransform: 'none',
              minHeight: 48,
              '&.Mui-selected': {
                color: 'primary.contrastText',
              },
            }}
          />
        ))}
      </Tabs>

      <Toolbar sx={{ minHeight: 48, pl: 0, pr: 2 }}>
        <Tooltip title={t('Refresh Page')}>
          <IconButton
            onClick={() => refreshTab(activeTab)}
            sx={{ color: 'text.primary' }}
          >
            <RefreshIcon />
          </IconButton>
        </Tooltip>
      </Toolbar>

      <Menu
        open={contextMenu !== null}
        onClose={handleCloseMenu}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        <MenuItem
          onClick={() => {
            refreshTab(contextMenu!.path);
            handleCloseMenu();
          }}
        >
          <RefreshIcon fontSize="small" sx={{ mr: 1 }} />
          {t('Refresh Page')}
        </MenuItem>

        {contextMenu &&
          tabs.find(t => t.path === contextMenu.path)?.closable && (
            <MenuItem
              onClick={() => {
                removeTab(contextMenu!.path);
                handleCloseMenu();
              }}
            >
              {t('Close')}
            </MenuItem>
          )}

        <MenuItem
          onClick={() => {
            removeOtherTabs(contextMenu!.path);
            handleCloseMenu();
          }}
        >
          {t('Close Others')}
        </MenuItem>

        <MenuItem
          onClick={() => {
            removeAllTabs();
            handleCloseMenu();
          }}
        >
          {t('Close All')}
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default MultiTabs;
