import { Card, CardContent, Icon } from '@mui/material';
import ArgonBox from './ArgonBox';
import ArgonTypography from './ArgonTypography';

interface MiniStatisticsCardProps {
  bgColor?: string;
  title: {
    text: string;
    fontWeight?: 'light' | 'regular' | 'medium' | 'bold';
  };
  count: string | number;
  percentage?: {
    color: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error';
    text: string;
  };
  icon?: {
    color: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'dark';
    component: string;
  };
  direction?: 'right' | 'left';
}

const MiniStatisticsCard = ({
  bgColor = 'white',
  title,
  count,
  percentage,
  icon,
  direction = 'right',
}: MiniStatisticsCardProps) => {
  return (
    <Card sx={{ backgroundColor: bgColor, height: '100%' }}>
      <CardContent>
        <ArgonBox display="flex" justifyContent="space-between" alignItems="center">
          {direction === 'left' && icon && (
            <ArgonBox
              sx={{
                background: `linear-gradient(87deg, ${getIconColor(icon.color)} 0, ${getIconColor(icon.color, true)} 100%)`,
                width: '3rem',
                height: '3rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '0.375rem',
                boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
                mr: 2,
              }}
            >
              <Icon sx={{ color: '#fff', fontSize: '1.5rem' }}>{icon.component}</Icon>
            </ArgonBox>
          )}
          <ArgonBox textAlign={direction === 'left' ? 'left' : 'right'} width="100%">
            <ArgonTypography variant="button" color="text" fontWeight={title.fontWeight || 'medium'} textTransform="capitalize">
              {title.text}
            </ArgonTypography>
            <ArgonTypography variant="h5" fontWeight="bold">
              {count}
            </ArgonTypography>
            {percentage && (
              <ArgonBox display="flex" alignItems="center" justifyContent={direction === 'left' ? 'flex-start' : 'flex-end'} mt={0.5}>
                <ArgonTypography variant="button" color={percentage.color} fontWeight="bold">
                  {percentage.text}
                </ArgonTypography>
              </ArgonBox>
            )}
          </ArgonBox>
          {direction === 'right' && icon && (
            <ArgonBox
              sx={{
                background: `linear-gradient(87deg, ${getIconColor(icon.color)} 0, ${getIconColor(icon.color, true)} 100%)`,
                width: '3rem',
                height: '3rem',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '0.375rem',
                boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
                ml: 2,
              }}
            >
              <Icon sx={{ color: '#fff', fontSize: '1.5rem' }}>{icon.component}</Icon>
            </ArgonBox>
          )}
        </ArgonBox>
      </CardContent>
    </Card>
  );
};

const getIconColor = (color: string, light = false): string => {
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

export default MiniStatisticsCard;
