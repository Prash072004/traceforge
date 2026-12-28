import app from "./app.js";
const PORT = Number(process.env.PORT || 4001);
app.listen(PORT, () => {
    console.log(`TraceForge Ingestion running on port ${PORT}`);
});