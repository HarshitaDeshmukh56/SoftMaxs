// src/pages/Contact.jsx
import React, { useState } from "react";
import styled from "styled-components";
import Swal from "sweetalert2";
import emailjs from "emailjs-com"; // ✅ ADDED

/* ------------------------------------------------
   PAGE WRAPPER 
------------------------------------------------ */
const Page = styled.section`
  width: 100%;
  padding: 60px 0;
  background: #fff;
  font-family: "Inter", sans-serif;
`;


const Container = styled.div`
  width: min(1150px, 92%);
  margin: auto;
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 50px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    gap: 35px;
  }
`;

const FormBox = styled.div``;

const Title = styled.h2`
  font-size: 42px;
  font-weight: 800;
  margin-bottom: 25px;
`;

const Label = styled.label`
  font-size: 15px;
  font-weight: 600;
  display: block;
  margin-bottom: 6px;
`;

const Row = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 18px;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #d6dbe3;
  background: #f5f9ff;
`;

const Textarea = styled.textarea`
  width: 100%;
  height: 130px;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #d6dbe3;
  background: #f5f9ff;
`;

const SubmitBtn = styled.button`
  margin-top: 22px;
  padding: 12px 32px;
  border-radius: 30px;
  background: #000080;
  color: white;
  cursor: pointer;
`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // ✅ UPDATED FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      return Swal.fire("Missing Info", "Please fill required fields", "warning");
    }

    if (!isValidEmail(form.email)) {
      return Swal.fire("Invalid Email", "Enter a correct email", "error");
    }

    setLoading(true);

    try {
      // ✅ Company mail
      await emailjs.send(
        "service_5pg1uyy",
        "template_9x7cy7k",
        form,
        "L7VHwqgMeWPsSSZHL"
      );

      // ✅ Auto reply
      await emailjs.send(
        "service_5pg1uyy",
        "template_smjmx6g",
        form,
        "L7VHwqgMeWPsSSZHL"
      );

      await Swal.fire({
        icon: "success",
        title: "Message Sent!",
        text: "We will contact you shortly.",
      });

      // reset form
      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
      });

    } catch (error) {
      Swal.fire("Error", "Failed to send message", "error");
    }

    setLoading(false);
  };

  return (
    <Page>
      <Container>

        <FormBox>
          <Title>Contact Us</Title>

          <form onSubmit={handleSubmit}>

            <Row>
              <div style={{ flex: 1 }}>
                <Label>Full Name *</Label>
                <Input name="name" value={form.name} onChange={handleChange} />
              </div>

              <div style={{ flex: 1 }}>
                <Label>Your Email *</Label>
                <Input name="email" value={form.email} onChange={handleChange} />
              </div>
            </Row>

            <Label>Company</Label>
            <Input name="company" value={form.company} onChange={handleChange} />

            <Label>Phone</Label>
            <Input name="phone" value={form.phone} onChange={handleChange} />

            <Label>Message *</Label>
            <Textarea name="message" value={form.message} onChange={handleChange} />

            <SubmitBtn type="submit">
              {loading ? "Sending..." : "Submit"}
            </SubmitBtn>

          </form>
        </FormBox>

      </Container>
    </Page>
  );
}
