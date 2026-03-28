import GeneralInformationContainer from './components/GeneralInformationContainer'
import EducationContainer from './components/EducationContainer'
import WorkExperienceContainer from './components/WorkExperienceContainer'

import './styles/global-style.css'

function App() {

  return (
    <div id='main-container'>
      <GeneralInformationContainer />
      <EducationContainer />
      <WorkExperienceContainer />
    </div>
  )
}

export default App
