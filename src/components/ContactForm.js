import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Swal from 'sweetalert2';
import { useContacts } from '../context/ContactContext';

// Validation schema
const validationSchema = Yup.object().shape({
  name: Yup
    .string()
    .required('Name is required')
    .matches(/^[A-Za-z\s]+$/, 'Name should only contain letters'),
  email: Yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email'),
  phone: Yup
    .string()
    .required('Phone is required')
    .matches(/^(\+92|0092|0)[3][0-9]{9}$/, 'Please enter a valid Pakistani phone number'),
});

const ContactForm = () => {
  const { addContact, editingContact, updateContact, cancelEdit } = useContacts();
  
  const initialValues = {
    name: '',
    email: '',
    phone: '',
  };

  const handleSubmit = (values, { resetForm, setSubmitting }) => {
    const handleAction = () => {
      if (editingContact) {
        updateContact({ ...values, id: editingContact.id });
      } else {
        addContact(values);
      }
      resetForm();
      setSubmitting(false);
    };

    Swal.fire({
      title: 'Confirm',
      text: editingContact 
        ? 'Are you sure you want to update this contact?' 
        : 'Are you sure you want to add this contact?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: editingContact ? 'Update' : 'Add',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        handleAction();
        Swal.fire({
          title: 'Success!',
          text: editingContact ? 'Contact updated successfully' : 'Contact added successfully',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        setSubmitting(false);
      }
    });
  };

  const handleCancel = (resetForm) => {
    cancelEdit();
    resetForm();
  };

  return (
    <div className="card mb-4">
      <div className="card-header bg-primary text-white">
        <h4 className="mb-0">{editingContact ? 'Edit Contact' : 'Add New Contact'}</h4>
      </div>
      <div className="card-body">
        <Formik
          initialValues={editingContact || initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ isSubmitting, resetForm, touched, errors, handleBlur }) => (
            <Form noValidate>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Name</label>
                <Field
                  type="text"
                  className={`form-control ${touched.name && errors.name ? 'is-invalid' : ''}`}
                  id="name"
                  name="name"
                  onBlur={handleBlur}
                />
                <ErrorMessage name="name" component="div" className="invalid-feedback" />
              </div>
              
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <Field
                  type="email"
                  className={`form-control ${touched.email && errors.email ? 'is-invalid' : ''}`}
                  id="email"
                  name="email"
                  onBlur={handleBlur}
                />
                <ErrorMessage name="email" component="div" className="invalid-feedback" />
              </div>
              
              <div className="mb-3">
                <label htmlFor="phone" className="form-label">Phone Number</label>
                <Field
                  type="text"
                  className={`form-control ${touched.phone && errors.phone ? 'is-invalid' : ''}`}
                  id="phone"
                  name="phone"
                  placeholder="+923XXXXXXXXX"
                  onBlur={handleBlur}
                />
                <ErrorMessage name="phone" component="div" className="invalid-feedback" />
              </div>
              
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {editingContact ? 'Update Contact' : 'Add Contact'}
                </button>
                {editingContact && (
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => handleCancel(resetForm)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default ContactForm; 