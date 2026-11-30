const config = {
  apiBase:
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8787/api/v1",
  healthUrl:
    process.env.NEXT_PUBLIC_HEALTH_URL || "http://localhost:8787/health",
  tokenStorageKey: "fwh-auth-token",
};

export default config;
