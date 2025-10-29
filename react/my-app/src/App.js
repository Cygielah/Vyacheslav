import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Stack } from '@mui/material';

function App() {
  const navigate = useNavigate();

  const goToClassComponent = () => {
    navigate('/ClassComponent');
  };
  
  const goToFunctionalComponent = () => {
    navigate('/FunctionalComponent');
  };

  return (
    <div className="App">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '80vh',
          gap: 2
        }}
      >
        <Typography variant="h3">
          Main Page
        </Typography>

        <Stack direction="row" spacing={2}>

          <Button variant="contained" onClick={goToClassComponent} size="medium">
            Class Component
          </Button>

          <Button variant="contained" onClick={goToFunctionalComponent} size="medium">
            Functional Component
          </Button>

        </Stack>
      </Box>
    </div>
  );
}

export default App;