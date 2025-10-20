import { Typography, TypographyProps } from '@mui/material';
import { forwardRef } from 'react';

interface ArgonTypographyProps extends TypographyProps {
  color?: 'primary' | 'secondary' | 'info' | 'success' | 'warning' | 'error' | 'dark' | 'light' | 'white' | 'text';
  fontWeight?: 'light' | 'regular' | 'medium' | 'bold';
  textTransform?: 'none' | 'capitalize' | 'uppercase' | 'lowercase';
  verticalAlign?: 'unset' | 'baseline' | 'sub' | 'super' | 'text-top' | 'text-bottom' | 'middle' | 'top' | 'bottom';
  textGradient?: boolean;
  opacity?: number;
}

const ArgonTypography = forwardRef<HTMLSpanElement, ArgonTypographyProps>(
  (
    {
      color = 'dark',
      fontWeight = 'regular',
      textTransform = 'none',
      verticalAlign = 'unset',
      textGradient = false,
      opacity = 1,
      children,
      sx,
      ...rest
    },
    ref
  ) => {
    const colorMap: Record<string, string> = {
      primary: '#5e72e4',
      secondary: '#8392ab',
      info: '#11cdef',
      success: '#2dce89',
      warning: '#fb6340',
      error: '#f5365c',
      dark: '#32325d',
      light: '#f7fafc',
      white: '#ffffff',
      text: '#8898aa',
    };

    const fontWeightMap: Record<string, number> = {
      light: 300,
      regular: 400,
      medium: 600,
      bold: 700,
    };

    return (
      <Typography
        ref={ref}
        sx={{
          color: colorMap[color] || color,
          fontWeight: fontWeightMap[fontWeight] || fontWeight,
          textTransform,
          verticalAlign,
          opacity,
          background: textGradient ? `linear-gradient(87deg, ${colorMap[color]} 0, ${colorMap.secondary} 100%)` : 'none',
          WebkitBackgroundClip: textGradient ? 'text' : 'unset',
          WebkitTextFillColor: textGradient ? 'transparent' : 'unset',
          ...sx,
        }}
        {...rest}
      >
        {children}
      </Typography>
    );
  }
);

ArgonTypography.displayName = 'ArgonTypography';

export default ArgonTypography;
