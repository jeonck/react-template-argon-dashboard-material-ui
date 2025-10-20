import { Button, ButtonProps } from '@mui/material';
import { forwardRef } from 'react';

interface ArgonButtonProps extends Omit<ButtonProps, 'color' | 'variant'> {
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'dark' | 'light';
  variant?: 'text' | 'contained' | 'outlined' | 'gradient';
  size?: 'small' | 'medium' | 'large';
  circular?: boolean;
}

const ArgonButton = forwardRef<HTMLButtonElement, ArgonButtonProps>(
  ({ color = 'primary', variant = 'contained', size = 'medium', circular = false, children, sx, ...rest }, ref) => {
    const gradientColors: Record<string, string> = {
      primary: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
      secondary: 'linear-gradient(87deg, #8392ab 0, #9fa8bb 100%)',
      info: 'linear-gradient(87deg, #11cdef 0, #1171ef 100%)',
      success: 'linear-gradient(87deg, #2dce89 0, #2dcecc 100%)',
      warning: 'linear-gradient(87deg, #fb6340 0, #fbb140 100%)',
      error: 'linear-gradient(87deg, #f5365c 0, #f56036 100%)',
      dark: 'linear-gradient(87deg, #172b4d 0, #1a174d 100%)',
      light: 'linear-gradient(87deg, #f7fafc 0, #ffffff 100%)',
    };

    const buttonSx = {
      borderRadius: circular ? '50%' : '0.375rem',
      minWidth: circular ? '3rem' : 'auto',
      height: circular ? '3rem' : 'auto',
      padding: circular ? 0 : size === 'small' ? '0.5rem 1rem' : size === 'large' ? '0.75rem 2rem' : '0.625rem 1.25rem',
      background: variant === 'gradient' ? gradientColors[color] : undefined,
      boxShadow: variant === 'gradient' || variant === 'contained' ? '0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)' : 'none',
      transition: 'all 0.15s ease',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: variant === 'gradient' || variant === 'contained' ? '0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08)' : 'none',
        background: variant === 'gradient' ? gradientColors[color] : undefined,
      },
      ...sx,
    };

    const muiColor = (color === 'dark' || color === 'light') ? 'primary' : color;

    return (
      <Button
        ref={ref}
        color={muiColor as any}
        variant={variant === 'gradient' ? 'contained' : variant}
        size={size}
        sx={buttonSx}
        {...rest}
      >
        {children}
      </Button>
    );
  }
);

ArgonButton.displayName = 'ArgonButton';

export default ArgonButton;
