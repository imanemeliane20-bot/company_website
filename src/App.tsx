import { Route, Routes } from 'react-router-dom'
import Footer from './Elements/Footer'
import Home from './Home/Home'
import Services from './Services/Services'
import Work from './Work/Work'
import About from './About/About'
import Contact from './Contact/Contact'
import Blogs from './Blogs/Blogs'
import Navbar from './Elements/navbar'
import BlogPost from './Blogs/BlogPost'
import Process from './Process/Process'
import Privacy from './Privacy/Privacy'
import Terms from './Terms-Conditions/Terms'
import LegalNotice from './Legal-notice/LegalNotice'
import RefundPolicy from './RefundPolicy/RefundPolicy'
import CancellationPolicy from './CancellationPolicy/CancellationPolicy'
import CookieConsent from './Elements/CookieConsent'
import GoogleAnalytics from './Elements/GoogleAnalytics'
import ScrollToTop from './Elements/ScrollToTop'
import ComparePackages from './ComparePackages/ComparePackages'
import NotFound from './NotFound/NotFound'



const App = () => {
  return (
    <>
    <ScrollToTop />
    <Navbar />
    <GoogleAnalytics />
    <Routes>      
      <Route path='/' element={<Home />} />
      <Route path='/services' element={<Services />} />
      <Route path='/work' element={<Work />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/blogs' element={<Blogs />} />
      <Route path='/process' element={<Process />} />
      <Route path="/compare-packages" element={<ComparePackages />}/>

      <Route path='/blogs/:slug' element={<BlogPost />} />
      <Route path='/privacy-policy' element={<Privacy />}/>
      <Route path='/terms-&-conditions' element={<Terms />}/>
      <Route path='/legal-notice' element={<LegalNotice />}/>
      <Route path='/refund-policy' element={<RefundPolicy />}/>
      <Route path='/cancellation-policy' element={<CancellationPolicy />}/>




      <Route path='*' element={<NotFound />} />
    </Routes>
      <Footer />
      <CookieConsent />
    </>
  )
}

export default App