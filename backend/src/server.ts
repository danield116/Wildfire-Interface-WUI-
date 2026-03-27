import cors from "cors";
import express from "express";
import { z } from "zod";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

app.get("/healthz", (_req, res) => {
  res.json({ ok: true });
});

const FwiResponseSchema = z.object({
  region: z.string(),
  fwi: z.number().nullable(),
  rating: z.enum(["critical", "advisory", "test", "unknown"]),
  updatedAt: z.string()
});

app.get("/api/fwi/current", (_req, res) => {
  // TODO: Replace with 433 MHz transmitter CSV ingest + Canadian FWI computation.
  // For now we return a mock score so the frontend wiring is complete.
  const payload: z.infer<typeof FwiResponseSchema> = {
    region: "Chipewyan Lake, AB",
    fwi: 27.4,
    rating: "critical",
    updatedAt: new Date().toISOString()
  };

  res.json(payload);
});

app.post("/api/fwi/upload-csv", (_req, res) => {
  // TODO: accept CSV file + parse columns (TBD) and compute indices.
  res.status(501).json({
    error: "Not implemented yet",
    hint: "CSV ingest + Canadian FWI calculation will be added once columns are finalized."
  });
});

const port = Number(process.env.PORT ?? 5174);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend listening on http://localhost:${port}`);
});

