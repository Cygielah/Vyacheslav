import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Box, Button, TextField, FormControl, InputLabel, Select, MenuItem, FormControlLabel, Switch,Card, CardContent, Typography, 
  Avatar, Stack, Paper, Grid } from '@mui/material';

function FunctionalComponent() {
  const navigate = useNavigate();

  // Состояния для сортировки
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [sortOrder, setSortOrder] = useState('none');
  const [filtersEnabled, setFiltersEnabled] = useState(false);
  const [users, setUsers] = useState([]);

  // Валидация цифр
  const handleMinAgeChange = e => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) setMinAge(value);
  };

  const handleMaxAgeChange = e => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) setMaxAge(value);
  };

  // Функция запроса данных
  const fetchWithAxios = async () => {
    try {
      const response = await axios.get(
        'https://randomuser.me/api/',
        { params: { results: 12, inc: 'gender,name,picture,dob' } }
      );
      return response.data.results;
    } catch (e) {
      return [];
    } 
  };

  const processUsers = rawUsers => {
    let filtered = rawUsers;

    if (filtersEnabled) {

      // Фильтр возраста
      filtered = filtered.filter(user => {
        const age = user.dob.age;
        if (minAge !== '' && age < +minAge) return false;
        if (maxAge !== '' && age > +maxAge) return false;
        return true;
      });

      // Сортировка возраста
      if (sortOrder === 'asc') {
        filtered.sort((a, b) => a.dob.age - b.dob.age);
      } else if (sortOrder === 'desc') {
        filtered.sort((a, b) => b.dob.age - a.dob.age);
      }
    }

    return filtered;
  };

  // Кнопка запросить
  const handleFetchClick = async () => {
    const rawUsers = await fetchWithAxios();
    const filteredUsers = processUsers(rawUsers);
    setUsers(filteredUsers);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Stack spacing={2}>
          {/* Фильтр и сортировка */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
            
            <Button variant="contained" onClick={() => navigate('/')}>
              Главная страница
            </Button>

            <TextField
              label="min age"
              value={minAge}
              onChange={handleMinAgeChange}
              size="small"
            />
            <TextField
              label="max age"
              value={maxAge}
              onChange={handleMaxAgeChange}
              size="small"
            />

            {/* Сортировка */}
            <FormControl size="small">
              <InputLabel>Сортировка</InputLabel>
              <Select
                value={sortOrder}
                label="Сортировка"
                onChange={e => setSortOrder(e.target.value)}
              >
                <MenuItem value="none">Без сортировки</MenuItem>
                <MenuItem value="asc">По возрастанию</MenuItem>
                <MenuItem value="desc">По убыванию</MenuItem>
              </Select>
            </FormControl>

            {/* Переключатель */}
            <FormControlLabel
              control={
                <Switch
                  checked={filtersEnabled}
                  onChange={e => setFiltersEnabled(e.target.checked)}
                  color="primary"
                />
              }
              label="Учитывать фильтры"
            />

            {/* Кнопка запросить */}
            <Button
              variant="contained"
              onClick={handleFetchClick}
            >
              Запросить
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {/* Пользователи */}
      <Grid container spacing={3}>
        {users.map((user, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ 
                textAlign: 'center',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                }
              }}
            >
              <CardContent>

                <Avatar
                  src={user.picture.large}
                  alt={`${user.name.first} ${user.name.last}`}
                  sx={{ width: 80, height: 80, mx: 'auto', mb: 2 }}
                />

                <Typography>
                  {user.name.first} {user.name.last}
                </Typography>

                <Typography>
                  Возраст: {user.dob.age}
                </Typography>

                <Typography>
                  Пол: {user.gender === 'male' ? 'Мужской' : 'Женский'}
                </Typography>

              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default FunctionalComponent;