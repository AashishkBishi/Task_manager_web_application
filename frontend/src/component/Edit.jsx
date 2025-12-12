import {React,useEffect,useState} from 'react'
import {Box,Button, Typography} from '@mui/material'
import MYTextFields from './forms/MyTextFields'
import MyMultilineTextFields from './forms/MyMultilineTextFields'
import MySelectFields from './forms/MySelectFields'
import { useForm } from 'react-hook-form'
import MyDatePickerFields from './forms/MyDatePickerFields'
import AxiosInstance from './axios'
import Dayjs from 'dayjs'
import {useNavigate,useParams} from 'react-router-dom'
import MyMultiSelectFields from './forms/MyMultiSelectFields'

const Edit = () => {
    
  const MyParam =useParams()
   
  const MyId = MyParam.id
  const [projectmanager, setProjectmanager] = useState([]) 
  const [employees, setEmployees] = useState([])  
  const[loading,setLoading] = useState(true)

  const hardcoded_options=[
   {id:'',name:'none'},
   {id:'open',name:'open'},
   {id:'in progress',name:'in progress'},
   {id:'completed',name:'completed'},
  ]

   const GetData = () => {
      AxiosInstance.get(`projectmanager/`).then((res) => {
      setProjectmanager(res.data)
      console.log(res.data);
   });
   AxiosInstance.get(`employees/`).then((res) => {
      setEmployees(res.data)
      console.log(res.data);
      
    });

    AxiosInstance.get(`project/${MyId}`).then((res) => {
      
      console.log(res.data);
      setValue('name',res.data.name)
      setValue('status',res.data.status)
      setValue('employees',res.data.employees)
      setValue('projectmanager',res.data.projectmanager)
      setValue('comments',res.data.comments)
      setValue('start_date',Dayjs(res.data.start_date))
      setValue('end_date',Dayjs(res.data.end_date))
      setLoading(false)
      
    });
  };

  useEffect(() => {
    GetData();
  }, []);


   const navigate = useNavigate()
   const defaultValues={
      name:'',
      comments :'',
      status:'',

   }

  const{handleSubmit,setValue,control} = useForm({defaultValues:defaultValues})
   const submission = (data) => {

    const StartDate = Dayjs(data.start_date["$d"]).format("YYYY-MM-DD")
    const EndDate = Dayjs(data.end_date["$d"]).format("YYYY-MM-DD")
    AxiosInstance.put(`project/${MyId}/`,{
      name: data.name,
      projectmanager: data.projectmanager,
      employees : data.employees,
      status : data.status,
      comments : data.comments,
      start_date:StartDate,
      end_date:EndDate,
    })

     .then((res) =>{
       navigate(`/`)
      
     })

   
   }

  return (
    <div>
      { loading ?  <p> Loading data....</p>:
      <form onSubmit={handleSubmit(submission)}>
       <Box sx={{display: 'flex',justifyContent:'space-between',width:'100%',backgroundColor:'#00003f',marginBottom:'10px' }}>
          <Typography sx={{marginLeft: '20px',color: '#fff'}}>
              Create records
          </Typography>
         
       </Box>
       <Box sx={{display: 'flex',width:'100%',boxShadow:3,padding: 4,flexDirection:'column' }}>
            
            <Box sx={{display: 'flex',justifyContent:'space-around' ,marginBottom:'40px'}}> 
                <MYTextFields
                   label="Name"
                   name="name"
                   control={control}
                   placeholder='provide a project name'
                   width={'30%'}
                />

                <MyDatePickerFields
                   label= "Start date"
                   name="start_date"
                   control={control}
                   width={'30%'}
                />

                <MyDatePickerFields
                   label= "End date"
                   name="end_date"
                   control={control}
                   width={'30%'}
                />

            </Box>

            <Box sx={{display: 'flex',justifyContent:'space-around' }}> 
                <MyMultilineTextFields
                   label="Comments"
                   name="comments"
                   control={control}
                   placeholder='provide project comments'
                   width={'30%'}
                />

                <MySelectFields
                   label= "Status"
                   name="status"
                   control={control}
                   width={'30%'}
                   options={hardcoded_options}
                />
                <MySelectFields
                   label= "projectmanager"
                   name="projectmanager"
                   control={control}
                   width={'30%'}
                   options={projectmanager}
                />

               </Box>

               <Box sx={{display: 'flex',justifyContent:'space-around',marginTop:'40px' }}> 
               
                  <MyMultiSelectFields
                     label= "Employees"
                     name="employees"
                     control={control}
                     width={'30%'}
                     options={employees} 
                  />
               </Box>

                <Box sx={{display: 'flex',justifyContent:'space-around' ,marginTop:'40px'}}> 
                  <Button variant='contained' type='submit' sx={{width:'30%'}}>
                       Submit
                  </Button>
                </Box>

      </Box>

       
      </form>
     }
    </div>
  )
}

export default Edit