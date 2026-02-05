import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000" }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getUser: builder.query<any,void>({
      query: () => "/me",
      providesTags: ["User"],
    }),
    updateUser: builder.mutation({
      query: (data) => {
        return ({
          url: "/update",
          method: "PATCH",
          body: data,
        });
      },
      invalidatesTags:["User"],
    }),
    login: builder.mutation({
      query: (data) => ({
        url: "/login",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
    logout: builder.mutation({
      query: () => {
        return {
          url: "/logout",
          method: "PATCH",
        };
      },
      invalidatesTags: ["User"],
    }),
  }),
});

export const { useGetUserQuery, useUpdateUserMutation,useLoginMutation, useLogoutMutation } = userApi;
