import { Formik, Form, Field, ErrorMessage } from 'formik';
import { IMaskInput } from 'react-imask';
import { object, string } from 'yup';
import './ContactForm.css';

const phoneRegExp = /^(\+380 \d{2} \d{3} \d{2} \d{2}|\+33 \d \d{2} \d{2} \d{2} \d{2})$/;

const ContactSchema = object().shape({
  name: string().trim().required("Name is required"),
  email: string().trim().email('Invalid email format').required('Email is required'),
  phone: string().matches(phoneRegExp, 'Please enter the full phone number').required('Phone number is required'),
  message: string().trim().required('Message is required'),
});

const ContactForm = () => {
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const response = await fetch('https://formspree.io/f/xlgrdgja', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) throw new Error('Formspree error');

      resetForm();
      alert('Message sent successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to send the message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ name: '', email: '', phone: '', message: '' }}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, isValid, setFieldValue }) => (
        <Form className="contact-form">
          <h1 className="contact-label">Contact me</h1>

          {/* Name */}
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <Field
              id="name"
              name="name"
              type="text"
              className="form-field"
              placeholder="Your name"
            />
            <ErrorMessage name="name" component="div" className="error-message" />
          </div>

          {/* Email */}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Field
              id="email"
              name="email"
              type="email"
              className="form-field"
              placeholder="example@email.com"
            />
            <ErrorMessage name="email" component="div" className="error-message" />
          </div>

          {/* Phone with IMask */}
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <Field name="phone">
              {({ field }) => (
                <IMaskInput
                  {...field}
                  placeholder="+380 XX XXX XX XX / +33 X XX XX XX XX"
                  className="form-field"
                  unmask={false}
                  onAccept={(value) => setFieldValue('phone', value)}
                />
              )}
            </Field>
            <ErrorMessage name="phone" component="div" className="error-message" />
          </div>

          {/* Message */}
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <Field
              as="textarea"
              id="message"
              name="message"
              rows={4}
              className="form-field"
              placeholder="Your message"
            />
            <ErrorMessage name="message" component="div" className="error-message" />
          </div>

          <button
            type="submit"
            className="submit-button"
            disabled={isSubmitting || !isValid}
          >
            {isSubmitting ? 'Sending...' : 'Send'}
          </button>
        </Form>
      )}
    </Formik>
  );
};

export default ContactForm;
