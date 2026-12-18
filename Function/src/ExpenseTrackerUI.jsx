import React, { useState } from 'react'


function ExpenseTrackerUI() {

  const [expenseName, setExpenseName] = useState("");
  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [data, setData] = useState([]);

  // edit button state 
  const [editId, setEditId] = useState( null);


  // handleupdate() - function declare
  const handleUpdate = () => {

    const updatedData = data.map((item) => {
      if (item.id === editId) {
        return {
          ...item,
          expenseName,
          type,
          amount,
          description,
        };
      }
      return item;
    });

    setData(updatedData);

    setExpenseName("");
    setType("");
    setAmount("");
    setDescription("");
    setEditId(null);
  };



  // handleEdit navach function daclare kel
  const handleEdit = (item) => {
    setExpenseName(item.expenseName);
    setType(item.type);
    setAmount(item.amount);
    setDescription(item.description);
    setEditId(item.id);
  };


  // handleDelete() - function Add kele
  const handleDelete = (id) => {
    const filteredData = data.filter((item) => item.id !== id);
    setData(filteredData);
  };




  // Add-Button Function :-
  function handleAdd() {

    let obj = {
      id: Date.now(),
      expenseName,
      type,
      amount,
      description
    };

    setData([...data, obj]);

    setExpenseName("");
    setType("");
    setAmount("");
    setDescription("");
  }

  return (
    <div>

      {/* navbar :-  */}
      <nav className="navbar bg-dark">

        <div className="container-fluid">

          <span
            className="navbar-brand mb-0 h1 text-white"
          >

            EXPENSE TRACKER

          </span>

        </div>

      </nav>
      <br />

      {/* Text field :- Input */}
      Expense Name<input type='text'
        name='name'
        value={expenseName}
        onChange={(e) => setExpenseName(e.target.value)}
        placeholder='Enter Expense Name'
      />
      <br />
      <br />

      <select
        name='credit/debit'
        value={type}
        onChange={(e) => setType(e.target.value)}>
        Credit/Debit
        {/* <option value=""> Credit/Debit </option> */}
        <option value="Credit">Credit</option>
        <option value='Debit'>Debit</option>
      </select>

      <br />
      <br />

      Amount<input
        type='number'
        name='Amount'
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        placeholder='Enter Amount'
      />
      <br />
      <br />

      Description <input
        type='text' name='name'
        placeholder='Enter Description'
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <br />

      {/* Buttons */}

      <button onClick={handleAdd}>ADD</button>

      <br />
      <br />

      <button className="btn btn-success" onClick={handleUpdate}>UPDATE</button>
      <br /><br />

      {/* Tabel */}

      <table className="table">

        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">EXPENSE</th>
            <th scope="col">CREDIT/DEBIT</th>
            <th scope="col">AMOUNT</th>
            <th scope="col">DESCRIPTION</th>
            <th scope="col">CHANGES</th>
          </tr>
        </thead>

        <tbody>
          {/* (map):-- mapping display table */}
          {
            data.map((item) => (
              <tr key={item.id}>

                <td>{item.id}</td>
                <td>{item.expenseName}</td>
                <td>{item.type}</td>
                <td>{item.amount}</td>
                <td>{item.description}</td>

                <td>


                  {/* edit button changes onclick handleEdit or handledit are difference not same */}
                  <button className='btn btn-warning btn-sm'
                    onClick={() => handleEdit(item)}>
                    Edit</button>

                  <button className='btn btn-warning btn-sm' onClick={() => handleDelete(item.id)}>Delete</button>
                </td>

              </tr>
            ))
          }


        </tbody>
      </table>
    </div>
  )
}

export default ExpenseTrackerUI
