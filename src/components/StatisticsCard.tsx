import { Card, CardContent, Icon } from '@mui/material';
import ArgonBox from './ArgonBox';
import ArgonTypography from './ArgonTypography';

interface StatisticsCardProps {
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'dark';
  icon: string;
  title: string;
  count: string | number;
  percentage?: {
    color: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
    amount: string;
    label: string;
  };
}

const StatisticsCard = ({ color = 'info', icon, title, count, percentage }: StatisticsCardProps) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <ArgonBox display="flex" justifyContent="space-between" alignItems="center">
          <ArgonBox>
            <ArgonTypography variant="button" color="text" fontWeight="medium" textTransform="capitalize">
              {title}
            </ArgonTypography>
            <ArgonTypography variant="h5" fontWeight="bold">
              {count}
            </ArgonTypography>
          </ArgonBox>
          <ArgonBox
            sx={{
              background: `linear-gradient(87deg, ${getColorValue(color)} 0, ${getColorValue(color, true)} 100%)`,
              width: '4rem',
              height: '4rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '0.375rem',
              boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
            }}
          >
            <Icon sx={{ color: '#fff', fontSize: '2rem' }}>{icon}</Icon>
          </ArgonBox>
        </ArgonBox>
        {percentage && (
          <ArgonBox mt={2} display="flex" alignItems="center">
            <ArgonTypography variant="button" color={percentage.color} fontWeight="bold">
              {percentage.amount}
            </ArgonTypography>
            <ArgonTypography variant="button" color="text" ml={0.5}>
              {percentage.label}
            </ArgonTypography>
          </ArgonBox>
        )}
      </CardContent>
    </Card>
  );
};

const getColorValue = (color: string, light = false): string => {
  const colors: Record<string, { main: string; light: string }> = {
    primary: { main: '#5e72e4', light: '#825ee4' },
    secondary: { main: '#8392ab', light: '#9fa8bb' },
    info: { main: '#11cdef', light: '#1171ef' },
    success: { main: '#2dce89', light: '#2dcecc' },
    warning: { main: '#fb6340', light: '#fbb140' },
    error: { main: '#f5365c', light: '#f56036' },
    dark: { main: '#172b4d', light: '#1a174d' },
  };
  return light ? colors[color].light : colors[color].main;
};

export default StatisticsCard;
