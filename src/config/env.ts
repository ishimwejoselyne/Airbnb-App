type EnvString = string | undefined;

export type AppEnv = {
  VITE_APP_NAME: EnvString;
  VITE_API_BASE_URL: EnvString;
};

export const env: AppEnv = {
  VITE_APP_NAME: import.meta.env.VITE_APP_NAME,
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
};

