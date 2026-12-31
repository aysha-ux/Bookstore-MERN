import React, { useEffect, useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../../Components/Footer'
import { getAllBooksAPI } from '../../services/allAPI'

function Books() {
  const [toggle, setToggle] = useState(false)
  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  const [dummyAllBooks, setDummyAllBooks] = useState([])
  const [categoryList, setCategoryList] = useState([])

  // console.log(token);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getBooks()
    }
  }, [])

  const getBooks = async () => {
    const result = await getAllBooksAPI()
    // console.log(result);
    setAllBooks(result.data)
    setDummyAllBooks(result.data)

    const tempCategoryList = result.data.map(item => item.category)
    // console.log(tempCategoryList);
    setCategoryList([... new Set(tempCategoryList)])

  }

  const filterBooks = (category) => {
    if (category !== 'all') {
      setAllBooks(dummyAllBooks?.filter(book => book.category === category))
    } else {
      getBooks()
    }
  }

  return (
    <>
      <Header />
      {
        token ?
          <>
            <div className='flex flex-col justify-center items-center my-5'>
              <h1 className='font-bold text-3xl my-5'>All Books</h1>
              <div>
                <input type="text" className='border border-gray-300 w-100 p-2' placeholder='Search by book title' />
                <button className='bg-blue-800 rounded text-white p-2 ms-2'>Search</button>
              </div>
            </div>
            {/* filter and books card */}
            <div className="md:grid grid-cols-4 p-5 md:px-40 mb-10">
              {/* filter */}
              <div className="col-span-1">
                <div className="flex justify-between">
                  <h1 className='font-bold text-2xl'>Filter</h1>
                  <button onClick={() => setToggle(!toggle)} className='text-2xl md:hidden'><FaBars /></button>
                </div>
                {/* Filter category */}
                <div className={'toggle' ? 'block' : 'hidden md:block'}>
                  <div className='mt-3'>
                    <input onClick={()=>filterBooks('all')} name='filtering' type="radio" id='no-filter' />
                    <label className='ms-2' htmlFor='no-filter'>All</label>
                  </div>

                  {/* Duplicate filter category */}
                  {
                    categoryList.map(category => (
                      <div key={category} className='mt-3'>
                        <input onClick={() => filterBooks(category)} name='filtering' type="radio" id='filter' />
                        <label className='ms-2' htmlFor='filter'>{category}</label>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* book card */}
              <div className="col-span-3">
                <div className='md:grid grid-cols-4 mt-5'>

                  {/* Duplicate according to the book */}
                  {
                    allBooks.length > 0 ?
                      allBooks.map(book => (
                        <div key={book?._id} className='shadow rounded p-3 m-4'>
                          <img width={'100%'} height={'300px'} src={book?.imageURL} alt="bookcard" />
                          <div className='flex flex-col justify-center items-center mt-4'>
                            <h2 className='text-blue-700 font-bold text-xl'>{book?.author}</h2>
                            <h3 className='text-lg mt-2'>{book?.title}</h3>
                            <Link to={`/books/${book?._id}`} className='bg-blue-800 text-white p-2 rounded mt-2 font-bold'>View Book</Link>
                          </div>
                        </div>
                      ))
                      :
                      <div className='text-center my-5 font-bold'>Books not found!!!</div>
                  }
                </div>
              </div>
            </div>
          </>
          :
          <div className='w-full h-screen flex justify-center items-center flex-col'>
            <img src="https://media.tenor.com/9Ez46wr-voMAAAAC/lock.gif" alt="lock image" />
            <p className='text-lg font-semibold my-15'>Please <Link to={'/login'} className='text-blue-600'>Login</Link> to Explore More</p>
          </div>
      }
      <Footer />

    </>
  )
}

export default Books
