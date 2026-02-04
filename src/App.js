import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { ContactProvider } from './context/ContactContext';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

function App() {
  return (
    <ContactProvider>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="text-center mb-5">
              <h1 className="fw-bold text-primary">Todo Contact App</h1>
              <p className="lead">Manage your contacts easily</p>
            </div>
            
            <ContactForm />
            <ContactList />
          </div>
        </div>
      </div>
    </ContactProvider>
  );
}

export default App;
