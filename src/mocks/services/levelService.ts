export default (server: any) => {
  server.get('/levels?program=:programId', () => ({
    status: 200,
    error: false,
    data: {
      levels: [
        {
          id: 2,
          programId: 5,
          isReady: 1,
          order: 1,
          weeks: 8,
          minChallenges: 2,
        },
        {
          id: 3,
          programId: 4,
          isReady: 1,
          order: 2,
          weeks: 8,
          minChallenges: 2,
        },
        {
          id: 5,
          programId: 5,
          isReady: 1,
          order: 1,
          weeks: 8,
          minChallenges: 2,
        },
        {
          id: 6,
          programId: 5,
          isReady: 1,
          order: 1,
          weeks: 271231,
          minChallenges: 2,
        },
        {
          id: 7,
          programId: 5,
          isReady: 1,
          order: 1,
          weeks: 8,
          minChallenges: 2,
        },
      ],
    },
  }))

  server.get('/levels/:levelId', () => ({
    status: 200,
    error: false,
    data: {
      level: {
        id: 6,
        programId: 5,
        isReady: 1,
        order: 1,
        weeks: 271231,
        minChallenges: 2,
      },
    },
  }))

  // {
  //   "programId": 6,
  //   "isReady": 1,
  //   "order": 1,
  //   "fileId": 1,
  //   "weeks": 8,
  //   "minChallenges": 2
  // }
  server.put('/levels/:levelId', () => ({
    status: 200,
    error: false,
    data: {
      level: {
        id: 2,
        programId: 6,
        isReady: 1,
        order: 1,
        weeks: 8,
        minChallenges: 2,
        fileId: 1,
      },
    },
  }))

  server.delete('/levels/:levelId', () => ({
    status: 200,
    error: false,
    data: null,
  }))

  // {
  //   "programId": 8,
  //   "isReady": 1,
  //   "order": 1,
  //   "fileId": 1,
  //   "weeks": 8,
  //   "minChallenges": 2
  // }
  server.post('/levels', () => ({
    status: 200,
    error: false,
    data: {
      level: {
        programId: 8,
        isReady: 1,
        order: 1,
        fileId: 1,
        weeks: 8,
        minChallenges: 2,
        id: 8,
      },
    },
  }))

  server.post('/levels/:levelId/assign/:exerciseId', () => ({
    status: 200,
    error: false,
    data: {
      levelExercise: {
        levelId: 2,
        exerciseId: 3,
        order: 3,
        id: 7,
      },
    },
  }))

  // {
  //   "exercises": [
  //     {
  //       "id": 5,
  //       "order": 2
  //     },
  //     {
  //       "id": 6,
  //       "order": 1
  //     }
  //   ]
  // }
  server.post('/levels/:levelId/reorder', () => ({
    status: 200,
    error: false,
    data: {
      levelExercises: [
        {
          id: 5,
          levelId: 2,
          exerciseId: {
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
            youtubeId: null,
            pdfFile: 1,
            thumbnailId: null,
          },
          order: 2,
        },
        {
          id: 6,
          levelId: 2,
          exerciseId: {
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
            youtubeId: null,
            pdfFile: 1,
            thumbnailId: null,
          },
          order: 1,
        },
        {
          id: 7,
          levelId: 2,
          exerciseId: {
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
            youtubeId: null,
            pdfFile: 1,
            thumbnailId: null,
          },
          order: 3,
        },
      ],
    },
  }))

  server.delete('/levels/exercise/:exerciseId', () => ({
    status: 200,
    error: false,
    data: {
      levelExercises: [
        {
          id: 6,
          levelId: 2,
          exerciseId: 3,
          order: 1,
        },
        {
          id: 7,
          levelId: 2,
          exerciseId: 3,
          order: 2,
        },
      ],
    },
  }))
}
