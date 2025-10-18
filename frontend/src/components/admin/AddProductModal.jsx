import React, { useState } from 'react';

// Icon components
const CloseIcon = () => <div className="w-5 h-5">✕</div>;
const UploadIcon = () => <div className="w-5 h-5">📤</div>;
const ImageIcon = () => <div className="w-5 h-5">🖼️</div>;
const CategoryIcon = () => <div className="w-5 h-5">📁</div>;
const TagIcon = () => <div className="w-5 h-5">🏷️</div>;

const AddProductModal = ( { isOpen, onClose, onProductAdded } ) => {
    const [formData, setFormData] = useState( {
        name: '',
        description: '',
        price: '',
        comparePrice: '',
        cost: '',
        category: '',
        tags: [],
        sku: '',
        barcode: '',
        inventory: '',
        weight: '',
        status: 'draft',
        featured: false
    } );

    const [currentTag, setCurrentTag] = useState( '' );
    const [selectedImages, setSelectedImages] = useState( [] );
    const [isLoading, setIsLoading] = useState( false );

    const categories = [
        'Electronics',
        'Clothing',
        'Home & Garden',
        'Sports',
        'Beauty',
        'Books',
        'Toys',
        'Automotive'
    ];

    const handleInputChange = ( e ) => {
        const { name, value, type, checked } = e.target;
        setFormData( prev => ( {
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        } ) );
    };

    const handleAddTag = () => {
        if ( currentTag.trim() && !formData.tags.includes( currentTag.trim() ) ) {
            setFormData( prev => ( {
                ...prev,
                tags: [...prev.tags, currentTag.trim()]
            } ) );
            setCurrentTag( '' );
        }
    };

    const handleRemoveTag = ( tagToRemove ) => {
        setFormData( prev => ( {
            ...prev,
            tags: prev.tags.filter( tag => tag !== tagToRemove )
        } ) );
    };

    const handleImageUpload = ( e ) => {
        const files = Array.from( e.target.files );
        // In a real app, you would upload to cloud storage
        // For demo, we'll just use the file names
        const newImages = files.map( file => ( {
            id: Math.random().toString( 36 ).substr( 2, 9 ),
            name: file.name,
            url: URL.createObjectURL( file )
        } ) );
        setSelectedImages( prev => [...prev, ...newImages] );
    };

    const handleRemoveImage = ( imageId ) => {
        setSelectedImages( prev => prev.filter( img => img.id !== imageId ) );
    };

    const handleSubmit = async ( e ) => {
        e.preventDefault();
        setIsLoading( true );

        // Simulate API call
        try {
            await new Promise( resolve => setTimeout( resolve, 2000 ) );

            const productData = {
                ...formData,
                images: selectedImages,
                id: Math.random().toString( 36 ).substr( 2, 9 ),
                createdAt: new Date().toISOString()
            };

            onProductAdded( productData );
            handleClose();
        } catch ( error ) {
            console.error( 'Error adding product:', error );
        } finally {
            setIsLoading( false );
        }
    };

    const handleClose = () => {
        setFormData( {
            name: '',
            description: '',
            price: '',
            comparePrice: '',
            cost: '',
            category: '',
            tags: [],
            sku: '',
            barcode: '',
            inventory: '',
            weight: '',
            status: 'draft',
            featured: false
        } );
        setSelectedImages( [] );
        setCurrentTag( '' );
        onClose();
    };

    if ( !isOpen ) return null;

    return (
        <div className="fixed inset-0  backdrop-blur bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
                        <p className="text-gray-600 mt-1">Fill in the product details below</p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <CloseIcon />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-120px)]">
                    <div className="p-6 space-y-6">
                        {/* Basic Information */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Product Name *
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="Enter product name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Category *
                                </label>
                                <div className="relative">
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none transition-all"
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map( category => (
                                            <option key={category} value={category}>{category}</option>
                                        ) )}
                                    </select>
                                    <div className="absolute right-3 top-3">
                                        <CategoryIcon />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Description *
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                required
                                rows={4}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                placeholder="Describe the product features and benefits..."
                            />
                        </div>

                        {/* Pricing */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Price *
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        required
                                        step="0.01"
                                        min="0"
                                        className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Compare Price
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        name="comparePrice"
                                        value={formData.comparePrice}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        min="0"
                                        className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Cost Price
                                </label>
                                <div className="relative">
                                    <span className="absolute left-3 top-3 text-gray-500">$</span>
                                    <input
                                        type="number"
                                        name="cost"
                                        value={formData.cost}
                                        onChange={handleInputChange}
                                        step="0.01"
                                        min="0"
                                        className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Inventory & Shipping */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    SKU *
                                </label>
                                <input
                                    type="text"
                                    name="sku"
                                    value={formData.sku}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="SKU-001"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Barcode
                                </label>
                                <input
                                    type="text"
                                    name="barcode"
                                    value={formData.barcode}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="123456789"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Inventory *
                                </label>
                                <input
                                    type="number"
                                    name="inventory"
                                    value={formData.inventory}
                                    onChange={handleInputChange}
                                    required
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="100"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Weight (kg)
                                </label>
                                <input
                                    type="number"
                                    name="weight"
                                    value={formData.weight}
                                    onChange={handleInputChange}
                                    step="0.1"
                                    min="0"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="0.5"
                                />
                            </div>
                        </div>

                        {/* Tags */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tags
                            </label>
                            <div className="flex flex-wrap gap-2 mb-3">
                                {formData.tags.map( tag => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm"
                                    >
                                        {tag}
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveTag( tag )}
                                            className="ml-2 hover:text-purple-900"
                                        >
                                            ✕
                                        </button>
                                    </span>
                                ) )}
                            </div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={currentTag}
                                    onChange={( e ) => setCurrentTag( e.target.value )}
                                    onKeyPress={( e ) => e.key === 'Enter' && ( e.preventDefault(), handleAddTag() )}
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                    placeholder="Add a tag and press Enter"
                                />
                                <button
                                    type="button"
                                    onClick={handleAddTag}
                                    className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                >
                                    <TagIcon />
                                </button>
                            </div>
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Product Images
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-purple-400 transition-colors">
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                    id="image-upload"
                                />
                                <label htmlFor="image-upload" className="cursor-pointer">
                                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <UploadIcon />
                                    </div>
                                    <p className="text-gray-600">
                                        <span className="text-purple-600 font-medium">Click to upload</span> or drag and drop
                                    </p>
                                    <p className="text-gray-500 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                                </label>
                            </div>

                            {/* Image Preview */}
                            {selectedImages.length > 0 && (
                                <div className="mt-4">
                                    <p className="text-sm font-medium text-gray-700 mb-3">Selected Images:</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {selectedImages.map( image => (
                                            <div key={image.id} className="relative group">
                                                <img
                                                    src={image.url}
                                                    alt={image.name}
                                                    className="w-full h-24 object-cover rounded-lg"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoveImage( image.id )}
                                                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    ✕
                                                </button>
                                            </div>
                                        ) )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Status & Options */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Status
                                </label>
                                <select
                                    name="status"
                                    value={formData.status}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="active">Active</option>
                                    <option value="archived">Archived</option>
                                </select>
                            </div>

                            <div className="flex items-center space-x-4">
                                <label className="flex items-center space-x-3">
                                    <input
                                        type="checkbox"
                                        name="featured"
                                        checked={formData.featured}
                                        onChange={handleInputChange}
                                        className="w-4 h-4 text-purple-600 focus:ring-purple-500 rounded"
                                    />
                                    <span className="text-sm font-medium text-gray-700">Featured Product</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-6 py-3 text-gray-700 hover:text-gray-900 font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <div className="flex space-x-3">
                            <button
                                type="button"
                                onClick={() => {
                                    setFormData( prev => ( { ...prev, status: 'draft' } ) );
                                    // Save as draft logic here
                                }}
                                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Save Draft
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium shadow-lg"
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Adding Product...</span>
                                    </div>
                                ) : (
                                    'Add Product'
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};



export default AddProductModal;
