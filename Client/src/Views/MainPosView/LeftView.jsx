import React, { useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import categoryStore from '../../Store/CategoryStore'
import CategoryProvider from '../../Hooks/CategoryProvider';
import ProductList from './ProductList';
import { useAuthContext } from '../../Auth/AuthProvider';
import WindowSizeProvider from '../../Hooks/WindowSizeProvider';
import { BsReverseLayoutTextSidebarReverse } from "react-icons/bs";

const LeftView = ({ toggleRightView }) => {
    const { width } = WindowSizeProvider()
    const { categoryList, insertCategory } = categoryStore()
    const { getCategories } = CategoryProvider()
    const { user } = useAuthContext()
    const [categories, setCategories] = useState([])
    const [searchValue, setSearchValue] = useState('')
    const [selectedCategory, setSelectedCategory] = useState(null)
    const date = new Date().toLocaleDateString('EN-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    })

    useEffect(() => {
       if(categoryList){
         const newCategories = [...categoryList]
        newCategories.unshift({ id: null, category_name: 'All' })
        setCategories(newCategories)
       }
    }, [categoryList])


    return (
        <div className='flex-1 overflow-auto p-5 flex flex-col space-y-5 h-full relative'>
            {/* Top Part */}
            <div className='w-full flex flex-row items-center justify-between'>
                {/* Search Input */}
                <div className=' w-52 semiSm:w-64 lg:w-96 relative h-full group'>
                    <input 
                        value={searchValue} 
                        onChange={(e) => setSearchValue(e.target.value)} 
                        type="text" 
                        placeholder='Search products...' 
                        className='ps-4 py-3 text-xs border-2 border-gray-100 outline-none w-full h-full rounded-2xl pe-12 lg:text-sm lg:ps-6 shadow-sm focus:border-theme-medium focus:shadow-md transition-all duration-300' 
                    />
                    <button className='absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg text-gray-400 group-focus-within:text-theme-medium transition-colors'>
                        <CiSearch size={width <= 1023 ? 20 : 24} />
                    </button>
                </div>

                <div className='hidden lg:flex items-center h-full gap-4 px-4 py-2 bg-white rounded-2xl shadow-sm border border-gray-50'>
                    <div className='text-right'>
                        <h6 className='font-black text-gray-900 text-sm lg:text-base leading-none '>{user?.name}</h6>
                        <p className='text-[0.6rem] lg:text-[0.7rem] text-gray-400 font-bold uppercase tracking-wider mt-1'>{date}</p>
                    </div>
                    <div className='relative'>
                        {
                            user?.profile_picture ?
                                <img src={user?.profile_picture} alt='profile' className='w-11 h-11 rounded-xl aspect-square object-cover shadow-md border-2 border-white' />

                                :
                                <div className='w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg border-2 border-white'>
                                    <p className='text-white text-xl font-black'>{user?.name?.charAt(0)}</p>
                                </div>
                        }
                        <div className='absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full'></div>
                    </div>
                </div>

                <button onClick={() => toggleRightView()} className='md:hidden  px-2 bg-theme-medium py-2 rounded'>
                    <BsReverseLayoutTextSidebarReverse color='white' />
                </button>

            </div>

            {/* Category List */}
            <div className=''>
                <h6 className='text-gray-800 font-extrabold' >Categories</h6>
                <div className='noScrollBar whitespace-nowrap flex-nowrap justify-start overflow-x-scroll flex items-center gap-5 lg:gap-10 py-2'>
                    {/* {
                categories?.sort((a,b)=> new Date(b.created_at) - new Date(a.created_at)).map((category, index)=>{
                    return (
                        <button key={category.id} onClick={()=>{setSelectedCategory(category.id)}} className={`${selectedCategory === category.id ? 'bg-theme-medium text-white' : 'bg-white'} text-xs lg:text-sm whitespace-nowrap px-3 py-2 rounded shadow-sm font-medium`}>
                            {category.category_name}
                        </button>
                    )
                })
            } */}
                </div>
            </div>

            {/* Product List */}
            <section className='scrollBar flex-1  overflow-y-auto'>
                <h6 className='text-gray-800 font-extrabold mb-2' >Select menu</h6>
                <ProductList searchValue={searchValue} selectedCategory={selectedCategory} />
            </section>
        </div>
    )
}

export default LeftView