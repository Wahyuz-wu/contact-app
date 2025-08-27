import React from "react";
import PropTypes from "prop-types";
import ContactItem from "./ContactItem";
import ContactItemBody from "./ContactItemBody";

function ContactList({contacts, onDelete}) {
    return (
        <div className="contact-list">
            {
                contacts.map((contact) => (
                    <ContactItem {...contact} key={contact.id} id={contact.id} onDelete={onDelete} />
                ))
            }
        </div>
    );
}

ContactList.propTypes = {
  contacts: PropTypes.arrayOf(PropTypes.object).isRequired,
  onDelete: PropTypes.func.isRequired,
}

export default ContactList;