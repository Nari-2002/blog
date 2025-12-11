import { useFormik } from 'formik';
import React, { useState } from 'react'

function Blog() {
    const blogs = [
  {
    author: "Narendra",
    category: "Web Dev",
    description: "React plays a major role in modern frontend development."
  },
  {
    author: "Pooja",
    category: "Machine Learning",
    description: "Understanding how supervised learning algorithms work with real-world datasets."
  },
  {
    author: "Rajesh",
    category: "Data Science",
    description: "Exploratory Data Analysis (EDA) is the foundation for any successful ML project."
  },
  {
    author: "Samantha",
    category: "Cybersecurity",
    description: "Best practices for protecting web applications from common vulnerabilities."
  },
  {
    author: "Arjun",
    category: "Cloud Computing",
    description: "How AWS Lambda enables serverless architecture with minimal configuration."
  },
  {
    author: "Meera",
    category: "AI & Deep Learning",
    description: "Convolutional Neural Networks have transformed the field of image recognition."
  },
  {
    author: "Vikram",
    category: "Backend Development",
    description: "Node.js event-driven architecture makes it ideal for scalable applications."
  },
  {
    author: "Ananya",
    category: "Mobile Development",
    description: "Flutter provides a powerful UI framework for building cross-platform apps quickly."
  },
  {
    author: "Rakesh",
    category: "DevOps",
    description: "CI/CD pipelines automate the build, test, and deployment phases efficiently."
  },
  {
    author: "Kavya",
    category: "Database Systems",
    description: "MongoDB’s flexible schema makes it a great choice for high-growth applications."
  }
];
   const [blog,setBlog]=useState([...blogs])
   const loginForm=useFormik({
    initialValues:{
        author:"",
        category:"",
        description:""
    },
    onSubmit:(values)=>{
        console.log(values)
        setBlog([{...values},...blog])
    }
   })
  return (
    <div className='d-flex flex-wrap gap-2 p-3 justify-content-center'>
        <div className='w-100 h-25'>
           <form onSubmit={loginForm.handleSubmit}>
                <input type='text' {...loginForm.getFieldProps('author')}></input>
                <input type='text' {...loginForm.getFieldProps('category')}></input>
                <input type="text" {...loginForm.getFieldProps('description')}></input>
                <button className='btn btn-dark'>add</button>
           </form>

        </div>
        {
            blog.map(b=>(
                <div className='d-flex flex-column card align-items-center justify-content-center bg-dark text-light' style={{height:"200px",width:"400px"}} key={b.author}>
                    <h3>{b.author}</h3>
                    <p>{b.category}</p>
                    <p className='text-center'>{b.description}</p>
                </div>
            ))
        }
    </div>
  )
}

export default Blog