import { Box, Card, CardContent } from '@mui/material';
import ArgonBox from '../components/ArgonBox';
import ArgonTypography from '../components/ArgonTypography';
import MiniStatisticsCard from '../components/MiniStatisticsCard';

const Dashboard = () => {
  return (
    <ArgonBox py={3}>
      <ArgonBox mb={3}>
        <Box display="grid" gridTemplateColumns="repeat(auto-fit, minmax(250px, 1fr))" gap={3}>
          <MiniStatisticsCard
            title={{ text: "Today's Money", fontWeight: 'medium' }}
            count="$53,000"
            percentage={{ color: 'success', text: '+55%' }}
            icon={{ color: 'info', component: 'weekend' }}
          />
          <MiniStatisticsCard
            title={{ text: "Today's Users", fontWeight: 'medium' }}
            count="2,300"
            percentage={{ color: 'success', text: '+3%' }}
            icon={{ color: 'primary', component: 'person' }}
          />
          <MiniStatisticsCard
            title={{ text: 'New Clients', fontWeight: 'medium' }}
            count="+3,462"
            percentage={{ color: 'error', text: '-2%' }}
            icon={{ color: 'success', component: 'person_add' }}
          />
          <MiniStatisticsCard
            title={{ text: 'Sales', fontWeight: 'medium' }}
            count="$103,430"
            percentage={{ color: 'success', text: '+5%' }}
            icon={{ color: 'warning', component: 'payments' }}
          />
        </Box>
      </ArgonBox>

      <ArgonBox mb={3}>
        <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '2fr 1fr' }} gap={3}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <ArgonBox mb={2}>
                <ArgonTypography variant="h6" fontWeight="medium">
                  Sales Overview
                </ArgonTypography>
                <ArgonTypography variant="button" color="text" fontWeight="regular">
                  <ArgonTypography component="span" variant="button" color="success" fontWeight="bold">
                    (+15%)
                  </ArgonTypography>{' '}
                  increase in today sales.
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox height={300} display="flex" alignItems="center" justifyContent="center">
                <ArgonTypography variant="body2" color="text">
                  Chart will be rendered here
                </ArgonTypography>
              </ArgonBox>
            </CardContent>
          </Card>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <ArgonBox mb={2}>
                <ArgonTypography variant="h6" fontWeight="medium">
                  Categories
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox>
                {[
                  { icon: 'devices', label: 'Devices', value: '250 in stock', color: 'info' },
                  { icon: 'confirmation_number', label: 'Tickets', value: '123 closed', color: 'primary' },
                  { icon: 'error', label: 'Error logs', value: '1 is active', color: 'error' },
                  { icon: 'happy_face', label: 'Happy Users', value: '+ 430', color: 'success' },
                ].map((item, index) => (
                  <ArgonBox key={index} display="flex" alignItems="center" mb={2}>
                    <ArgonBox
                      sx={{
                        background: `linear-gradient(195deg, ${getColorValue(item.color as any)}, ${getColorValue(item.color as any, true)})`,
                        width: '2.5rem',
                        height: '2.5rem',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderRadius: '0.5rem',
                        mr: 2,
                      }}
                    >
                      <ArgonTypography variant="body2" color="white" fontSize="1rem">
                        {item.icon}
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonBox>
                      <ArgonTypography variant="button" fontWeight="medium">
                        {item.label}
                      </ArgonTypography>
                      <ArgonTypography variant="caption" color="text" display="block">
                        {item.value}
                      </ArgonTypography>
                    </ArgonBox>
                  </ArgonBox>
                ))}
              </ArgonBox>
            </CardContent>
          </Card>
        </Box>
      </ArgonBox>

      <ArgonBox mb={3}>
        <Card>
          <CardContent>
            <ArgonBox mb={2} display="flex" justifyContent="space-between" alignItems="center">
              <ArgonTypography variant="h6" fontWeight="medium">
                Projects
              </ArgonTypography>
              <ArgonTypography variant="button" color="text">
                <ArgonTypography component="span" variant="button" color="success" fontWeight="bold">
                  30 done
                </ArgonTypography>{' '}
                this month
              </ArgonTypography>
            </ArgonBox>
            <ArgonBox>
              {[
                { name: 'Soft UI XD Version', company: 'Working on', completion: 60 },
                { name: 'Add Progress Track', company: 'Working on', completion: 10 },
                { name: 'Fix Platform Errors', company: 'Done', completion: 100 },
                { name: 'Launch our Mobile App', company: 'Working on', completion: 100 },
                { name: 'Add the New Pricing Page', company: 'Working on', completion: 25 },
              ].map((project, index) => (
                <ArgonBox key={index} py={1.5} borderBottom={index < 4 ? '1px solid #f0f2f5' : 'none'}>
                  <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <ArgonBox>
                      <ArgonTypography variant="button" fontWeight="medium">
                        {project.name}
                      </ArgonTypography>
                      <ArgonTypography variant="caption" color="text" display="block">
                        {project.company}
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonTypography variant="caption" color="text">
                      {project.completion}%
                    </ArgonTypography>
                  </ArgonBox>
                  <ArgonBox
                    sx={{
                      width: '100%',
                      height: '0.375rem',
                      backgroundColor: '#f0f2f5',
                      borderRadius: '0.375rem',
                      overflow: 'hidden',
                    }}
                  >
                    <ArgonBox
                      sx={{
                        width: `${project.completion}%`,
                        height: '100%',
                        background: project.completion === 100 ? 'linear-gradient(195deg, #82d616, #9be042)' : 'linear-gradient(195deg, #17c1e8, #3acaeb)',
                      }}
                    />
                  </ArgonBox>
                </ArgonBox>
              ))}
            </ArgonBox>
          </CardContent>
        </Card>
      </ArgonBox>
    </ArgonBox>
  );
};

const getColorValue = (color: string, light = false): string => {
  const colors: Record<string, { main: string; light: string }> = {
    primary: { main: '#cb0c9f', light: '#e91e63' },
    secondary: { main: '#8392ab', light: '#9fa8bb' },
    info: { main: '#17c1e8', light: '#3acaeb' },
    success: { main: '#82d616', light: '#9be042' },
    warning: { main: '#fbcf33', light: '#fcd85c' },
    error: { main: '#ea0606', light: '#ee3838' },
    dark: { main: '#344767', light: '#67748e' },
  };
  return light ? colors[color].light : colors[color].main;
};

export default Dashboard;
