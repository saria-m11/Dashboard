import { useEffect, useState } from "react"
import Form from "../components/Form"
import { useNavigate } from "react-router-dom"

const Signup = () => {
  const [data, setData] = useState({})
  const [submit, setSubmit] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!submit) return
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    fetch("https://vica.website/api/register", {
      method: "POST",
      headers: {
        Accept: "application/json",
      },
      body: formData,
    })
      .then(res => res.json())
      .then(res => {
        console.log(res)
        if (res?.data?.token) {
          localStorage.setItem("token", `Bearer ${res.data.token}`)
          localStorage.setItem("user", JSON.stringify(res.data.user))
          navigate("/")
        } else {
          console.log("Error:", res)
        }
      })
      .catch(err => console.log(err))
      .finally(() => setSubmit(false))
  }, [submit])

  const inputs = [
    { label: "First Name", type: "text", placeholder: "First Name", name: "first_name" },
    { label: "Last Name", type: "text", placeholder: "Last Name", name: "last_name" },
    { label: "User Name", type: "text", placeholder: "username", classNameInput: "col-span-2", name: "user_name" },
    { label: "Email", type: "email", placeholder: "Email", classNameInput: "col-span-2", name: "email" },
    { label: "Password", type: "password", placeholder: "********", name: "password" },
    { label: "Confirm", type: "password", placeholder: "********", name: "password_confirmation" },
    { label: "Profile Image", type: "file", classNameInput: "col-span-2 mb-2", name: "profile_image" }
  ]

  const formFooter = {
    content: "Already have an account?",
    url: "/",
    linkContent: "Sign in"
  }

  return (
    <Form
      title="Sign Up"
      description="Create a account to continue"
      classNameForm="grid grid-cols-2 gap-4"
      inputs={inputs}
      btn="Sign UP"
      formFooter={formFooter}
      setData={setData}
      setSubmit={setSubmit}
    />
  )
}

export default Signup
