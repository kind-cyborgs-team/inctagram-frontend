import { useMutation } from '@tanstack/react-query';
import { baseApi } from '@/shared/api';
import type { SignInRequest, SignInResponse } from '../model/signIn.types';

export async function signInRequest(payload: SignInRequest): Promise<SignInResponse> {
  const { data } = await baseApi.post<SignInResponse>('/auth/login', payload);
  return data;
}

export function useSignInMutation() {
  return useMutation({
    mutationFn: signInRequest,
  });
}
