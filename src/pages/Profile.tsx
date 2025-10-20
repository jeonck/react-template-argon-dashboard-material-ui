import { Box, Card, CardContent, Avatar, Divider } from '@mui/material';
import { Home as HomeIcon, Email as EmailIcon, Phone as PhoneIcon } from '@mui/icons-material';
import ArgonBox from '../components/ArgonBox';
import ArgonTypography from '../components/ArgonTypography';
import ArgonButton from '../components/ArgonButton';

const Profile = () => {
  return (
    <ArgonBox py={3}>
      <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 2fr' }} gap={3}>
        <Box>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <ArgonBox display="flex" flexDirection="column" alignItems="center" textAlign="center">
                <Avatar
                  sx={{
                    width: 100,
                    height: 100,
                    mb: 2,
                    background: 'linear-gradient(195deg, #cb0c9f, #e91e63)',
                    fontSize: '2.5rem',
                  }}
                >
                  JP
                </Avatar>
                <ArgonTypography variant="h5" fontWeight="medium" mb={0.5}>
                  Jack Peterson
                </ArgonTypography>
                <ArgonTypography variant="button" color="text" fontWeight="regular">
                  CEO / Co-Founder
                </ArgonTypography>
                <ArgonBox mt={3} mb={2}>
                  <ArgonButton variant="gradient" color="info" size="medium">
                    Follow
                  </ArgonButton>
                </ArgonBox>
              </ArgonBox>
              <Divider sx={{ my: 2 }} />
              <ArgonBox>
                <ArgonBox display="flex" alignItems="center" mb={2}>
                  <HomeIcon sx={{ mr: 1, color: '#67748e' }} />
                  <ArgonTypography variant="button" fontWeight="regular" color="text">
                    Lives in <strong>Los Angeles, CA</strong>
                  </ArgonTypography>
                </ArgonBox>
                <ArgonBox display="flex" alignItems="center" mb={2}>
                  <EmailIcon sx={{ mr: 1, color: '#67748e' }} />
                  <ArgonTypography variant="button" fontWeight="regular" color="text">
                    <strong>jack@example.com</strong>
                  </ArgonTypography>
                </ArgonBox>
                <ArgonBox display="flex" alignItems="center" mb={2}>
                  <PhoneIcon sx={{ mr: 1, color: '#67748e' }} />
                  <ArgonTypography variant="button" fontWeight="regular" color="text">
                    <strong>+1 (555) 123-4567</strong>
                  </ArgonTypography>
                </ArgonBox>
              </ArgonBox>
            </CardContent>
          </Card>
        </Box>
        <Box>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <ArgonBox mb={3}>
                <ArgonTypography variant="h6" fontWeight="medium">
                  Profile Information
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox mb={2}>
                <ArgonTypography variant="button" fontWeight="bold" color="text">
                  Full Name
                </ArgonTypography>
                <ArgonTypography variant="button" fontWeight="regular" color="text" display="block">
                  Jack Peterson
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox mb={2}>
                <ArgonTypography variant="button" fontWeight="bold" color="text">
                  Mobile
                </ArgonTypography>
                <ArgonTypography variant="button" fontWeight="regular" color="text" display="block">
                  +1 (555) 123-4567
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox mb={2}>
                <ArgonTypography variant="button" fontWeight="bold" color="text">
                  Email
                </ArgonTypography>
                <ArgonTypography variant="button" fontWeight="regular" color="text" display="block">
                  jack@example.com
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox mb={2}>
                <ArgonTypography variant="button" fontWeight="bold" color="text">
                  Location
                </ArgonTypography>
                <ArgonTypography variant="button" fontWeight="regular" color="text" display="block">
                  Los Angeles, CA, United States
                </ArgonTypography>
              </ArgonBox>
              <ArgonBox mb={2}>
                <ArgonTypography variant="button" fontWeight="bold" color="text">
                  Bio
                </ArgonTypography>
                <ArgonTypography variant="button" fontWeight="regular" color="text" display="block">
                  Hi, I'm Jack Peterson, CEO and Co-Founder. I love creating beautiful and functional web applications.
                  Passionate about technology and innovation, I strive to make a positive impact through my work.
                </ArgonTypography>
              </ArgonBox>
              <Divider sx={{ my: 3 }} />
              <ArgonBox>
                <ArgonTypography variant="h6" fontWeight="medium" mb={2}>
                  Conversations
                </ArgonTypography>
                {[
                  {
                    name: 'Sophie B.',
                    message: 'Hi! I need more information about the project timeline.',
                    time: '13 minutes ago',
                  },
                  {
                    name: 'Anne Marie',
                    message: "Great work on the dashboard! The design looks amazing.",
                    time: '1 day ago',
                  },
                  {
                    name: 'Ivan',
                    message: 'About files I can send you the information later.',
                    time: '2 days ago',
                  },
                ].map((conversation, index) => (
                  <ArgonBox key={index} py={2} borderBottom={index < 2 ? '1px solid #f0f2f5' : 'none'}>
                    <ArgonBox display="flex" alignItems="center" mb={1}>
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          mr: 2,
                          background: 'linear-gradient(195deg, #17c1e8, #3acaeb)',
                        }}
                      >
                        {conversation.name.charAt(0)}
                      </Avatar>
                      <ArgonBox>
                        <ArgonTypography variant="button" fontWeight="medium">
                          {conversation.name}
                        </ArgonTypography>
                        <ArgonTypography variant="caption" color="text" display="block">
                          {conversation.message}
                        </ArgonTypography>
                        <ArgonTypography variant="caption" color="text">
                          {conversation.time}
                        </ArgonTypography>
                      </ArgonBox>
                    </ArgonBox>
                  </ArgonBox>
                ))}
              </ArgonBox>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </ArgonBox>
  );
};

export default Profile;
