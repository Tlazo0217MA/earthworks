import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import {Header,Footer} from './components'
import * as P from './pages'
import './index.css'
createRoot(document.getElementById('root')).render(<BrowserRouter><Header/><Routes>
{[['/',P.Home],['/about',P.About],['/services',P.Services],['/services/:slug',P.Service],['/projects',P.Projects],['/projects/:slug',P.Project],['/team',P.Team],['/contact',P.Contact],['*',P.NotFound]].map(([path,C])=><Route key={path} path={path} element={<C/>}/>)}
</Routes><Footer/></BrowserRouter>)
