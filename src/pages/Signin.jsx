import { useEffect, useState } from "react"
import Form from "../components/Form"
import { useNavigate } from "react-router-dom"

const Signin = () => {

  const [data, setData] = useState({})
  const [submit, setSubmit] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (!submit) return

    fetch("https://vica.website/api/task-login", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    })
      .then(res => res.json())
      .then(res => {console.log(res)
        if (res?.token) {
          localStorage.setItem("token", `Bearer ${res.token}`)
          navigate("/products")
        } else {
          console.log("Error:", res)
        }
      })
      .catch(err => console.log(err))
      .finally(() => setSubmit(false))
  }, [submit])

  const inputs = [
    { label: "Email", type: "email", placeholder: "Email", name: "email", classNameInput: "col-span-2" },
    { label: "Password", type: "password", placeholder: "Password", name: "password", classNameInput: "col-span-2"}]

  const formFooter = {
    content: "Don’t have an account?",
    url: "/signup",
    linkContent: "Sign up"
  }

  return (
    <Form
      title="Sign In"
      description="Please enter your email and password to continue"
      classNameForm="grid grid-cols-2 gap-4"
      inputs={inputs}
      btn="Sign In"
      setData={setData}
      setSubmit={setSubmit}
      formFooter={formFooter}
    />
  )
}

export default Signin
