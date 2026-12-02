import { useState } from "react";
export default function Contact() {
    const [status, setStatus] = useState("idle");
    const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

    const handleChange = (event) => {
        setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus("sending");

        try {
            const response = await fetch("https://formspree.io/f/mzdjdker", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error("Unable to submit the message.");
            setStatus("success");
            setFormData({ name: "", email: "", subject: "", message: "" });
            window.setTimeout(() => setStatus("idle"), 6000);
        } catch (error) {
            console.error("Contact form submission failed:", error);
            setStatus("error");
        }
    };


    const length = formData.message.length;
    return <section className="contact zone" id="contact"><div className="section-heading"><span className="micro">Contact</span><h2>Send a signal<span>.</span></h2></div>
      <div className="contact-grid"><div><div className="meter" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{height:(12+70*Math.abs(Math.sin(i*.42+length*.09)*Math.cos(i*.13+length*.03)))+"%", "--i":i}} />)}</div>
        <div className="channels"><a href="mailto:sameerahmedg666@gmail.com">sameerahmedg666@gmail.com ↗</a><a href="https://github.com/Samxxr007">GitHub ↗</a><a href="https://www.linkedin.com/in/sameer2007">LinkedIn ↗</a></div></div>
        <form onSubmit={handleSubmit}>{["name","email","subject"].map(field=><label key={field}>{field}<input required type={field==="email"?"email":"text"} name={field} value={formData[field]} onChange={handleChange} /></label>)}<label>Message<textarea required rows="3" name="message" value={formData.message} onChange={handleChange}/></label>
          <button className="send" disabled={status==="sending"}>{status==="sending"?"Sending…":"Send message ↗"}</button>
          <p role="status">{status==="success"?"Message sent.":status==="error"?"Couldn’t send. Try again or use the email link.":""}</p></form></div></section>;
}
