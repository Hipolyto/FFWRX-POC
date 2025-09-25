import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useAppDispatch, useAppSelector } from '../hooks';
import { logout } from '../features/authSlice';
import { useNavigate } from 'react-router-dom';

const NavBar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const userEmail = useAppSelector((s) => s.auth.user?.email);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Alpha Vantage Dashboard
        </Typography>
        {userEmail && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography variant="body1">{userEmail}</Typography>
            <Button color="inherit" onClick={handleLogout} data-testid="logout-btn">Logout</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
