import { baseApi } from './baseApi'
import type {
  CreateWorkEntryDto,
  UpdateWorkEntryDto,
  WorkEntry,
  WorkEntryQuery,
} from '../types/work-entry'

export const workEntriesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWorkEntries: build.query<WorkEntry[], WorkEntryQuery | void>({
      query: (params) => ({ url: '/work-entries', params: params ?? undefined }),
      providesTags: (result) =>
        result
          ? [
              ...result.map((e) => ({ type: 'WorkEntry' as const, id: e.id })),
              { type: 'WorkEntry' as const, id: 'LIST' },
            ]
          : [{ type: 'WorkEntry' as const, id: 'LIST' }],
    }),
    createWorkEntry: build.mutation<WorkEntry, CreateWorkEntryDto>({
      query: (body) => ({ url: '/work-entries', method: 'POST', body }),
      invalidatesTags: [{ type: 'WorkEntry', id: 'LIST' }],
    }),
    updateWorkEntry: build.mutation<
      WorkEntry,
      { id: string; patch: UpdateWorkEntryDto }
    >({
      query: ({ id, patch }) => ({
        url: `/work-entries/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (_res, _err, arg) => [
        { type: 'WorkEntry', id: arg.id },
        { type: 'WorkEntry', id: 'LIST' },
      ],
    }),
    deleteWorkEntry: build.mutation<void, string>({
      query: (id) => ({ url: `/work-entries/${id}`, method: 'DELETE' }),
      invalidatesTags: (_res, _err, id) => [
        { type: 'WorkEntry', id },
        { type: 'WorkEntry', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetWorkEntriesQuery,
  useCreateWorkEntryMutation,
  useUpdateWorkEntryMutation,
  useDeleteWorkEntryMutation,
} = workEntriesApi
