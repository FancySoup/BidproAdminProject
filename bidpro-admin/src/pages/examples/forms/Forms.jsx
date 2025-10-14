import React, {use, useState} from "react";
import { Link } from "react-router-dom";
import ContactInput from "../../../components/ContactInput";
import ContactOutput from "../../../components/ContactOutput";

export const Forms = () => {

        const [contactToDisplay, updateContact] = useState(null);

        const addContact = (contact) => {
            updateContact(contact)
        }


    return <div className="container">
    <h1>example</h1>
    <ContactInput addContact={addContact}/>
    <ContactOutput contact={contactToDisplay}/>

    <Link to="/">Home</Link>
    </div>
}