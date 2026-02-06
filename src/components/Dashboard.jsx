import { Grid, Pagination, Typography, Box } from "@mui/material";
import { useState } from "react";
import { useProjects } from "../hooks/useProjects";
import DataTable from "./DataTable";
import MapView from "./MapView";

export default function Dashboard() {
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);

  const { rows, total, loading } = useProjects(page, 100);

  return (
    <Box padding={2}>
      {/* Table Section */}
      <Box mb={4}>
        <DataTable
          rows={rows}
          total={total}
          selectedId={selectedId}
          onSelect={setSelectedId}
          loading={loading}
        />

        <Pagination
          count={Math.ceil(total / 100)}
          page={page}
          onChange={(_, p) => setPage(p)}
          sx={{ mt: 2, display: "flex", justifyContent: "center" }}
        />
      </Box>

      {/* Map Section */}
      <Box
        sx={{
          height: "550px",
          width: "100%",
          borderRadius: 2,
          overflow: "hidden",
          border: "1px solid #e0e0e0",
        }}
      >
        <MapView
          projects={rows}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </Box>
    </Box>
  );
}
