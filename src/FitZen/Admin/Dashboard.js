import React, { useContext } from 'react'
import { Link, Outlet } from 'react-router-dom'
import { loginData } from '../../App'
import AdminLogin from './AdminLogin'

const Dashboard = () => {

  const [login,setLogin]= useContext(loginData)

  if(login) {

    return (
    <section className='container-fluid '>

        <div className='row'>
            <aside className='col-lg-3'>

                <Link to={''}>
                <button className='btn ' style={{color:'teal'}}><h1>Admin Dashboard</h1></button>
                </Link>

                <Link to={`addclass`}>
                <button>Add Class</button>
                </Link>
                

                 <Link to={`viewclasses`}>
                 <button>View Classes</button>
                 </Link>

                  <Link to={`addschedule`}>
                  <button>Add Schedule</button>
                  </Link>

                   <Link to={`viewschedules`}>
                   <button>View Schedules</button>
                   </Link>

                  <Link to={`addtrainer`}>
                    <button>Add Trainer</button>
                  </Link>

                   <Link to={`viewtrainer`}>
                     <button>View Trainers</button>
                    </Link>

                  <Link to={`viewenquiries`}>
                      <button>View Enquiries</button>
                   </Link>

                


            </aside>

            <div className='col-lg-9'>
              <Outlet />


            </div>

        </div>


    </section>
  )

  }

  else {
    return <AdminLogin />
  }


  
}

export default Dashboard