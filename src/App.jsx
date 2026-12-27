import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Team from './components/Team.jsx'
import Sponsors from './components/Sponsors.jsx'
import Media from './components/Media.jsx'
import Updates from './components/Updates.jsx'
import Contact from './components/Contact.jsx'
import Hebrew from './components/Hebrew.jsx'
import Footer from './components/Footer.jsx'
import { usePage } from './router.js'

const pages = {
  about: About,
  team: Team,
  sponsors: Sponsors,
  media: Media,
  updates: Updates,
  contact: Contact,
  he: Hebrew,
}

export default function App({ initialPage }) {
  const page = usePage(initialPage)
  const Page = pages[page]

  return (
    <>
      <Header page={page} />
      {Page ? (
        <main className="page" key={page}>
          <Page />
        </main>
      ) : (
        <main className="home" key="home">
          <Home />
        </main>
      )}
      <Footer />
    </>
  )
}
