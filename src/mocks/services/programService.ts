export default (server: any) => {
  server.get('/programs?mine=:mine&page=:page&limit=:limit', () => ({
    status: 200,
    error: false,
    data: {
      programs: [
        {
          id: 4,
          creationTime: '2023-10-05T05:07:58.000Z',
          creationUser: 1,
          updateTime: '2023-10-09T07:21:16.000Z',
          updateUser: 3,
          isReady: 1,
          isPublic: 1,
          name: 'Nombre de Programa',
          description: 'Descripción Programa',
          category: 'Categoria',
          patients: '3',
        },
        {
          id: 5,
          creationTime: '2023-10-05T06:42:08.000Z',
          creationUser: 1,
          updateTime: '2023-10-05T06:42:08.000Z',
          updateUser: 1,
          isReady: 1,
          isPublic: 1,
          name: 'Nombre de Programa',
          description: 'Descripción Programa',
          category: 'Nueva Categoria',
          patients: '1',
        },
        {
          id: 6,
          creationTime: '2023-10-05T06:42:40.000Z',
          creationUser: 1,
          updateTime: '2023-10-05T06:42:40.000Z',
          updateUser: 1,
          isReady: 1,
          isPublic: 1,
          name: 'Nombre de Programa',
          description: 'Descripción Programa',
          category: 'Grande',
          patients: '0',
        },
        {
          id: 7,
          creationTime: '2023-10-05T06:43:56.000Z',
          creationUser: 1,
          updateTime: '2023-10-05T06:43:56.000Z',
          updateUser: 1,
          isReady: 1,
          isPublic: 1,
          name: 'Nombre de Programa',
          description: 'Descripción Programa',
          category: 'Pequeño',
          patients: '0',
        },
        {
          id: 8,
          creationTime: '2023-10-05T06:51:12.000Z',
          creationUser: 1,
          updateTime: '2023-10-05T06:51:12.000Z',
          updateUser: 1,
          isReady: 1,
          isPublic: 1,
          name: 'Nombre de Programa',
          description: 'Descripción Programa',
          category: 'Nueva Grande',
          patients: '0',
        },
      ],
      totalItems: 5,
    },
  }))

  server.get('/programs/:programId', () => ({
    status: 200,
    error: false,
    data: {
      program: {
        id: 4,
        creationTime: '2023-10-05T05:07:58.000Z',
        updateTime: '2023-10-09T07:21:16.000Z',
        creationUser: 1,
        updateUser: 3,
        isReady: 1,
        isPublic: 1,
        name: 'Nombre de Programa',
        description: 'Descripción Programa',
        category: 'Categoria',
      },
    },
  }))

  // {
  //   "isReady": 1,
  //   "isPublic": 1,
  //   "name": "Nombre de Programa",
  //   "description": "Descripción Programa",
  //   "category": "Categoria"
  // }
  server.put('/programs/:programId', () => ({
    status: 200,
    error: false,
    data: {
      program: {
        id: 4,
        creationTime: '2023-10-05T05:07:58.000Z',
        updateTime: '2023-11-16T12:54:23.000Z',
        creationUser: 1,
        updateUser: 1,
        isReady: 1,
        isPublic: 1,
        name: 'Nombre de Programa',
        description: 'Descripción Programa',
        category: 'Categoria',
      },
    },
  }))

  server.delete('/programs/:programId', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "isReady": 1,
  //   "isPublic": 1,
  //   "name": "Nombre de Programa",
  //   "description": "Descripción Programa",
  //   "category": "Categoria"
  // }
  server.post('/programs', () => ({
    status: 200,
    error: false,
    data: {
      program: {
        isReady: 1,
        isPublic: 1,
        name: 'Nombre de Programa',
        description: 'Descripción Programa',
        category: 'Categoria',
        creationUser: 1,
        updateUser: 1,
        id: 9,
        creationTime: '2023-11-16T12:58:02.000Z',
        updateTime: '2023-11-16T12:58:02.000Z',
      },
    },
  }))
}
