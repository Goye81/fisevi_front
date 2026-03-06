const user = {
  id: 1,
  email: 'email@gmail.com',
  creationTime: '2023-10-02T11:45:48.199Z',
  updateTime: '2023-11-13T09:40:06.000Z',
  isActive: 1,
  isReady: 1,
  type: 'pro',
  firstName: 'Admin',
  lastName: 'Admin',
  sex: 'male',
  avatarId: null,
  userId: null,
  motherNames: null,
  motherPhone: null,
  motherEmail: null,
  fatherNames: null,
  fatherPhones: null,
  fatherEmail: null,
  birthDate: '1991-10-02T11:45:48.199Z',
  nutritionFile: null,
  activityFile: null,
  hospitalId: 1,
}

export default (server: any) => {
  // {
  //   "email": "email@gmail.com",
  //   "password": "contraseñaPrueba"
  // }
  server.post('/auth/login', () => {
    return {
      status: 200,
      error: false,
      data: {
        user,
        tokens: {
          access: {
            token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwMDE0MDIzOSwiZXhwIjoxNzAwMTQyMDM5LCJ0eXBlIjoiYWNjZXNzIn0.wj8U8rdT_uW1_FWSYywEefK9KCYA8YSCkO6Qu3XfPm0',
            expires: '2023-11-16T13:40:39.100Z',
          },
          refresh: {
            token:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwMDE0MDIzOSwiZXhwIjoxNzAyNzMyMjM5LCJ0eXBlIjoicmVmcmVzaCJ9.ksRBfDAtjRPtCcdCvbojCx0sXtPnoQ0RyUypCnwk93E',
            expires: '2023-12-16T13:10:39.101Z',
          },
        },
      },
    }
  })

  // {
  //   "refreshToken": "{{refresh_token}}"
  // }
  server.post('/auth/refresh-token', () => ({
    status: 200,
    error: false,
    data: {
      tokens: {
        access: {
          token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwMDE0MDU1MCwiZXhwIjoxNzAwMTQyMzUwLCJ0eXBlIjoiYWNjZXNzIn0.mhssREI2d56IFlAKlSgvUA-GUuQvbUvitBG-8e-m27M',
          expires: '2023-11-16T13:45:50.387Z',
        },
        refresh: {
          token:
            'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsImlhdCI6MTcwMDE0MDU1MCwiZXhwIjoxNzAyNzMyNTUwLCJ0eXBlIjoicmVmcmVzaCJ9.n__w0le1LdS7cgqY_FEhecnLy7AITwxNPdYV76mhpKY',
          expires: '2023-12-16T13:15:50.389Z',
        },
      },
    },
  }))

  // {
  //   "refreshToken": "{{refresh_token}}"
  // }
  server.post('/auth/logout', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "email": "email@gmail.com"
  // }
  server.post('/auth/forgot-password', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  // }
  server.post('/auth/check-reset-password-token', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  // }
  server.post('/auth/check-complete-profile-token', () => ({
    status: 200,
    error: false,
    data: {
      user,
    },
  }))

  // {
  // "token": "{{reset_token}}",
  // "password": "contraseñaPrueba",
  // "confirmPassword": "contraseñaPrueba"
  // }
  server.post('/auth/reset-password', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
  //   "password": "contraseñaPrueba",
  //   "confirmPassword": "contraseñaPrueba"
  //   "avatarId": 1,
  // }
  server.post('/auth/complete-profile', () => ({
    status: 200,
    error: false,
    data: {},
  }))
}
