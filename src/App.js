import { useSelector } from 'react-redux';
import Counter from './components/Counter';
import Header from './components/Header';
import Auth from './components/Auth';
import UserProile from './components/UserProfile'


function App() { 
//  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth.isAuthenticated)
  
  return (
    <>
      <Header />
      {!auth && <Auth /> }
      {auth && <UserProile/>}
      <Counter />
    </>
  );
}

export default App;
