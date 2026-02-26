import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from '../pages/about/About'
import Home from '../pages/home/Home'
import FederationBoard from '../pages/federation/FederationBoard'
import Accreditation from '../pages/accreditation/Accreditation'
import News from '../pages/news/News'
import NewsDetail from '../pages/newsDetail/NewsDetail'
import Playerhcp from '../pages/playerhcp/Playerhcp'
import Contact from '../pages/contact/Contact'
import Club from '../pages/club/Club'
import Tournament from '../pages/tournament/Tournament'
import Results from '../pages/results/Results'
import ResultsDetail from '../pages/resultsDetail/ResultsDetail'
import Events from '../pages/events/Events'
import NationalTeam from '../pages/nationalTeam/NationalTeam'
import WomenTeam from '../pages/women/WomenTeam'

const MyRouter = () => {
    return (
        <Routes>
            <Route path='' element={<Home />} />
            <Route path='about' element={<About />} />
            <Route path='board' element={<FederationBoard />} />
            <Route path='accreditation' element={<Accreditation />} />
            <Route path='news' element={<News />} />
            <Route path='news/:id' element={<NewsDetail />} />
            <Route path='hcp' element={<Playerhcp />} />
            <Route path='contact' element={<Contact />} />
            <Route path='club' element={<Club />} />
            <Route path='tournament' element={<Tournament />} />
            <Route path='results' element={<Results />} />
            <Route path='results/:id' element={<ResultsDetail />} />
            <Route path='events' element={<Events />} />
            <Route path='national' element={<NationalTeam />} />
            <Route path='women' element={<WomenTeam />} />

        </Routes>
    )
}

export default MyRouter