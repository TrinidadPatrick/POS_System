import React, { useState, useEffect } from 'react';
import { FaCircleMinus, FaCirclePlus, FaXmark } from "react-icons/fa6";
import emptyImage from '../../MainUtilities/EmptyImage/empty-image.png';

const ItemSelectionModal = ({ product, isOpen, onClose, onConfirm }) => {
    const [quantity, setQuantity] = useState(1);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [activePrice, setActivePrice] = useState(0);

    useEffect(() => {
        if (product) {
            setQuantity(1);
            if (product.variations && product.variations.length > 0) {
                setSelectedVariant(product.variations[0]);
                setActivePrice(Number(product.variations[0].variation_price));
            } else {
                setSelectedVariant(null);
                setActivePrice(Number(product.activePrice));
            }
        }
    }, [product, isOpen]);

    if (!isOpen || !product) return null;

    const handleIncrement = () => setQuantity(prev => prev + 1);
    const handleDecrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const handleVariantSelect = (variant) => {
        setSelectedVariant(variant);
        setActivePrice(Number(variant.variation_price));
    };

    const handleConfirm = () => {
        const data = {
            ...product,
            selectedVariant: selectedVariant ? selectedVariant.variation_name : 'Default',
            activePrice: activePrice,
            quantity: quantity,
            totalPrice: activePrice * quantity
        };
        onConfirm(data);
        onClose();
    };

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            {/* Glassmorphic Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300"></div>

            <div 
                className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden flex flex-col relative z-50 animate-[scaleIn_0.2s_ease-out]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b border-gray-100">
                    <h2 className="text-xl font-black text-gray-800 tracking-tight">Select Options</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                        <FaXmark size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 overflow-auto">
                    <div className="flex gap-5 mb-8">
                        <div className="w-28 h-28 flex-none rounded-xl overflow-hidden shadow-lg border-4 border-white">
                            <img 
                                className="w-full h-full object-cover" 
                                src={product.product_image ? product.product_image : emptyImage} 
                                alt={product.product_name} 
                            />
                        </div>
                        <div className="flex-1 py-1">
                            <h3 className="text-lg font-black text-gray-900 leading-tight mb-1">{product.product_name}</h3>
                            <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px] font-bold uppercase tracking-widest">{product.category.category_name}</span>
                            <p className="text-2xl font-black text-theme-medium mt-3">₱{activePrice}</p>
                        </div>
                    </div>

                    {/* Variants */}
                    {product.variations && product.variations.length > 0 && (
                        <div className="mb-8">
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Available Variants</h4>
                            <div className="flex flex-wrap gap-2.5">
                                {product.variations.map((variant) => (
                                    <button
                                        key={variant.id}
                                        onClick={() => handleVariantSelect(variant)}
                                        className={`px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all duration-200 ${
                                            selectedVariant?.id === variant.id
                                                ? 'bg-theme-medium text-white border-theme-medium shadow-md scale-105'
                                                : 'bg-white text-gray-700 border-gray-100 hover:border-theme-light hover:bg-theme-extraLight/20'
                                        }`}
                                    >
                                        {variant.variation_name}
                                        <span className="block opacity-70 font-medium">₱{variant.variation_price}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quantity */}
                    <div className="mb-4">
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Quantity Selection</h4>
                        <div className="flex items-center gap-6 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                            <div className="flex items-center gap-4">
                                <button 
                                    onClick={handleDecrement} 
                                    className="p-1 rounded-full hover:bg-white hover:shadow-sm active:scale-90 transition-all"
                                >
                                    <FaCircleMinus size={28} className="text-theme-medium" />
                                </button>
                                <span className="text-2xl font-black text-gray-900 min-w-[30px] text-center tabular-nums">{quantity}</span>
                                <button 
                                    onClick={handleIncrement}
                                    className="p-1 rounded-full hover:bg-white hover:shadow-sm active:scale-90 transition-all"
                                >
                                    <FaCirclePlus size={28} className="text-theme-medium" />
                                </button>
                            </div>
                            <div className="text-right flex-1 bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total</p>
                                <p className="text-2xl font-black text-gray-900 tabular-nums leading-none">₱{activePrice * quantity}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-gray-100 bg-white flex gap-4">
                    <button 
                        onClick={onClose}
                        className="flex-1 py-3.5 px-6 rounded-xl font-bold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all active:scale-95"
                    >
                        Cancel
                    </button>
                    <button 
                        onClick={handleConfirm}
                        className="flex-[2] py-3.5 px-8 bg-gradient-to-r from-theme-medium to-theme-dark text-white rounded-xl font-black shadow-lg shadow-theme-medium/30 hover:shadow-theme-medium/50 hover:scale-[1.02] transition-all active:scale-95 overflow-hidden relative group/btn"
                    >
                        <span className="relative z-10">Add to Billing</span>
                        <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover/btn:animate-[shimmer_2s_infinite] pointer-events-none"></div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ItemSelectionModal;
