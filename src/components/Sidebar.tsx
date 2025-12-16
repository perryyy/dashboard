import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Box,
  IconButton,
  Divider,
  Typography,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Devices as DevicesIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useSidebar } from '../context/SidebarContext';
import { useTabs } from '../context/TabsContext';

const Sidebar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { open, toggleSidebar } = useSidebar();
  const { addTab, setActiveTab, activeTab } = useTabs();

  const menuItems = [
    { key: 'Dashboard', path: '/', icon: <DashboardIcon /> },
    { key: 'Devices', path: '/devices', icon: <DevicesIcon /> },
  ];

  const SIDEBAR_WIDTH = open ? 240 : 64;

  const handleMenuClick = (item: (typeof menuItems)[0]) => {
    addTab({
      path: item.path,
      labelKey: item.key,
      closable: item.path !== '/',
    });
    setActiveTab(item.path);
    navigate(item.path);
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          boxSizing: 'border-box',
          backgroundColor: 'background.paper',
          borderRight: '1px solid',
          borderColor: 'divider',
          overflow: 'hidden',
          transition: 'width 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Toolbar sx={{ justifyContent: open ? 'flex-start' : 'center' }}>
        {open && (
          <Typography variant="h6" fontWeight={600} noWrap sx={{ ml: 2 }}>
            Admin
          </Typography>
        )}
      </Toolbar>

      <Divider />

      <Box sx={{ flexGrow: 1, overflow: 'hidden' }}>
        <List sx={{ py: 1 }}>
          {menuItems.map(item => (
            <ListItemButton
              key={item.key}
              selected={activeTab === item.path}
              onClick={() => handleMenuClick(item)}
              sx={{
                minHeight: 48,
                mx: 1,
                borderRadius: 2,
                justifyContent: open ? 'initial' : 'center',
                px: open ? 2.5 : 0,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': { backgroundColor: 'primary.dark' },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 3 : 'auto',
                  ml: open ? 0 : 1,
                  justifyContent: 'center',
                  color:
                    activeTab === item.path
                      ? 'primary.contrastText'
                      : 'text.primary',
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={t(item.key)}
                sx={{
                  opacity: open ? 1 : 0,
                  transition: 'opacity 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>

      <Box sx={{ borderTop: '1px solid', borderColor: 'divider' }}>
        <IconButton
          onClick={toggleSidebar}
          sx={{
            width: '100%',
            height: 48,
            borderRadius: 0,
            justifyContent: open ? 'flex-end' : 'center',
            '&:hover': { bgcolor: 'action.hover' },
          }}
        >
          {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </IconButton>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
