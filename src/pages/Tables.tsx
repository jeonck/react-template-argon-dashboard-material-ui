import { Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Avatar, Chip } from '@mui/material';
import ArgonBox from '../components/ArgonBox';
import ArgonTypography from '../components/ArgonTypography';
import ArgonButton from '../components/ArgonButton';

interface Author {
  name: string;
  email: string;
  avatar?: string;
}

interface TableRowData {
  author: Author;
  function: string;
  status: 'online' | 'offline';
  employed: string;
}

const tableData: TableRowData[] = [
  {
    author: { name: 'John Michael', email: 'john@example.com' },
    function: 'Manager',
    status: 'online',
    employed: '23/04/18',
  },
  {
    author: { name: 'Alexa Liras', email: 'alexa@example.com' },
    function: 'Developer',
    status: 'offline',
    employed: '11/01/19',
  },
  {
    author: { name: 'Laurent Perrier', email: 'laurent@example.com' },
    function: 'Executive',
    status: 'online',
    employed: '19/09/17',
  },
  {
    author: { name: 'Michael Levi', email: 'michael@example.com' },
    function: 'Developer',
    status: 'online',
    employed: '24/12/08',
  },
  {
    author: { name: 'Richard Gran', email: 'richard@example.com' },
    function: 'Manager',
    status: 'offline',
    employed: '04/10/21',
  },
  {
    author: { name: 'Miriam Eric', email: 'miriam@example.com' },
    function: 'Designer',
    status: 'offline',
    employed: '14/09/20',
  },
];

const Tables = () => {
  return (
    <ArgonBox py={3}>
      <ArgonBox mb={3}>
        <Card>
          <CardContent>
            <ArgonBox display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <ArgonTypography variant="h6" fontWeight="medium">
                Authors Table
              </ArgonTypography>
            </ArgonBox>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <ArgonTypography variant="caption" fontWeight="bold" color="text" textTransform="uppercase">
                        Author
                      </ArgonTypography>
                    </TableCell>
                    <TableCell>
                      <ArgonTypography variant="caption" fontWeight="bold" color="text" textTransform="uppercase">
                        Function
                      </ArgonTypography>
                    </TableCell>
                    <TableCell>
                      <ArgonTypography variant="caption" fontWeight="bold" color="text" textTransform="uppercase">
                        Status
                      </ArgonTypography>
                    </TableCell>
                    <TableCell>
                      <ArgonTypography variant="caption" fontWeight="bold" color="text" textTransform="uppercase">
                        Employed
                      </ArgonTypography>
                    </TableCell>
                    <TableCell>
                      <ArgonTypography variant="caption" fontWeight="bold" color="text" textTransform="uppercase">
                        Action
                      </ArgonTypography>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableData.map((row, index) => (
                    <TableRow key={index}>
                      <TableCell>
                        <ArgonBox display="flex" alignItems="center">
                          <Avatar
                            sx={{
                              mr: 2,
                              background: 'linear-gradient(195deg, #cb0c9f, #e91e63)',
                            }}
                          >
                            {row.author.name.charAt(0)}
                          </Avatar>
                          <ArgonBox>
                            <ArgonTypography variant="button" fontWeight="medium">
                              {row.author.name}
                            </ArgonTypography>
                            <ArgonTypography variant="caption" color="text" display="block">
                              {row.author.email}
                            </ArgonTypography>
                          </ArgonBox>
                        </ArgonBox>
                      </TableCell>
                      <TableCell>
                        <ArgonTypography variant="caption" color="text" fontWeight="medium">
                          {row.function}
                        </ArgonTypography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          size="small"
                          sx={{
                            backgroundColor: row.status === 'online' ? '#82d616' : '#8392ab',
                            color: '#fff',
                            fontWeight: 600,
                            fontSize: '0.75rem',
                            textTransform: 'capitalize',
                          }}
                        />
                      </TableCell>
                      <TableCell>
                        <ArgonTypography variant="caption" color="text" fontWeight="medium">
                          {row.employed}
                        </ArgonTypography>
                      </TableCell>
                      <TableCell>
                        <ArgonButton variant="text" color="info" size="small">
                          Edit
                        </ArgonButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </ArgonBox>
    </ArgonBox>
  );
};

export default Tables;
