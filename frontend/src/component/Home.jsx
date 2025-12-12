import {React, useEffect, useMemo ,useState} from 'react';
import AxiosInstance from './axios';
import { MaterialReactTable } from 'material-react-table';
import  Dayjs  from 'dayjs';
import { MenuItem } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {

  const[myData,setMyData] = useState()
  const[loading,setLoading] = useState(true)

  const GetData = () => {
    AxiosInstance.get(`project/`).then((res) => {
      setMyData(res.data)
      console.log(res.data);
      setLoading(false)
    });
  };

  useEffect(() => {
    GetData();
  }, []);

  const data = [
    {
      name: { firstName: 'John', lastName: 'Doe' },
      address: '261 Erdman Ford',
      city: 'East Daphne',
      state: 'Kentucky',
    },
    {
      name: { firstName: 'Jane', lastName: 'Doe' },
      address: '769 Dominic Grove',
      city: 'Columbus',
      state: 'Ohio',
    },
    {
      name: { firstName: 'Joe', lastName: 'Doe' },
      address: '566 Brakus Inlet',
      city: 'South Linda',
      state: 'West Virginia',
    },
    {
      name: { firstName: 'Kevin', lastName: 'Vandy' },
      address: '722 Emie Stream',
      city: 'Lincoln',
      state: 'Nebraska',
    },
    {
      name: { firstName: 'Joshua', lastName: 'Rolluffs' },
      address: '32188 Larkin Turnpike',
      city: 'Charleston',
      state: 'South Carolina',
    },
  ];

  const columns = useMemo(
    () => [
      { accessorKey:'name' , header: 'Name', size: 150 },
      { accessorKey: 'status', header: 'Status', size: 150 },
      { accessorKey: 'comments', header: 'Comments', size: 200 },
      { accessorFn: (row) => Dayjs(row.start_date).format('DD-MM-YYYY'), header: 'Start_date', size: 150 },
      { accessorFn: (row) => Dayjs(row.end_date).format('DD-MM-YYYY'), header: 'End_date', size: 150 },
    ],
    [],
  );

  return (
    <div> 
      { loading ?  <p> Loading data....</p>:
        <MaterialReactTable columns={columns} data={myData} 
         enableRowActions
      renderRowActionMenuItems={({ row }) => [
        <MenuItem key="edit" onClick={() => console.info('Edit')} component={Link} to={`edit/${row.original.id}`}>
          Edit
        </MenuItem>,
        <MenuItem key="delete" onClick={() => console.info('Delete')} component={Link} to={`delete/${row.original.id}`}>
          Delete
        </MenuItem>,
      ]}
        
        
        
        />
      }
    </div>
  )
}

export default Home
