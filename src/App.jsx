import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [customer, setCustomer] = useState([])
  const [customer2, setCustomer2] = useState({
    id: "",
    name: "",
    address: "",
    salary: ""
  })
  const [findCustomer , setFindCustomer] = useState([])

  function saveCustomers(){
    let id = document.getElementById("exampleInputid").value ;
    let name = document.getElementById("exampleInputname").value ;
    let address = document.getElementById("exampleInputaddress").value ;
    let salary = document.getElementById("exampleInputsalary").value ;

    const newCustomer = {
      id: id,
      name: name,
      address: address,
      salary: salary
    }
    setCustomer2(newCustomer)

    fetch("http://localhost:8080/customer/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newCustomer),
    })

    loadtable();
  }

  // useEffect(() => {

  // }, []
  // )

  function loadtable() {
    fetch("http://localhost:8080/customer/get-all")
      .then(res => res.json())
      .then(data => {
        setCustomer(data);
      })
  }

  function searchCustomer(byid) {
    fetch(`http://localhost:8080/customer/find-by-id/${byid}`)
      .then(res => res.json())
      .then(data => {
        setFindCustomer([data]);
      })
  }

  function searchbyId(){
    let byid = document.getElementById("exampleInputid2").value ; 
    searchCustomer(byid);
}

  return (
    <>
      <center>
        <h1>Customer Management</h1>

        <div style={{ "padding": "50px" }}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Customer ID</th>
                <th scope="col">Name</th>
                <th scope="col">Address</th>
                <th scope="col">Salary</th>
              </tr>
            </thead>
            {customer.map(cust => (

              <tbody>
                <tr key={cust.id}>
                  <th scope="row">{cust.id}</th>
                  <td>{cust.name}</td>
                  <td>{cust.address}</td>
                  <td>{cust.salary}</td>
                </tr>
              </tbody>
            )

            )}

          </table>

          <button onClick={loadtable}>Get All</button>
        </div>
      </center>

      <div style={{ "padding": "50px" }}>
        <h1 className='text-center' >Add Customer</h1>

        <form >
          <div className="mb-3">
            <label for="exampleInputEmail1" className="form-label">Customer ID</label>
            <input type="text" className="form-control" id="exampleInputid" aria-describedby="emailHelp"></input>
          </div>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Name</label>
            <input type="text" className="form-control" id="exampleInputname"></input>
          </div>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Address</label>
            <input type="text" className="form-control" id="exampleInputaddress"></input>
          </div>
          <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Salary</label>
            <input type="number" className="form-control" id="exampleInputsalary"></input>
          </div>
          <center>
            <button type="button" onClick={saveCustomers} className="btn-outline-dark">Add</button>
          </center>
        </form>
      </div>

      <div style={{"padding":"50px"}}>
        <h1 className='text-center' >Find Customer</h1>
        <div className="mb-3" >
            <label for="exampleInputEmail1" className="form-label">Customer ID</label>
            <input type="text" className="form-control" id="exampleInputid2" aria-describedby="emailHelp"></input>
          </div>
          <center>
            <button type="button" onClick={searchbyId} className="btn-outline-dark">Find</button>
          </center>
          

          <div style={{ "padding": "50px" }}>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Customer ID</th>
                <th scope="col">Name</th>
                <th scope="col">Address</th>
                <th scope="col">Salary</th>
              </tr>
            </thead>
            {findCustomer.map(cust => (

              <tbody>
                <tr key={cust.id}>
                  <th scope="row">{cust.id}</th>
                  <td>{cust.name}</td>
                  <td>{cust.address}</td>
                  <td>{cust.salary}</td>
                </tr>
              </tbody>
            )

            )}

          </table>
        </div>
        

      </div>

    </>
  )
}

export default App
