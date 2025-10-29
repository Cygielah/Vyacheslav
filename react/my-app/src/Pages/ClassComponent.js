import React, { Component } from 'react';
import { Box, TextField, Button, Typography, Stack } from '@mui/material';

class ClassComponent extends Component {
  state = {
    firstName: '',
    lastName: '',
    age: '',
    savedData: null
  };

  // Валидация
  isValid = () => {
    const { firstName, lastName, age } = this.state;
    const nameRegex = /^[а-яА-ЯёЁa-zA-Z]+$/;
    return (
      nameRegex.test(firstName.trim()) &&
      nameRegex.test(lastName.trim()) &&
      age.trim() !== '' && /^\d+$/.test(age) && Number(age) >= 0
    );
  };

  // Обработка изменения полей
  handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'firstName' || name === 'lastName') {
      if (/^[а-яА-ЯёЁa-zA-Z]*$/.test(value)) {
        this.setState({ [name]: value });
      }
    } else if (name === 'age') {
      if (/^\d*$/.test(value)) {
        this.setState({ [name]: value });
      }
    }
  };

  // Сохранение данных
  handleSave = (e) => {
    e.preventDefault();
    if (this.isValid()) {
      const { firstName, lastName, age } = this.state;
      this.setState({
        savedData: { firstName, lastName, age },
        firstName: '',
        lastName: '',
        age: ''
      });
    }
  };

  handleGoMainPage = () => {
    window.location.href = '/';
  };

  // Отрисовка
  render() {
    const { firstName, lastName, age, savedData } = this.state;
    const valid = this.isValid();

    return (
      <Box sx={{ p: 3, mt: 2, mb: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '80vh',
          gap: 2 }}>

            <Button
              type="button"
              onClick={this.handleGoMainPage}
              variant="contained"
            >
              Main page
            </Button>

          <form onSubmit={this.handleSave}>
            <Stack spacing={3}>
              {/* Поле имени */}
              <Box>

                {savedData && (
                  <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                    Name: <b>{savedData.firstName}</b>
                  </Typography>
                )}

                <TextField
                  label="name"
                  name="firstName"
                  value={firstName}
                  onChange={this.handleChange}
                  required
                  autoFocus
                  variant="outlined"
                />
              </Box>

              {/* Поле фамилии */}
              <Box>

                {savedData && (
                  <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                    Last name: <b>{savedData.lastName}</b>
                  </Typography>
                )}

                <TextField
                  label="last name"
                  name="lastName"
                  value={lastName}
                  onChange={this.handleChange}
                  required
                  variant="outlined"
                />
              </Box>

              {/* Поле возраста */}
              <Box>

                {savedData && (
                  <Typography variant="body2" sx={{ mt: 1, mb: 2 }}>
                    Age: <b>{savedData.age}</b>
                  </Typography>
                )}

                <TextField
                  label="age"
                  name="age"
                  value={age}
                  onChange={this.handleChange}
                  required
                  variant="outlined"
                />
              </Box>

              {/* Кннопка подтверждения */}
                <Button
                  type="submit"
                  disabled={!valid}
                  variant="contained"
                  sx={{
                    ...(valid && { backgroundColor: 'success.main', '&:hover': {backgroundColor: 'success.dark'}}),
                    '&.Mui-disabled': { backgroundColor: 'error.main', color: 'error.contrastText', opacity: 0.8,}
                  }}
                >
                  Post data
                </Button>
            </Stack>
          </form>
      </Box>
    );
  }
}

export default ClassComponent;