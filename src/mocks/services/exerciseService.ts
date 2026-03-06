const createExercise = (id: number) => ({
  id,
  creationTime: '2023-10-30T13:40:29.000Z',
  creationUser: 3,
  updateTime: '2023-10-30T13:40:29.000Z',
  updateUser: 3,
  isReady: 1,
  isPublic: 1,
  isActive: 1,
  name: `Ejercicio ${id}`,
  type: 'pdf',
  pdfFile: { id: 2, filename: 'archivo1.pdf', type: 'pdf' },
  thumbnailId: 1,
  programs: '1',
})

export default (server: any) => {
  server.get('/professional/exercises', () => ({
    status: 200,
    error: false,
    data: {
      exercises: [...Array(5).keys()].map((i) => createExercise(++i)),
      totalItems: 10,
    },
  }))

  server.get('/professional/exercises/:exerciseId', () => ({
    status: 200,
    error: false,
    data: {
      exercise: {
        id: 3,
        creationTime: '2023-10-30T13:40:29.000Z',
        updateTime: '2023-10-30T13:40:29.000Z',
        creationUser: {
          id: 3,
          email: 'profesional@gmail.com',
          creationTime: '2023-10-09T08:54:22.000Z',
          updateTime: '2023-11-15T08:36:46.018Z',
          isActive: 1,
          isReady: 1,
          type: 'pro',
          firstName: 'Profesional',
          lastName: 'Nuevo',
          sex: 'male',
          avatarId: null,
          userId: null,
          motherNames: null,
          motherPhone: null,
          motherEmail: null,
          fatherNames: null,
          fatherPhones: null,
          fatherEmail: null,
          birthDate: null,
          nutritionFile: null,
          activityFile: null,
          hospitalId: 1,
        },
        updateUser: {
          id: 3,
          email: 'profesional@gmail.com',
          creationTime: '2023-10-09T08:54:22.000Z',
          updateTime: '2023-11-15T08:36:46.018Z',
          isActive: 1,
          isReady: 1,
          type: 'pro',
          firstName: 'Profesional',
          lastName: 'Nuevo',
          sex: 'male',
          avatarId: null,
          userId: null,
          motherNames: null,
          motherPhone: null,
          motherEmail: null,
          fatherNames: null,
          fatherPhones: null,
          fatherEmail: null,
          birthDate: null,
          nutritionFile: null,
          activityFile: null,
          hospitalId: 1,
        },
        isActive: 1,
        isReady: 1,
        isPublic: 1,
        name: 'Ejercicio nuevo',
        type: 'pdf',
        youtubeId: 'j_bHvABiAUg',
        pdfFile: { id: 2, filename: 'archivo1.pdf', type: 'pdf' },
        thumbnailId: 1,
      },
    },
  }))

  // {
  //   "isActive": 1,
  //   "isReady": 1,
  //   "isPublic": 1,
  //   "name": "Ejercicio nuevo",
  //   "type": "pdf",
  //   "pdfFile": 1
  // }
  server.put('/professional/exercises/:exerciseId', () => ({
    status: 200,
    error: false,
    data: {
      exercise: {
        id: 3,
        creationTime: '2023-10-30T13:40:29.000Z',
        updateTime: '2023-11-16T13:02:40.000Z',
        creationUser: 3,
        updateUser: 1,
        isActive: 1,
        isReady: 1,
        isPublic: 1,
        name: 'Ejercicio nuevo',
        type: 'pdf',
        youtubeId: 'j_bHvABiAUg',
        pdfFile: { id: 2, filename: 'archivo1.pdf', type: 'pdf' },
        thumbnailId: null,
      },
    },
  }))

  server.delete('/professional/exercises/:exerciseId', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "isActive": 1,
  //   "isReady": 1,
  //   "isPublic": 1,
  //   "name": "Ejercicio nuevo",
  //   "type": "pdf",
  //   "pdfFile": 1
  // }
  server.post('/professional/exercises', (/*schema, request*/) => {
    return {
      status: 200,
      error: false,
      data: {
        exercise: {
          isActive: 1,
          isReady: 1,
          isPublic: 1,
          name: 'Ejercicio nuevo',
          type: 'pdf',
          pdfFile: { id: 2, filename: 'archivo1.pdf', type: 'pdf' },
          creationUser: 1,
          updateUser: 1,
          youtubeId: 'j_bHvABiAUg',
          thumbnailId: null,
          id: 4,
          creationTime: '2023-11-16T13:07:46.000Z',
          updateTime: '2023-11-16T13:07:46.000Z',
        },
      },
    }
  })
}
