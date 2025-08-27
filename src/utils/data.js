let contacts = [
  {
    id: 1,
    name: 'Wahyu',
    tag: '_wahyuuuu28',
    imageUrl: '/images/arifaizin.jpeg',
  },
  {
    id: 2,
    name: 'Arif Faizin',
    tag: 'arifaizin',
    imageUrl: '/images/dimasmds.jpeg ',
  },
  {
    id: 3,
    name: 'Rahmat Fajri',
    tag: 'rfajri27',
    imageUrl: '/images/rfajri27.jpeg',
  },
]
 
function getContacts() {
  return contacts;
}
 
function addContact(contact) {
  contacts = [...contacts, { id: +new Date(), imageUrl: '/images/default.jpg', ...contact }];
}
 
function deleteContact(id) {
  contacts = contacts.filter((contact) => contact.id !== id);
}
 
export { getContacts, addContact, deleteContact };