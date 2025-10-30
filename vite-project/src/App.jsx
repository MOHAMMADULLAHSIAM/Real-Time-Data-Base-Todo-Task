
import { useEffect, useState } from 'react'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import './App.css'
import { getDatabase, ref, set, push, onValue, remove, update } from "firebase/database";





function App() {


  const [toDo, setToDo] = useState("")
  const [toDoError, setTodoError] = useState("")
  const [arrTodo, setArrTodo] = useState([])
  const [eidit, setEidit] = useState(false)
  const [id, setId] = useState(1)
  const [eiditTask, setEiditTask] = useState("")
  const notify = () =>
    toDo == "" ?
      toast.error('Please enter your task!', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      }) : toast.success('your task succesfully submited', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      });


  function handleChange(e) {
    setToDo(e.target.value)
  }


  function handleClick(e) {
    e.preventDefault()

    if (toDo == "") {
      setTodoError("Please enter your task")
      notify()
    } else {
      const db = getDatabase();
      set(push(ref(db, 'Todo/')), {
        TodoName: toDo,
      }).then(() => {
        notify()
        setToDo("")
      })
    }
  }


  useEffect(() => {
    const db = getDatabase();
    const toDoRef = ref(db, 'Todo/');
    onValue(toDoRef, (snapshot) => {
      const data = snapshot.val();
      const Arr = []
      snapshot.forEach((item) => {
        Arr.push({ valu: item.val(), id: item.key })
      })
      setArrTodo(Arr)
    });
  }, [])




  function handleDelete(id) {
    const db = getDatabase();
    remove(ref(db, 'Todo/' + id))
  }

  function handleEiditBtn(e, valu, id) {
    e.preventDefault()
    setEidit(!eidit)
    setEiditTask(valu)
    setId(id)
  }

  function handleUpdate(e) {
    e.preventDefault()
    const db = getDatabase();
    const toDoRef = ref(db, 'Todo/');
    update(ref(db, 'Todo/' + id), {
      TodoName: eiditTask
    }).then(() => {
      toast.success('your task succesfully updated', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
      }),setEiditTask("")
    })
  }

  return (
    <>
      <div className=' bg-linear-65 from-purple-500 to-pink-500 py-7' >
        <h1 className='text-center text-5xl font-black text-white'>Todo Task</h1>
      </div>



      <div className=' bg-linear-to-t from-purple-500 to-pink-500 py-7 mt-10 w-120 mx-auto rounded-2xl'>
        <form class="max-w-sm mx-auto">
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Bounce}
          />
          <div class="mb-5">

            <label for="email" class="block mb-2 text-2xl text-center font-medium text-gray-900 dark:text-white">Your Task</label>
            {
              !eidit ?
                <input type="text" value={toDo} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="enter your task" onChange={handleChange} /> :
                <input type="text" value={eiditTask} onChange={e => setEiditTask(e.target.value)} class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Update your task" />
            }
          </div>
          {
            !eidit ?
              <button type="submit" class="text-white bg-blue-700  hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-30 mx-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700  dark:focus:ring-blue-800 "  onClick={handleClick}>Submit</button> :
              <button type="update" class="text-white bg-green-600  hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-30 mx-auto px-5 py-2.5 text-center    dark:focus:ring-blue-800 " onClick={handleUpdate} >Update</button>
          }
          <ul class="w-100% text-sm font-medium text-gray-900 mt-3  bg-linear-65 from-purple-500 to-pink-500 border  rounded-lg  dark:text-white">
            {arrTodo.map((item, idx) => {
              return (
                <li key={idx} class="w-full px-4 py-2 border-b border-gray-200 rounded-t-lg dark:border-gray-600 flex items-center justify-between">{item.valu.TodoName}
                  <div className='flex gap-2 items-center'>
                    <button className='bg-green-400 py-3 px-6 rounded-sm cursor-pointer' onClick={(e) => handleEiditBtn(e, item.valu.TodoName, item.id)}>Edit</button>

                    <button className='bg-purple-500 rounded-sm py-3 px-5 cursor-pointer ' type='delete'  onClick={() => handleDelete(item.id)} >Delete</button>
                  </div>
                </li>
              )
            })}
          </ul>
        </form>
      </div>
    </>
  )
}

export default App
