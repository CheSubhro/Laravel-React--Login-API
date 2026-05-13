

import { BrowserRouter, Route, Routes ,Navigate } from 'react-router-dom'
import './App.css'
import Login from './components/pages/Auth/Login';
import Signup from './components/pages/Auth/Signup';
import Contact from './components/pages/Contact';
import Home from './components/pages/Home'
import Profile from './components/pages/Profile'
import { Layout } from './components/pages/Layout'
import { getToken } from './services/LocalStorageService';


function App() {

	const token = getToken()

	return (
		<>
			<BrowserRouter>
				<Routes>
					<Route path='/' element={<Layout />}>
						<Route index element={<Home />} />
						<Route path ="contact" element={<Contact/>}/>
						<Route path ="signup" element={<Signup/>}/>
						<Route path="login" element={!token ? <Login /> : <Navigate to="/Profile" />} />
						<Route path="/profile" element={ <Profile />} />
					</Route>
					
				</Routes>
			</BrowserRouter>
		</>
	);
}

export default App;
