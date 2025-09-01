import { useEffect, useState } from 'react'; // useState nous permet de creer un getteur et un setteur
import { Routes, Route } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

import TechnoList from './pages/TechnoList';
import TechnoAdd from './pages/TechnoAdd';
import Home from './pages/Home';
import Menu from './components/Menu';
import './css/app.css';

function App() { // l'etat initial des technos c'est un tableau vide. ajoute quelque chose sur useState grace de settechnos
  const [technos, setTechnos] = useState([]) // c'est une fonction nous retourne un tableau qui comporte deux elements un couple 
  useEffect(() => {
    console.log('useEffect with []');
  }, []);

  useEffect(() =>{
    console.log('useEffect []')
  },[technos]);

  function handleAddTechno(techno){ // Pour mettre a disposition un element cette fonction du composant parents app vers son enfant techno add et bien il suffit de le passer comme si c'etiat un attribut html 
    console.log('handleAddTechno', techno);
    setTechnos([...technos, {...techno, techno: uuidv4()}]);
    
  } 

  function handleDeleteTechno(id) {
    setTechnos(technos.filter((tech) => tech.technoid !== id));
  }
                                   
  return (
    <div>
      <Menu />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/add' element={<TechnoAdd handleAddTechno={handleAddTechno} />} />
        <Route path='/list' element={<TechnoList technos={technos} handleDeleteTechno={handleDeleteTechno} />} />
      </Routes>
    </div> 
  );
}

export default App;

// quelque chose qui est passe de parents vers enfant
