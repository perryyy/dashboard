import {
  DataGrid,
  type GridColDef
} from '@mui/x-data-grid'
import { Box, Chip } from '@mui/material'

export interface Device {
  id: string
  name: string
  status: 'online' | 'offline'
  type: string
}

const rows: Device[] = [
  { id: '1', name: 'Device-001', status: 'online', type: 'Gateway' },
  { id: '2', name: 'Device-002', status: 'offline', type: 'Sensor' },
]

const columns: GridColDef<Device>[] = [
  { field: 'name', headerName: 'Name', flex: 1 },
  { field: 'type', headerName: 'Type', width: 150 },
  {
    field: 'status',
    headerName: 'Status',
    width: 120,
    renderCell: (params) => (
      <Chip
        label={params.value}
        color={params.value === 'online' ? 'success' : 'default'}
        size="small"
      />
    ),
  },
]

const DeviceTable = () => {
  return (
    <Box height={400}>
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        pageSizeOptions={[5, 10, 20]}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
        }}
      />
    </Box>
  )
}

export default DeviceTable
