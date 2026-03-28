import { useState } from "react"
import '../styles/cv-form.css'

function GeneralInformationForm({ onSubmit, showForm }) {
    const [inputName, setInputName] = useState('John Smith')
    const [inputTitle, setInputTitle] = useState('Software Engineer')
    const [inputEmail, setInputEmail] = useState('john.smith@example-domain.com')
    const [inputPhone, setInputPhone] = useState('021-999-9999')
    const [inputAddress, setInputAddress] = useState('123 Maple Street Fakesville')
    const [inputSummary, setInputSummary] = useState('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ut odio bibendum, aliquam turpis vel, viverra odio. Morbi in massa commodo, pulvinar nunc non, gravida dolor. Aliquam sit amet ornare magna. Donec in lorem sagittis, luctus nunc sit amet, porta tortor. Nulla tempus lobortis est, consequat consectetur risus porttitor in. Nunc ut lorem rhoncus, mattis velit id, lobortis erat. Morbi sed urna in justo molestie tincidunt vel id orci. Integer efficitur hendrerit libero sit amet tempor. Curabitur mattis ligula et accumsan rhoncus. Nullam porta pulvinar egestas. In faucibus dictum ex, id sagittis libero facilisis in.')

    if(!showForm) {
        return null
    }

    return (
        <form onSubmit={onSubmit} className="form-card">
            <div className="form-input">
                <label htmlFor="name">Full name: </label>
                <input type="text" id="name" value={inputName} onChange={e => { setInputName(e.target.value) }}/>
            </div>

            <div className="form-input">
                <label htmlFor="title">Title: </label>
                <input type="text" id="title" value={inputTitle} onChange={e => { setInputTitle(e.target.value) }}/>
            </div>

            <div className="form-input">
                <label htmlFor="email">Email address: </label>
                <input type="email" id="email" value={inputEmail} onChange={e => { setInputEmail(e.target.value) }}/>
            </div>

            <div className="form-input">
                <label htmlFor="phone">Phone number: </label>
                <input type="text" id="phone" value={inputPhone} onChange={e => { setInputPhone(e.target.value) }}/>
            </div>

            <div className="form-input">
                <label htmlFor="address">Address: </label>
                <input type="text" id="address" value={inputAddress} onChange={e => { setInputAddress(e.target.value) }}/>
            </div>

            <div className="form-input">
                <label htmlFor="summary">Personal summary:</label>
                <textarea id="summary" value={inputSummary} rows='5' onChange={e => { setInputSummary(e.target.value) }} />
            </div>

            <button type='submit' className='form-button submit-button'>Submit</button>
        </form>
    )
}

export default GeneralInformationForm