import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Menu,
  MenuItem,
  Divider,
  Tooltip,
} from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import LanguageIcon from '@mui/icons-material/Language';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useColorMode } from '../theme/ThemeProvider';
import { useSidebar } from '../context/SidebarContext';

const getTitleByPath = (pathname: string, t: (key: string) => string) => {
  switch (pathname) {
    case '/':
      return t('Dashboard');
    case '/devices':
      return t('Devices');
    default:
      return t('Dashboard');
  }
};

const Topbar = () => {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();
  const title = getTitleByPath(pathname, t);
  const { mode, toggleColorMode } = useColorMode();

  const [userAnchorEl, setUserAnchorEl] = useState<null | HTMLElement>(null);
  const [langAnchorEl, setLangAnchorEl] = useState<null | HTMLElement>(null);

  const userMenuOpen = Boolean(userAnchorEl);
  const langMenuOpen = Boolean(langAnchorEl);

  const handleUserMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setUserAnchorEl(event.currentTarget);
  };

  const handleLangMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setLangAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setUserAnchorEl(null);
    setLangAnchorEl(null);
  };

  const changeLanguage = (lng: 'en' | 'zh-TW') => {
    i18n.changeLanguage(lng);
    handleMenuClose();
  };

  const currentLang = i18n.language === 'zh-TW' ? '繁體中文' : 'English';

  const { open } = useSidebar();
  const SIDEBAR_WIDTH = open ? 240 : 64;

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        borderBottom: '1px solid',
        borderColor: 'divider',
        ml: `${SIDEBAR_WIDTH}px`,
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
      }}
    >
      <Toolbar sx={{ minHeight: 64 }}>
        <Typography variant="h6" fontWeight={600}>
          {title}
        </Typography>

        <Box flex={1} />

        <Tooltip title={mode === 'dark' ? t('Light Mode') : t('Dark Mode')}>
          <IconButton onClick={toggleColorMode} color="inherit">
            {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Tooltip>

        <Tooltip title={t('Language')}>
          <IconButton onClick={handleLangMenuOpen} color="inherit">
            <LanguageIcon />
          </IconButton>
        </Tooltip>

        <Menu
          anchorEl={langAnchorEl}
          open={langMenuOpen}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          transformOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <MenuItem
            onClick={() => changeLanguage('en')}
            selected={i18n.language === 'en'}
          >
            English
          </MenuItem>
          <MenuItem
            onClick={() => changeLanguage('zh-TW')}
            selected={i18n.language === 'zh-TW'}
          >
            繁體中文
          </MenuItem>
        </Menu>

        <IconButton color="inherit">
          <NotificationsNoneIcon />
        </IconButton>

        <IconButton onClick={handleUserMenuOpen} color="inherit">
          <AccountCircleIcon />
        </IconButton>

        <Menu
          anchorEl={userAnchorEl}
          open={userMenuOpen}
          onClose={handleMenuClose}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <MenuItem disabled>Admin</MenuItem>
          <Divider />
          <MenuItem onClick={handleMenuClose}>{t('Profile')}</MenuItem>
          <MenuItem onClick={handleMenuClose}>{t('Logout')}</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
