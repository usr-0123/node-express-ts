export const getStatus = () => ({
    status: "UP",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
});