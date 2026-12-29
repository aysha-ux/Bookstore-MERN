import React from 'react'
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa'
import { ToastContainer, toast } from 'react-toastify';
import { addBookAPI } from '../../services/allAPI';

function UploadBooks() {

    const [bookDetails, setBookDetails] = useState({
    title: "",
    author: "",
    pages: "",
    imageURL: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    isbn: "",
    language: "",
    category: "",
    uploadImages: []
})
const [preview,setPreview]=useState("")
const [previewList,setPreviewList]=useState([])


console.log(bookDetails);

const handleUploadBookImage = (e) => {
    const imageFile = e.target.files[0]
    const uploadBookImageArray = bookDetails.uploadImages
    uploadBookImageArray.push(imageFile)
    setBookDetails({...bookDetails, uploadImages: uploadBookImageArray})
    const url = URL.createObjectURL(imageFile)
    setPreview(url)
    const demoPreviewList =previewList
    demoPreviewList.push(url)
    setPreviewList(demoPreviewList)
}

const resetForm=()=>{
    setBookDetails({
    title: "",
    author: "",
    pages: "",
    imageURL: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    isbn: "",
    language: "",
    category: "",
    uploadImages: []
})
setPreview("")
setPreviewList([])
}

const handleAddBook = async () => {
    const {title, author, pages, imageURL, price, discountPrice, abstract, publisher, isbn, language, category, uploadImages} = bookDetails

    if(!title || !author || !pages || !imageURL || !price || !discountPrice || !abstract || !publisher || !isbn || !language || !category || uploadImages.length === 0) {
        toast.info("Please fill the form completely")
    } else {
        const reqBody = new FormData()

        for(let key in bookDetails) {
            if(key != "uploadImages") {
                reqBody.append(key, bookDetails[key])
            } else {
                bookDetails.uploadImages.forEach(imageURL => {
                    reqBody.append("uploadImages", imageURL)
                })
            }
        }

       // api call
const result = await addBookAPI(reqBody)
console.log(result);

if(result.status == 201) {
    toast.success("Book Added Successfully")
} else {
    toast.warning(result.response)
}

resetForm()
}
}


    return (
        <>

            <div className='bg-gray-200 p-10 my-10 mx-10'>
                <h1 className='text-center text-3xl font-medium'>Upload Book Details</h1>
                {/* Grid */}
                <div className='md:grid grid-cols-2 mt-10 w-full'>
                    {/* 1st section */}
                    <div className='px-5'>
                        <div className='mb-3'>
                            <input value={bookDetails.title} onChange={(e)=>setBookDetails({...bookDetails,title:e.target.value})}   type="text" placeholder='Book Title' className='w-full p-2 bg-white rounded' />
                        </div>
                        
                        <div className='mb-3'>
                              <input value={bookDetails.author} onChange={(e)=>setBookDetails({...bookDetails,author:e.target.value})} type="text"
        placeholder='Author' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                                <input value={bookDetails.imageURL} onChange={(e)=>setBookDetails({...bookDetails,imageURL:e.target.value})}
        type="text" placeholder='Book cover Image URL' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                             <input value={bookDetails.pages} onChange={(e)=>setBookDetails({...bookDetails,pages:e.target.value})} type="text"
        placeholder='Total pages' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                              <input value={bookDetails.price} onChange={(e)=>setBookDetails({...bookDetails,price:e.target.value})} type="text"
        placeholder='Original price' className='w-full p-2 bg-white rounded'/>
</div>

                        <div className='mb-3'>
                            <input value={bookDetails.discountPrice} onChange={(e)=>setBookDetails({...bookDetails,discountPrice:e.target.value})} type="text"
        placeholder='Discount Price' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                                 <textarea value={bookDetails.abstract} onChange={(e)=>setBookDetails({...bookDetails,abstract:e.target.value})}
        type="text" rows={'5'} placeholder='Abstract' className='w-full p-2 bg-white rounded'/>

                        </div>
                    </div>
    
                    {/* 2nd section */}
                    <div>
                        <div className='mb-3'>
                             <input value={bookDetails.publisher} onChange={(e)=>setBookDetails({...bookDetails,publisher:e.target.value})}
            type="text" placeholder='Publisher' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                            <input value={bookDetails.isbn} onChange={(e)=>setBookDetails({...bookDetails,isbn:e.target.value})} type="text"
            placeholder='ISBN' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                            <input value={bookDetails.language} onChange={(e)=>setBookDetails({...bookDetails,language:e.target.value})}
            type="text" placeholder='Language' className='w-full p-2 bg-white rounded'/>
                        </div>
                        <div className='mb-3'>
                             <input value={bookDetails.category} onChange={(e)=>setBookDetails({...bookDetails,category:e.target.value})}
            type="text" placeholder='Category' className='w-full p-2 bg-white rounded'/>
                        </div>
                        {/* upload book images */}
                        <div className='my-10 flex justify-center items-center'>
                           <label htmlFor="bookImages">
    <input onChange={(e)=>handleUploadBookImage(e)} type="file" id='bookImages' hidden />

    <img width={'200px'} height={'200px'} style={{borderRadius:'50%'}} src={preview?preview:"https://static.vecteezy.com/system/resources/thumbnails/020/995/194/small_2x/3d-minimal-file-document-upload-icon-cloud-computing-concept-laptop-with-an-upload-icon-and-progress-bar-3d-illustration-png.png"} alt="" />
</label>
                        </div>
                       {/* Preview uploaded images */}
{
    preview && 
    <div className='flex justify-center items-center mb-3'>
        {
            previewList.map((imageURL,index)=>(
                <img key={index} className='mx-2' width={'70px'} height={'70px'} src={imageURL} alt="bookcard" />
            ))
        }
        {
            previewList.length<3 &&
            <label htmlFor="bookUpload">
                <input onChange={(e)=>handleUploadBookImage(e)} type="file" id='bookUpload' hidden/>
                <FaPlus className='text-2xl ms-3'/>
            </label>
        }
    </div>
}
</div>
</div>
    
    
                {/* reset and add books */}
                <div className='flex md:justify-end mt-10 px-5 justify-center'>
                    <button onClick={resetForm} className='bg-gray-600 text-white px-3 py-2 rounded hover:bg-white hover:text-gray-600'>RESET</button>
                    <button onClick={handleAddBook} className='bg-blue-600 text-white px-3 py-2 rounded hover:bg-white hover:text-blue-600 ms-5'>ADD BOOK DETAILS</button>
                </div>
                        <ToastContainer position='top-center' theme='colored' autoClose={3000} />
                
            </div>

        </>
    )
}

export default UploadBooks
