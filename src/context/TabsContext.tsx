import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

interface Tab {
  path: string;
  labelKey: string;
  closable: boolean;
}

interface TabsContextType {
  tabs: Tab[];
  activeTab: string;
  addTab: (tab: Tab) => void;
  removeTab: (path: string) => void;
  removeOtherTabs: (path: string) => void;
  removeAllTabs: () => void;
  setActiveTab: (path: string) => void;
  refreshTab: (path: string) => void;
  refreshKey: Record<string, number>;
}

const TabsContext = createContext<TabsContextType | undefined>(undefined);

export const TabsProvider = ({ children }: { children: ReactNode }) => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const [tabs, setTabs] = useState<Tab[]>([
    { path: '/', labelKey: 'Dashboard', closable: false },
  ]);
  const [activeTab, setActiveTabState] = useState('/');
  const [refreshKey, setRefreshKey] = useState<Record<string, number>>({});

  // === 關鍵：當 activeTab 改變時，更新 URL ===
  useEffect(() => {
    if (activeTab !== location.pathname) {
      navigate(activeTab, { replace: true }); // replace 避免堆疊多餘歷史
    }
  }, [activeTab, location.pathname, navigate]);

  // === 當 URL 改變時（前進/後退/直接輸入），同步 activeTab 和 tabs ===
  useEffect(() => {
    const currentPath = location.pathname || '/';

    setActiveTabState(currentPath);

    // 自動新增頁籤（若不存在）
    setTabs(prev => {
      const exists = prev.some(tab => tab.path === currentPath);
      if (!exists) {
        const getLabelKey = (path: string): string => {
          switch (path) {
            case '/':
              return 'Dashboard';
            case '/devices':
              return 'Devices';
            default:
              return 'Unknown';
          }
        };
        return [
          ...prev,
          {
            path: currentPath,
            labelKey: getLabelKey(currentPath),
            closable: currentPath !== '/',
          },
        ];
      }
      return prev;
    });
  }, [location.pathname]);

  // setActiveTab 包裝：外部呼叫時只更新 state
  const setActiveTab = (path: string) => {
    setActiveTabState(path);
  };

  const addTab = (tab: Tab) => {
    setTabs(prev => {
      if (prev.some(t => t.path === tab.path)) return prev;
      return [...prev, tab];
    });
    setActiveTab(tab.path); // 會觸發上面的 useEffect 更新 URL
  };

  const removeTab = (path: string) => {
    if (path === '/') return;

    setTabs(prev => {
      const newTabs = prev.filter(t => t.path !== path);
      if (activeTab === path && newTabs.length > 0) {
        const target = newTabs[newTabs.length - 1];
        setActiveTab(target.path); // 會更新 URL
      }
      return newTabs;
    });
  };

  const removeOtherTabs = (path: string) => {
    setTabs(prev => prev.filter(t => t.path === '/' || t.path === path));
    setActiveTab(path);
  };

  const removeAllTabs = () => {
    setTabs(prev => prev.filter(t => t.path === '/'));
    setActiveTab('/');
  };

  const refreshTab = (path: string) => {
    setRefreshKey(prev => ({
      ...prev,
      [path]: (prev[path] || 0) + 1,
    }));
  };

  return (
    <TabsContext.Provider
      value={{
        tabs,
        activeTab,
        addTab,
        removeTab,
        removeOtherTabs,
        removeAllTabs,
        setActiveTab,
        refreshTab,
        refreshKey,
      }}
    >
      {children}
    </TabsContext.Provider>
  );
};

export const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) throw new Error('useTabs must be used within TabsProvider');
  return context;
};
