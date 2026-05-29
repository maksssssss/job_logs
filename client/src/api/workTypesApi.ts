import { baseApi } from './baseApi'
import type { WorkType } from '../types/work-type'

export interface CreateWorkTypeDto {
  name: string
  unit: string
}

export type UpdateWorkTypeDto = Partial<CreateWorkTypeDto>

export const workTypesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getWorkTypes: build.query<WorkType[], void>({
      query: () => '/work-types',
      providesTags: (result) =>
        result
          ? [
              ...result.map((wt) => ({ type: 'WorkType' as const, id: wt.id })),
              { type: 'WorkType' as const, id: 'LIST' },
            ]
          : [{ type: 'WorkType' as const, id: 'LIST' }],
    }),
    createWorkType: build.mutation<WorkType, CreateWorkTypeDto>({
      query: (body) => ({ url: '/work-types', method: 'POST', body }),
      invalidatesTags: [{ type: 'WorkType', id: 'LIST' }],
    }),
    updateWorkType: build.mutation<
      WorkType,
      { id: string; patch: UpdateWorkTypeDto }
    >({
      query: ({ id, patch }) => ({
        url: `/work-types/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: (_res, _err, arg) => [
        { type: 'WorkType', id: arg.id },
        { type: 'WorkType', id: 'LIST' },
      ],
    }),
    deleteWorkType: build.mutation<void, string>({
      query: (id) => ({ url: `/work-types/${id}`, method: 'DELETE' }),
      invalidatesTags: (_res, _err, id) => [
        { type: 'WorkType', id },
        { type: 'WorkType', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetWorkTypesQuery,
  useCreateWorkTypeMutation,
  useUpdateWorkTypeMutation,
  useDeleteWorkTypeMutation,
} = workTypesApi
