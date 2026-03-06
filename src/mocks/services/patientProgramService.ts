import Program from '@/models/patient/Program'
import ProgramLevel from '@/models/patient/ProgramLevel'
import LevelExercise from '@/models/patient/LevelExercise'

export default (server: any) => {
  server.get('/patient/assigned-programs', () => ({
    status: 200,
    error: false,
    data: {
      programs: [
        new Program({
          id: 3,
          startAt: '2023-11-20T05:07:58.000Z',
          finishAt: '2023-11-30T07:21:16.000Z',
          name: 'Programa 1',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nisl.',
          thumbnailId: 1,
          level: {
            current: 5,
            total: 6,
          },
          status: 0,
        }),

        // new Program({
        //   id: 4,
        //   startAt: '2023-10-05T05:07:58.000Z',
        //   finishAt: '2023-10-09T07:21:16.000Z',
        //   name: 'Programa 2',
        //   description:
        //     'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nisl.',
        //   thumbnailId: 1,
        //   level: {
        //     current: 1,
        //     total: 5,
        //   },
        //   status: 2,
        // }),

        new Program({
          id: 5,
          startAt: '2023-10-05T05:07:58.000Z',
          finishAt: '2023-10-09T07:21:16.000Z',
          name: 'Programa 3',
          description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nisl.',
          thumbnailId: 1,
          level: {
            current: 6,
            total: 6,
          },
          status: 3,
        }),
      ],
    },
  }))

  server.get('/patient/assigned-programs/:patientProgramId', () => ({
    status: 200,
    error: false,
    data: {
      program: new Program({
        id: 4,
        startAt: '2023-10-05T05:07:58.000Z',
        finishAt: '2023-10-09T07:21:16.000Z',
        name: 'Nombre de Programa',
        description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla euismod, nisl eget aliquam ultricies, nunc nisl aliquet nunc, eget aliquam nisl nunc eget nisl.',
        thumbnailId: 1,
        // level: {
        //   current: 2,
        //   total: 6,
        // },
        // status: 1,
      }),

      levels: [
        new ProgramLevel({
          id: 1,
          order: 1,
          weeks: 2,
          finishedAt: '2023-10-09T07:21:16.000Z',
          isRated: false,
          sessionId: 1,
          exercises: [
            new LevelExercise({
              id: 1,
              name: 'Explicacion del reto',
              thumbnailId: 1,
              type: 'pdf',
              pdfFile: {
                id: 2,
                fileName: 'dummy.pdf',
                type: 'application/pdf',
              },
            }),
            new LevelExercise({
              id: 2,
              name: 'Ejercicio 1.2',
              thumbnailId: 1,
              type: 'you',
              // url: 'https://www.youtube.com/watch?v=6tZbJ7Kn6oU',
              videoId: 'yci475Vwc10',
            }),
          ],
        }),
        new ProgramLevel({
          id: 2,
          order: 2,
          weeks: 2,
          finishedAt: null,
          isRated: false,
          sessionId: null,
          exercises: [
            new LevelExercise({
              id: 3,
              name: 'Ejercicio 2.1',
              thumbnailId: 1,
              type: 'pdf',
              pdfFile: {
                id: 2,
                fileName: 'dummy.pdf',
                type: 'application/pdf',
              },
            }),
            new LevelExercise({
              id: 4,
              name: 'Ejercicio 2.2',
              type: 'you',
              thumbnailId: 1,
              videoId: '6tZbJ7Kn6oU',
            }),
          ],
        }),
        new ProgramLevel({
          id: 3,
          order: 3,
          weeks: 2,
          finishedAt: '2023-10-09T07:21:16.000Z',
          isRated: true,
          sessionId: 2,
          exercises: [
            new LevelExercise({
              id: 5,
              name: 'Ejercicio 3.1',
              thumbnailId: 1,
              type: 'pdf',
              pdfFile: {
                id: 2,
                fileName: 'dummy.pdf',
                type: 'application/pdf',
              },
            }),
            new LevelExercise({
              id: 5,
              name: 'Ejercicio ·.2',
              type: 'you',
              thumbnailId: 1,
              videoId: '6tZbJ7Kn6oU',
            }),
          ],
        }),
      ],
    },
  }))

  server.post('/patient/level/:levelId/session', () => ({
    status: 200,
    error: false,
    data: {
      session: {
        id: 1,
      },
    },
  }))

  server.post('/patient/session/:sessionId/rating', () => ({
    status: 200,
    error: false,
    data: null,
  }))
}
