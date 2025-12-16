import { Grid } from '@mui/material';
import StatCard from './StatCard';
import { useTranslation } from 'react-i18next';

import PeopleIcon from '@mui/icons-material/People';
import DevicesIcon from '@mui/icons-material/Devices';
import OnlinePredictionIcon from '@mui/icons-material/OnlinePrediction';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const StatCardsSection = () => {
  const { t } = useTranslation();

  return (
    <Grid container spacing={4}>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard
          title={t('New Users')}
          value={1024}
          icon={<PeopleIcon sx={{ fontSize: 96 }} />}
          iconColor="success.main"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard
          title={t('Total Devices')}
          value={128}
          icon={<DevicesIcon sx={{ fontSize: 96 }} />}
          iconColor="primary.main"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard
          title={t('Online')}
          value={96}
          icon={<OnlinePredictionIcon sx={{ fontSize: 96 }} />}
          iconColor="info.main"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <StatCard
          title={t('Growth')}
          value={'+28%'}
          icon={<TrendingUpIcon sx={{ fontSize: 96 }} />}
          iconColor="success.main"
        />
      </Grid>
    </Grid>
  );
};

export default StatCardsSection;
