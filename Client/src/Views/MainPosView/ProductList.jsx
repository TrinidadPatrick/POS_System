import React, { useEffect, useState } from 'react'
import ProductProvider from '../../Hooks/ProductProvider'
import productStore from '../../Store/ProductStore'
import emptyImage from '../../MainUtilities/EmptyImage/empty-image.png'
import orderStore from '../../Store/OrderStore'
import OrderItemsProvider from '../../Hooks/OrderItemsProvider'
import orderListStore from '../../Store/OrderListStore'
import { FaCircleMinus } from "react-icons/fa6";
import { FaCirclePlus } from "react-icons/fa6";
import {useQueries, useQuery, useSuspenseQuery} from "@tanstack/react-query";
import ItemSelectionModal from './ItemSelectionModal';

const ProductList = (props) => {
    const {selectedCategory, searchValue} = props
    const {orders, insertOrder} = orderStore() //Single Order in the billing
    const {orderItems, insertOrders} = orderListStore() //All order lists
    const {getProducts} = ProductProvider()
    const {getOrders} = OrderItemsProvider()

    const [isSelectionModalOpen, setIsSelectionModalOpen] = useState(false);
    const [selectedProductForModal, setSelectedProductForModal] = useState(null);

    // useEffect(()=>{
    //     if(staticProducts){
    //         const searchResult = handleSearch(searchValue)
    //         const filtered = selectedCategory ? searchResult.filter((product)=> product.category.id == selectedCategory) : searchResult
    //         setProducts(filtered)
    //     }
    // },[selectedCategory, staticProducts, searchValue])

    const addToBilling = (product) => {
        setSelectedProductForModal(product);
        setIsSelectionModalOpen(true);
    }

    const confirmAdditionToBilling = (selectionData) => {
            const { id, product_name, category, selectedVariant, activePrice, quantity } = selectionData;
            const newOrder = [...orders.orderList]
            const duplicateIndex = newOrder.findIndex((order)=> order.order_product_id === id && order.order_product_variant === selectedVariant)

            if(duplicateIndex !== -1)
            {
                const data = {
                    order_id_number : newOrder[duplicateIndex].order_id_number, 
                    order_product_id : id,
                    order_product_name : product_name,
                    order_product_category_name : category.category_name,
                    order_product_variant : selectedVariant,
                    order_product_original_price : activePrice,
                    order_product_note : '',
                    order_product_price : (Number(activePrice) * quantity) + Number(newOrder[duplicateIndex].order_product_price),
                    order_qty: Number(newOrder[duplicateIndex].order_qty) + quantity,
    
                }
                newOrder.splice(duplicateIndex, 1, data)
                insertOrder({...orders, orderList : newOrder})
                return
            }
            else
            {
                const data = {
                    order_id_number : Math.floor(Math.random() * (9999999 - 1000000) + 1000000),
                    order_product_id : id,
                    order_product_name : product_name,
                    order_product_category_name : category.category_name,
                    order_product_variant : selectedVariant,
                    order_product_original_price : activePrice,
                    order_product_note : '',
                    order_product_price : activePrice * quantity,
                    order_qty: quantity,
    
                }
                insertOrder({...orders, orderList : [...orders.orderList, data]})
                return
            }
    }

    const incrementQty = (productId, selectedVariant) => {
        const newOrders = [...orders.orderList]
        const index = newOrders.findIndex((order)=> order.order_product_id === productId && order.order_product_variant === selectedVariant)
        newOrders[index].order_qty = Number(newOrders[index].order_qty) + 1
        newOrders[index].order_product_price = Number(newOrders[index].order_product_price) + Number(newOrders[index].order_product_original_price)
        insertOrder({...orders, orderList : newOrders})
    }

    const decrementQty = (productId, selectedVariant) => {
        const newOrders = [...orders.orderList]
        const index = newOrders.findIndex((order)=> order.order_product_id === productId && order.order_product_variant === selectedVariant)
        if(newOrders[index].order_qty === 1)
        {
            newOrders.splice(index, 1)
            insertOrder({...orders, orderList : newOrders})
            return
        }
        newOrders[index].order_qty = Number(newOrders[index].order_qty) - 1
        newOrders[index].order_product_price = Number(newOrders[index].order_product_price) - Number(newOrders[index].order_product_original_price)
        insertOrder({...orders, orderList : newOrders})
    }

    const {data, isLoading} = useQuery({
        queryKey: ['products'],
        queryFn: getProducts
    })

    if(isLoading) return null

    console.log(data)

  return (
    <>
    <div className=' w-full gap-3 semiSm:grid-cols-2 grid lg:grid-cols-3 xl:grid-cols-5'>
    {
        data && data?.map((product, index)=>{
            const isSelected = orders.orderList.some((order)=> order.order_product_id === product.id && order.order_product_variant === product.selectedVariant)
            const amount = orders.orderList.find((order)=> order.order_product_id === product.id && order.order_product_variant === product.selectedVariant)?.order_qty
            // const stock = product.variations.length !== 0 ?  product.variations.find((varnt) => varnt.variation_name === product.selectedVariant).variation_stock : product.product_stock
            return (
                <div 
                    onClick={()=>addToBilling(product)} 
                    key={product.id} 
                    className='group cursor-pointer w-full bg-[#F9F9F9] border border-[#EADBC8] rounded-md overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative'
                >
                    {/* Image Section */}
                    <div className='relative w-full aspect-square overflow-hidden bg-gray-50'>
                        <img 
                            className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' 
                            src={product.product_image ? product.product_image : emptyImage} 
                            alt={product.product_name} 
                        />
                        {/* Category Badge - Matches "Popular" badge in image */}
                        <div className='absolute top-3 right-3 bg-[#BF6A2D] text-white px-3 py-1 rounded-full text-[10px] font-bold shadow-md uppercase tracking-wider'>
                            {product.category.category_name}
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className='p-4 flex flex-col gap-1 flex-1 justify-center '>
                        <h1 className='text-[#3E3232] font-bold text-sm lg:text-base line-clamp-1'>
                            {product.product_name}
                        </h1>
                    </div>
                </div>
            )
        })
    }
    </div>
    <ItemSelectionModal 
        product={selectedProductForModal}
        isOpen={isSelectionModalOpen}
        onClose={() => setIsSelectionModalOpen(false)}
        onConfirm={confirmAdditionToBilling}
    />
    </>
  )
}

export default ProductList