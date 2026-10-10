let accessToken: string | null = null;

export const tokenStorage = {
  getToken: (): string | null => accessToken,
  setToken: (token: string | null): void => {
    accessToken = token;
  },
};

