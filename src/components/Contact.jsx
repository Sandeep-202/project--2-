import React from 'react'
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "a234ad9e-3a98-4aaf-9483-18a42724a36b");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success("Form Submitted successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };


  return (
    <motion.div
      initial={{opacity:0,x:-200}}
     transition={{duration:1}}
     whileInView={{opacity:1,x:0}}
     viewport={{once:true}}
      className='text-center p-6 py-20 lg:px-32 w-full overflow-hidden'
      id='Contact'
    >
      
      {/* Heading */}
      <h1 className='text-2xl sm:text-4xl font-bold mb-2'>
        Contact{' '}
        <span className='underline underline-offset-4 decoration-1 font-light'>
          With Us
        </span>
      </h1>

      {/* Sub Text */}
      <p className='text-gray-500 mb-12 max-w-md mx-auto'>
        Ready to Make a Move? Let's Build Your Future Together
      </p>

      {/* Form */}
      <form onSubmit={onSubmit} className='max-w-4xl mx-auto'>

        {/* Row 1 */}
        <div className='flex flex-col md:flex-row gap-4'>

          {/* Name */}
          <div className='w-full md:w-1/2 text-left'>
            <label className='font-medium'>Your Name</label>
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
              type="text"
              name='name'
              placeholder='Enter your name'
              required
            />
          </div>

          {/* Email */}
          <div className='w-full md:w-1/2 text-left'>
            <label className='font-medium'>Your Email</label>
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
              type="email"
              name='email'
              placeholder='Enter your email'
              required
            />
          </div>

        </div>

        {/* Row 2 */}
        <div className='mt-6 text-left'>
          <label className='font-medium'>Your Message</label>
          <textarea
            className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400'
            name='message'
            placeholder='Write your message...'
            required
          ></textarea>
        </div>

        {/* Button */}
        <button
          type='submit'
          className='mt-6 bg-blue-600 text-white px-8 py-3 rounded hover:bg-blue-700 transition duration-300'
        >
          {result ? result :  "Send Message"}
        </button>

      </form>
    </motion.div>
  )
}

export default Contact