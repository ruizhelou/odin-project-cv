import { useState } from "react"
import GeneralInformationSection from "./GeneralInformationSection"
import GeneralInformationForm from "./GeneralInformationForm"
import "../styles/cv-container.css"

function GeneralInformationContainer() {
    const [name, setName] = useState('John Smith')
    const [title, setTitle] = useState('Software Engineer')
    const [email, setEmail] = useState('john.smith@example-domain.com')
    const [phone, setPhone] = useState('021-999-9999')
    const [address, setAddress] = useState('123 Maple Street Fakesville')
    const [summary, setSummary] = useState('Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla ut odio bibendum, aliquam turpis vel, viverra odio. Morbi in massa commodo, pulvinar nunc non, gravida dolor. Aliquam sit amet ornare magna. Donec in lorem sagittis, luctus nunc sit amet, porta tortor. Nulla tempus lobortis est, consequat consectetur risus porttitor in. Nunc ut lorem rhoncus, mattis velit id, lobortis erat. Morbi sed urna in justo molestie tincidunt vel id orci. Integer efficitur hendrerit libero sit amet tempor. Curabitur mattis ligula et accumsan rhoncus. Nullam porta pulvinar egestas. In faucibus dictum ex, id sagittis libero facilisis in.')
    const [showForm, setShowForm] = useState(false)

    function handleSubmit(e) {
        e.preventDefault()
        setName(e.target.name.value)
        setTitle(e.target.title.value)
        setEmail(e.target.email.value)
        setPhone(e.target.phone.value)
        setAddress(e.target.address.value)
        setSummary(e.target.summary.value)
        setShowForm(false)
    }

    function toggleEdit(e) {
        e.preventDefault()
        setShowForm(!showForm)
    }

    return (
        <div className="cv-container">
            <GeneralInformationSection name={name} title={title} email={email} phone={phone} address={address} summary={summary} onEdit={toggleEdit}/>
            <GeneralInformationForm onSubmit={handleSubmit} showForm={showForm} />
        </div>
    )
}

export default GeneralInformationContainer