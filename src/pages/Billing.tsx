import { Box, Card, CardContent } from '@mui/material';
import { CreditCard as CreditCardIcon } from '@mui/icons-material';
import ArgonBox from '../components/ArgonBox';
import ArgonTypography from '../components/ArgonTypography';
import ArgonButton from '../components/ArgonButton';

const Billing = () => {
  return (
    <ArgonBox py={3}>
      <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1.75fr 1.25fr' }} gap={3}>
        <Card>
          <CardContent>
            <ArgonBox mb={3}>
              <ArgonTypography variant="h6" fontWeight="medium">
                Payment Method
              </ArgonTypography>
            </ArgonBox>
            <ArgonBox mb={3}>
              <ArgonBox
                sx={{
                  background: 'linear-gradient(195deg, #344767, #67748e)',
                  borderRadius: '1rem',
                  p: 3,
                  color: '#fff',
                }}
              >
                <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                  <CreditCardIcon sx={{ fontSize: '2rem' }} />
                  <ArgonTypography variant="h6" color="white" fontWeight="medium">
                    Mastercard
                  </ArgonTypography>
                </ArgonBox>
                <ArgonBox mb={3}>
                  <ArgonTypography variant="h5" color="white" fontWeight="medium" letterSpacing={2}>
                    4562 1122 4594 7852
                  </ArgonTypography>
                </ArgonBox>
                <ArgonBox display="flex" justifyContent="space-between">
                  <ArgonBox>
                    <ArgonTypography variant="caption" color="white" fontWeight="medium">
                      Card Holder
                    </ArgonTypography>
                    <ArgonTypography variant="h6" color="white" fontWeight="medium">
                      Jack Peterson
                    </ArgonTypography>
                  </ArgonBox>
                  <ArgonBox textAlign="right">
                    <ArgonTypography variant="caption" color="white" fontWeight="medium">
                      Expires
                    </ArgonTypography>
                    <ArgonTypography variant="h6" color="white" fontWeight="medium">
                      11/22
                    </ArgonTypography>
                  </ArgonBox>
                </ArgonBox>
              </ArgonBox>
            </ArgonBox>
            <ArgonBox>
              <ArgonTypography variant="h6" fontWeight="medium" mb={2}>
                Invoices
              </ArgonTypography>
              {[
                { date: 'March, 01, 2020', code: '#MS-415646', price: '$180' },
                { date: 'February, 10, 2021', code: '#RV-126749', price: '$250' },
                { date: 'April, 05, 2020', code: '#QW-103578', price: '$120' },
                { date: 'June, 25, 2019', code: '#MS-415646', price: '$180' },
              ].map((invoice, index) => (
                <ArgonBox key={index} py={2} borderBottom={index < 3 ? '1px solid #f0f2f5' : 'none'}>
                  <ArgonBox display="flex" justifyContent="space-between" alignItems="center">
                    <ArgonBox>
                      <ArgonTypography variant="button" fontWeight="medium">
                        {invoice.date}
                      </ArgonTypography>
                      <ArgonTypography variant="caption" color="text" display="block">
                        {invoice.code}
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonBox display="flex" alignItems="center">
                      <ArgonTypography variant="button" fontWeight="medium" mr={2}>
                        {invoice.price}
                      </ArgonTypography>
                      <ArgonButton variant="text" color="info" size="small">
                        PDF
                      </ArgonButton>
                    </ArgonBox>
                  </ArgonBox>
                </ArgonBox>
              ))}
            </ArgonBox>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <ArgonBox mb={3}>
              <ArgonTypography variant="h6" fontWeight="medium">
                Billing Information
              </ArgonTypography>
            </ArgonBox>
            <ArgonBox>
              {[
                {
                  name: 'Oliver Liam',
                  company: 'Viking Burrito',
                  email: 'oliver@burrito.com',
                  vat: 'FRB1235476',
                },
                {
                  name: 'Lucas Harper',
                  company: 'Stone Tech Zone',
                  email: 'lucas@stone-tech.com',
                  vat: 'FRB1235476',
                },
                {
                  name: 'Ethan James',
                  company: 'Fiber Notion',
                  email: 'ethan@fiber.com',
                  vat: 'FRB1235476',
                },
              ].map((billing, index) => (
                <ArgonBox key={index} mb={3}>
                  <ArgonBox
                    sx={{
                      p: 2,
                      borderRadius: '0.75rem',
                      border: '1px solid #f0f2f5',
                    }}
                  >
                    <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <ArgonTypography variant="h6" fontWeight="medium">
                        {billing.name}
                      </ArgonTypography>
                      <ArgonBox>
                        <ArgonButton variant="text" color="error" size="small" sx={{ mr: 1 }}>
                          Delete
                        </ArgonButton>
                        <ArgonButton variant="text" color="dark" size="small">
                          Edit
                        </ArgonButton>
                      </ArgonBox>
                    </ArgonBox>
                    <ArgonBox>
                      <ArgonTypography variant="button" color="text" fontWeight="regular">
                        Company Name:{' '}
                        <ArgonTypography component="span" variant="button" fontWeight="medium">
                          {billing.company}
                        </ArgonTypography>
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonBox>
                      <ArgonTypography variant="button" color="text" fontWeight="regular">
                        Email Address:{' '}
                        <ArgonTypography component="span" variant="button" fontWeight="medium">
                          {billing.email}
                        </ArgonTypography>
                      </ArgonTypography>
                    </ArgonBox>
                    <ArgonBox>
                      <ArgonTypography variant="button" color="text" fontWeight="regular">
                        VAT Number:{' '}
                        <ArgonTypography component="span" variant="button" fontWeight="medium">
                          {billing.vat}
                        </ArgonTypography>
                      </ArgonTypography>
                    </ArgonBox>
                  </ArgonBox>
                </ArgonBox>
              ))}
            </ArgonBox>
          </CardContent>
        </Card>
      </Box>
    </ArgonBox>
  );
};

export default Billing;
