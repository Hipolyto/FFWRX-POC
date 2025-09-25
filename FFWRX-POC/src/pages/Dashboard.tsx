import { useState } from 'react';
import { Box, Container, Paper, TextField, Typography, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, CircularProgress, Alert } from '@mui/material';
import { useGetIntradayQuery } from '../services/alphaApi';
import NavBar from '../components/NavBar';

const Dashboard = () => {
  const [symbol, setSymbol] = useState('SMCI');
  const { data, isFetching, isError, error, refetch } = useGetIntradayQuery({ symbol, interval: '5min' });

  return (
    <Box>
      <NavBar />
      <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
          }}
        >
          <Box sx={{ width: { xs: '100%', md: '33%' } }}>
            <Paper sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h6">Controles</Typography>
              <TextField
                label="Símbolo"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                helperText="Ej: SMCI, MSFT, AAPL"
              />
            </Paper>
          </Box>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" gutterBottom>
                Datos OHLCV - {symbol} (5min)
              </Typography>
              {isFetching && (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
                  <CircularProgress />
                </Box>
              )}
              {isError && (
                <Alert severity="error" onClose={() => refetch()}>
                  {(error as any)?.error || 'Error al cargar datos'}
                </Alert>
              )}
              {!isFetching && data && (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Timestamp</TableCell>
                        <TableCell align="right">Open</TableCell>
                        <TableCell align="right">High</TableCell>
                        <TableCell align="right">Low</TableCell>
                        <TableCell align="right">Close</TableCell>
                        <TableCell align="right">Volume</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {data.map((row) => (
                        <TableRow key={row.timestamp} hover>
                          <TableCell>{new Date(row.timestamp).toLocaleString()}</TableCell>
                          <TableCell align="right">{row.open.toFixed(2)}</TableCell>
                          <TableCell align="right">{row.high.toFixed(2)}</TableCell>
                          <TableCell align="right">{row.low.toFixed(2)}</TableCell>
                          <TableCell align="right">{row.close.toFixed(2)}</TableCell>
                          <TableCell align="right">{row.volume.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Dashboard;
