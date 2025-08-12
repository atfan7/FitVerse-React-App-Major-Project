
import './App.css'

import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import 'bootstrap-icons/font/bootstrap-icons.css';


import Header from './FitZen/Header';
import Footer  from "./FitZen/Footer";
import Hero from "./FitZen/Hero";
import About from './FitZen/About';
import Classes from './FitZen/Classes';
import Trainers from './FitZen/Trainers';
import Schedules from './FitZen/Schedules';
import Routing from './FitZen/Routing';
import NoPage from './FitZen/NoPage';
import StateExample from './Components/Hooks/StateExample';
import MountingExample from './Components/CRUDClass/MountingExample';
import UnMountingExample from './Components/CRUDClass/UnMountingExample';
import SampleUsers from './Components/CRUDClass/SampleUsers';
import StudentsData from './Components/CRUDClass/StudentsData';
import AddStudent from './Components/CRUDClass/AddStudent';
import ViewEnquiries from './FitZen/Admin/ViewEnquiries';
import SendEnquiry from './FitZen/SendEnquiry';
import AddClass from './FitZen/Admin/AddClass';
import ViewClasses from './FitZen/Admin/ViewClasses';
import AddTrainer from './FitZen/Admin/AddTrainer';
import ViewTrainers from './FitZen/Admin/ViewTrainers';
import AddSchedule from './FitZen/Admin/AddSchedule';
import ViewSchedules from './FitZen/Admin/ViewSchedules';
import MainComp from './Components/Context/MainComp';
import { createContext, useState } from 'react';
import Dashboard from './FitZen/Admin/Dashboard';
import MemoExample from './Components/Hooks/MemoExample';
import RefExample from './Components/Hooks/RefExample';
import FormValidationPractice from './Practice Machine Coding/FormValidationPractice';
import ModalPrac from './Practice Machine Coding/ModalPrac';

import WeatherApp from './Practice Machine Coding/WeatherApp';

import TodolistPractice from './Practice Machine Coding/TodolistPractice';

import OtpLoginPractice from './Practice Machine Coding/OtpLoginPractice';


export const loginData =createContext() ;






function App() {

  const [login,setLogin] = useState(false)
  return (
   <main className='container-fluid p-0'>

    

    <loginData.Provider value={[login,setLogin]}>
    
    <Header />
    <Routing />
    
    <Footer />  

    </loginData.Provider>

    {/*

    <FormValidationPractice /> 

    <ModalPrac />  

    <WeatherApp /> 

    <TodoList />

    <TodolistPractice />   

    <OtpLoginPractice />   */}


   </main>
      
    )
    
  
}

export default App;
