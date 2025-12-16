import { Card, CardContent, Box, Typography } from '@mui/material';
import React, { type ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  iconColor?: string;
}

const StatCard = ({
  title,
  value,
  icon,
  iconColor = 'primary.main',
}: StatCardProps) => {
  return (
    <Card
      sx={{
        height: '100%',
        bgcolor: 'background.paper',
        borderRadius: 3,
        boxShadow: 2,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: 6,
        },
      }}
    >
      <CardContent
        sx={{
          p: 0,
          height: '100%',
          '&:last-child': {
            paddingBottom: 0,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              flex: '0 0 50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: iconColor,
              fontSize: { xs: 60, sm: 80, md: 100 },
              opacity: 0.9,
            }}
          >
            {icon}
          </Box>

          <Box
            sx={{
              flex: 1,
              pr: { xs: 2, sm: 3, md: 4 },
              py: 3,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              align="right"
              gutterBottom
              sx={{ fontWeight: 500 }}
            >
              {title}
            </Typography>

            <Typography
              variant="h3"
              fontWeight={700}
              color="text.primary"
              align="right"
              sx={{
                fontSize: { xs: '2rem', sm: '2.8rem', md: '3.5rem' },
                lineHeight: 1.2,
              }}
            >
              {typeof value === 'number' ? value.toLocaleString() : value}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
