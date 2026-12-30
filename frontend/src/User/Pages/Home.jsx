import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Header from '../Components/Header'
import Footer from '../../Components/Footer'
import { getHomePageBookAPI } from '../../services/allAPI'

function Home() {

const [homeBooks, setHomeBooks] = useState([])
console.log(homeBooks);

useEffect(()=>{
    getHomePageBooks()
},[])

const getHomePageBooks = async() => {
    const result = await getHomePageBookAPI()
    if(result.status == 200){
        setHomeBooks(result.data)
    }
}

  return (
    <>
      <Header />

      {/* hero section */}
      <div style={{ height: '600px' }} className='flex flex-col justify-center items-center bg-[url(/landing.png)] bg-cover text-white'>
        <div style={{ height: '600px', backgroundColor: 'rgba(0,0,0,0.6)' }} className='w-full flex flex-col justify-center items-center'>
          <h1 className='text-6xl font-bold'>Wonderful Gifts</h1>
          <p>Gift your family and friends a book</p>
          <div className='mt-9 flex items-center'>
            <input type="text" placeholder='Search a book' className='bg-white text-black rounded-3xl w-100 p-2' />
            <FaSearch className='text-gray-500 cursor-pointer' style={{ marginLeft: '-40px' }} />
          </div>
        </div>
      </div>
      {/* new arrivals */}
      <section className='flex flex-col justify center items-center p-5 my-5 md:px-40'>
        <h1 className='text-3xl font-bold'>NEW ARRIVALS</h1>
        <h1 className='text-4xl my-2'>Explore our latest Collection</h1>

        <div className="md:grid grid-cols-4 w-full my-10">
          {/*duplicate according to the books*/}
          {
            homeBooks.length>0?
            homeBooks?.map(book=>(
               <div className='shadow rounded p-3 m-4 md:my-0'>
            <img width={'100%'} height={'200px'} src={book?.imageURL} alt="book" />
            <div className="flex flex-col justify-center items-center mt-4">
              <h2 className='text-blue-500 text-xl font-bold'>{book?.author}</h2>
              <h3 className='text-lg font-bold'>{book?.title}</h3>
              <p className='font-bold text-red-700'>{book?.discountPrice} </p>
            </div>
          </div>
            ))
            :
            <p className='font-bold text-center my-3'>Loading...</p>

          }
        </div>
        <div className='my-10'>
          <Link to={'/books'} className='bg-black text-white p-3 rounded'>Explore More...</Link>
        </div>
      </section>

      {/* authors */}
      <section className='md:grid grid-cols-2 items-center gap-10 md:px-40 my-5'>
        <div className="text-center">
          <h2 className="font-bold text-xl">FEATURED AUTHORS</h2>
          <h3 className="text-xl">Captivates with every words</h3>
          <p className='text-justify my-5'>Welcome to the Author Spotlight section of our bookstore website! This feature is designed to celebrate writers, showcase their creative journeys, and help readers discover the minds behind their favorite books.</p>
          <p className="text-justify">Our Author Features include:</p>
          <p className="text-justify my-4"><span className='font-bold'>✨ Author Profiles :</span> Get to know each author through detailed profiles that highlight their biography, writing style, achievements, and personal inspirations.</p>
          <p className="text-justify"><span className='font-bold'>📖 Published Works :</span> Explore a curated list of books written by the author with quick access to book details, reviews, and purchase options.</p>
          <p className='text-justify my-4'><span className='font-bold'>🎤 Interviews & Insights :</span> Exclusive interviews, behind-the-scenes stories, and writing tips that offer a deeper look into the author’s creative world.</p>
        </div>
        <div className='p-5'>
          <img src="https://m.media-amazon.com/images/I/81q77Q39nEL._SL1500_.jpg" alt="image" />
        </div>
      </section>
      {/* testimonials */}
      <section className='flex flex-col justify center items-center p-5 my-5 md:px-40'>
        <h1 className='text-3xl font-bold'>TESTIMONIALS</h1>
        <h1 className='text-4xl my-2'>See what others are saying</h1>
        <div className="my-5 flex flex-col justify-center items-center">
          <img width={'200px'} height={'200px'} style={{ borderRadius: '50%' }} src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg" alt="user" />
          <h3 className='my-3'>Luther King</h3>
          <p>This bookstore has completely changed the way I discover new books. The recommendations are always spot-on, and the delivery is super fast. I love the clean interface and the huge collection! The user experience is amazing! Easy navigation, great deals, and beautifully organized categories. I appreciate how quickly customer support responds too.</p>
        </div>


      </section>
      <Footer />

    </>
  )
}

export default Home