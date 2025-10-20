import { Box, BoxProps } from '@mui/material';
import { forwardRef } from 'react';

interface ArgonBoxProps extends BoxProps {
  variant?: 'contained' | 'gradient';
  bgColor?: string;
  color?: string;
  opacity?: number;
  borderRadius?: string;
  shadow?: string;
}

const ArgonBox = forwardRef<HTMLDivElement, ArgonBoxProps>(
  ({ variant = 'contained', bgColor = 'transparent', color = 'dark', opacity = 1, borderRadius = 'md', shadow = 'none', children, sx, ...rest }, ref) => {
    return (
      <Box
        ref={ref}
        sx={{
          backgroundColor: bgColor,
          color: color,
          opacity: opacity,
          borderRadius: borderRadius === 'md' ? '0.375rem' : borderRadius === 'lg' ? '0.5rem' : borderRadius === 'xl' ? '0.75rem' : borderRadius,
          boxShadow: shadow !== 'none' ? shadow : 'none',
          ...sx,
        }}
        {...rest}
      >
        {children}
      </Box>
    );
  }
);

ArgonBox.displayName = 'ArgonBox';

export default ArgonBox;
