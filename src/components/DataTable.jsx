import { DataGrid } from "@mui/x-data-grid";
import { Box, TextField, Typography } from "@mui/material";
import { useMemo, useState } from "react";

export default function DataTable({
  rows,
  total,
  selectedId,
  onSelect,
  loading,
}) {
  const [filter, setFilter] = useState("");

  const filteredRows = useMemo(() => {
    return rows.filter((r) =>
      r.projectName.toLowerCase().includes(filter.toLowerCase()),
    );
  }, [rows, filter]);

  const columns = [
    {
      field: "projectName",
      headerName: "Project Name",
      minWidth: 180,
      flex: 1,
      renderCell: (params) => <span title={params.value}>{params.value}</span>,
    },
    { field: "latitude", headerName: "Latitude", width: 120 },
    { field: "longitude", headerName: "Longitude", width: 120 },
    { field: "status", headerName: "Status", width: 120 },
    {
      field: "lastUpdated",
      headerName: "Last Updated",
      width: 160,
      valueFormatter: (params) => {
        const d = new Date(params.value);
        return isNaN(d.getTime()) ? "-" : d.toLocaleDateString();
      },
    },
  ];

  return (
    <Box
      height={550}
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
        Geolocation Data
      </Typography>
      <TextField
        fullWidth
        size="small"
        placeholder="Filter by project name..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        sx={{ mb: 1, width: "49%" }}
      />

      <DataGrid
        rows={filteredRows}
        columns={columns}
        loading={loading}
        getRowId={(row) => row.id}
        rowCount={total}
        paginationMode="server"
        pageSizeOptions={[50, 100]}
        sortingOrder={["asc", "desc"]}
        disableRowSelectionOnClick
        onRowClick={(params) => onSelect(params.row.id)}
        getRowClassName={(params) =>
          params.row.id === selectedId ? "selected-row" : ""
        }
      />
    </Box>
  );
}
