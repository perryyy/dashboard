import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import App from './App';
import { AppThemeProvider } from './theme/ThemeProvider';
import './i18n';
import { SidebarProvider } from './context/SidebarContext';
import { TabsProvider } from './context/TabsContext';
import './utils/chartConfig';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <BrowserRouter>
    <AppThemeProvider>
      <SidebarProvider>
        <TabsProvider>
          <CssBaseline />
          <App />
        </TabsProvider>
      </SidebarProvider>
    </AppThemeProvider>
  </BrowserRouter>
);
