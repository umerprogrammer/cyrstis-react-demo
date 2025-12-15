import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Crystal } from 'crystis-react';
import { useEffect, useState } from 'react';
import './App.css'


function App() {
  const [count, setCount] = useState(0)
    const [users, setUsers] = useState([]);
 useEffect(() => {
       setUsers([
         { Id: 'ABDEN', Name: 'Maria Weiss', Town: 'Berlin', Country: 'Germany' },
         { Id: 'AXEIS', Name: 'Pedro Alvarez', Town: 'México D.F.', Country: 'Mexico' },
         { Id: 'BENOI', Name: 'Anna Tóth', Town: 'Szeged', Country: 'Hungary' },
         { Id: 'CAZLE', Name: 'Jan Eriksson', Town: 'Mannheim', Country: 'Sweden' },
         { Id: 'DRFOS', Name: 'Giulia Donatelli', Town: 'Milano', Country: 'Italia' },
       ]);
     }, []);

   const cs = new Crystal();

    const showReport = () => {    
       const json = JSON.stringify({ Users: users });
       cs.tjsonstring = json;
       cs.tcode = 'DEMO1';
       cs.tucode = '0000';
        cs.trptfilePath = '../public/reports/CustomerReport1.rpt';
       cs.tSortTableName = 'Users';
       cs.tSortField1 = 'Name';
   
       cs.showReport();
     };

  return (
    <>
    <div>
     <p>Sample1</p>
           <br/>
           <button className="tbn1" onClick={showReport}>Print</button>  &nbsp;
       </div>
       </> 
  )
}

export default App
