import React, { createContext, useContext, useReducer } from 'react';

// Define initial state
const initialState = {
  contacts: [],
  editingContact: null,
};

// Create reducer function
const contactReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_CONTACT':
      return {
        ...state,
        contacts: [...state.contacts, action.payload],
      };
    case 'DELETE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.filter(contact => contact.id !== action.payload),
      };
    case 'SET_EDITING_CONTACT':
      return {
        ...state,
        editingContact: action.payload,
      };
    case 'UPDATE_CONTACT':
      return {
        ...state,
        contacts: state.contacts.map(contact =>
          contact.id === action.payload.id ? action.payload : contact
        ),
        editingContact: null,
      };
    case 'CANCEL_EDIT':
      return {
        ...state,
        editingContact: null,
      };
    default:
      return state;
  }
};

// Create context
const ContactContext = createContext();

// Create provider component
export const ContactProvider = ({ children }) => {
  const [state, dispatch] = useReducer(contactReducer, initialState);

  const value = {
    contacts: state.contacts,
    editingContact: state.editingContact,
    addContact: (contact) => {
      dispatch({ type: 'ADD_CONTACT', payload: { ...contact, id: Date.now() } });
    },
    deleteContact: (id) => {
      dispatch({ type: 'DELETE_CONTACT', payload: id });
    },
    setEditingContact: (contact) => {
      dispatch({ type: 'SET_EDITING_CONTACT', payload: contact });
    },
    updateContact: (contact) => {
      dispatch({ type: 'UPDATE_CONTACT', payload: contact });
    },
    cancelEdit: () => {
      dispatch({ type: 'CANCEL_EDIT' });
    },
  };

  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
};

// Create custom hook
export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
}; 