// // // src/components/Auth/Register.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toast } from 'react-toastify';

const Register = () => {
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        email: '',
        password: '',
        phone: '',
        city: '',
        tinNumber: ''
    });
    const { register, loading } = useAuth();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { fname, lname, email, password, phone, city, tinNumber } = formData;
        if (!fname || !lname || !email || !password || !phone || !city || !tinNumber) {
            toast.error("Please fill in all fields.");
            return;
        }
        await register(formData);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-lg shadow-md">
                <h2 className="text-3xl font-bold text-center text-gray-900">Create an Account</h2>
                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="fname" className="block text-sm font-medium text-gray-700">First Name</label>
                            <input
                                id="fname"
                                name="fname"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.fname}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div>
                            <label htmlFor="lname" className="block text-sm font-medium text-gray-700">Last Name</label>
                            <input
                                id="lname"
                                name="lname"
                                type="text"
                                required
                                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                value={formData.lname}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.email}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.password}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.phone}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                        <input
                            id="city"
                            name="city"
                            type="text"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.city}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <label htmlFor="tinNumber" className="block text-sm font-medium text-gray-700">TIN Number</label>
                        <input
                            id="tinNumber"
                            name="tinNumber"
                            type="text"
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                            value={formData.tinNumber}
                            onChange={handleChange}
                            disabled={loading}
                        />
                    </div>
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={loading}
                        >
                            {loading ? 'Registering...' : 'Register'}
                        </button>
                    </div>
                </form>
                <div className="text-center text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out">
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Register;

// // src/components/Auth/Register.jsx
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { toast } from 'react-toastify';

// const Register = () => {
//     const [formData, setFormData] = useState({
//         fname: '',
//         lname: '',
//         email: '',
//         password: '',
//         phone: '',
//         city: '',
//         tinNumber: '',
//         tinImage: null
//     });
//     const [imagePreview, setImagePreview] = useState(null);
//     const { register, loading } = useAuth();

//     const handleChange = (e) => {
//         const { name, value, type, files } = e.target;
        
//         if (type === 'file') {
//             const file = files[0];
//             setFormData({ ...formData, [name]: file });
            
//             // Create image preview
//             if (file) {
//                 const reader = new FileReader();
//                 reader.onloadend = () => {
//                     setImagePreview(reader.result);
//                 };
//                 reader.readAsDataURL(file);
//             } else {
//                 setImagePreview(null);
//             }
//         } else {
//             setFormData({ ...formData, [name]: value });
//         }
//     };

//     const validateForm = () => {
//         const { fname, lname, email, password, phone, city, tinNumber, tinImage } = formData;
        
//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber || !tinImage) {
//             toast.error("Please fill in all fields including TIN image.");
//             return false;
//         }

//         // Email validation
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email)) {
//             toast.error("Please enter a valid email address.");
//             return false;
//         }

//         // Password validation
//         if (password.length < 6) {
//             toast.error("Password must be at least 6 characters long.");
//             return false;
//         }

//         // Ethiopian phone number validation
//         const phoneRegex = /^\+251\d{9}$/;
//         if (!phoneRegex.test(phone)) {
//             toast.error("Please enter a valid Ethiopian phone number (+251XXXXXXXXX).");
//             return false;
//         }

//         // TIN number validation (10 digits)
//         const tinRegex = /^\d{10}$/;
//         if (!tinRegex.test(tinNumber)) {
//             toast.error("TIN number must be a valid 10-digit number.");
//             return false;
//         }

//         // File validation
//         if (tinImage) {
//             const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
//             if (!validTypes.includes(tinImage.type)) {
//                 toast.error("Please upload a valid image file (JPEG, PNG, GIF, WebP).");
//                 return false;
//             }

//             if (tinImage.size > 5 * 1024 * 1024) { // 5MB limit
//                 toast.error("Image size must be less than 5MB.");
//                 return false;
//             }
//         }

//         return true;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         if (!validateForm()) {
//             return;
//         }

//         // Create FormData for file upload
//         const submitData = new FormData();
//         Object.keys(formData).forEach(key => {
//             submitData.append(key, formData[key]);
//         });

//         await register(submitData);
//     };

//     const removeImage = () => {
//         setFormData({ ...formData, tinImage: null });
//         setImagePreview(null);
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
//             <div className="w-full max-w-2xl p-8 space-y-6 bg-white rounded-lg shadow-md">
//                 <h2 className="text-3xl font-bold text-center text-gray-900">Create an Account</h2>
//                 <form className="space-y-4" onSubmit={handleSubmit} encType="multipart/form-data">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label htmlFor="fname" className="block text-sm font-medium text-gray-700">
//                                 First Name *
//                             </label>
//                             <input
//                                 id="fname"
//                                 name="fname"
//                                 type="text"
//                                 required
//                                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                                 value={formData.fname}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                                 placeholder="Enter your first name"
//                             />
//                         </div>
//                         <div>
//                             <label htmlFor="lname" className="block text-sm font-medium text-gray-700">
//                                 Last Name *
//                             </label>
//                             <input
//                                 id="lname"
//                                 name="lname"
//                                 type="text"
//                                 required
//                                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                                 value={formData.lname}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                                 placeholder="Enter your last name"
//                             />
//                         </div>
//                     </div>

//                     <div>
//                         <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                             Email Address *
//                         </label>
//                         <input
//                             id="email"
//                             name="email"
//                             type="email"
//                             autoComplete="email"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.email}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="your.email@example.com"
//                         />
//                     </div>

//                     <div>
//                         <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                             Password *
//                         </label>
//                         <input
//                             id="password"
//                             name="password"
//                             type="password"
//                             autoComplete="new-password"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.password}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="Minimum 6 characters"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Password must be at least 6 characters long
//                         </p>
//                     </div>

//                     <div>
//                         <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
//                             Phone Number *
//                         </label>
//                         <input
//                             id="phone"
//                             name="phone"
//                             type="tel"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.phone}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="+251XXXXXXXXX"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Format: +251 followed by 9 digits (e.g., +251911234567)
//                         </p>
//                     </div>

//                     <div>
//                         <label htmlFor="city" className="block text-sm font-medium text-gray-700">
//                             City *
//                         </label>
//                         <input
//                             id="city"
//                             name="city"
//                             type="text"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.city}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="Enter your city"
//                         />
//                     </div>

//                     <div>
//                         <label htmlFor="tinNumber" className="block text-sm font-medium text-gray-700">
//                             TIN Number *
//                         </label>
//                         <input
//                             id="tinNumber"
//                             name="tinNumber"
//                             type="text"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.tinNumber}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="10-digit TIN number"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Must be a valid 10-digit Tax Identification Number
//                         </p>
//                     </div>

//                     {/* TIN Image Upload */}
//                     <div>
//                         <label htmlFor="tinImage" className="block text-sm font-medium text-gray-700">
//                             TIN Certificate Image *
//                         </label>
//                         <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
//                             <div className="space-y-1 text-center">
//                                 {imagePreview ? (
//                                     <div className="space-y-2">
//                                         <img 
//                                             src={imagePreview} 
//                                             alt="TIN preview" 
//                                             className="mx-auto h-32 object-contain"
//                                         />
//                                         <div className="flex space-x-2 justify-center">
//                                             <button
//                                                 type="button"
//                                                 onClick={removeImage}
//                                                 className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                                             >
//                                                 Remove Image
//                                             </button>
//                                             <label className="cursor-pointer inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//                                                 Change Image
//                                                 <input
//                                                     id="tinImage"
//                                                     name="tinImage"
//                                                     type="file"
//                                                     accept="image/*"
//                                                     className="sr-only"
//                                                     onChange={handleChange}
//                                                     disabled={loading}
//                                                 />
//                                             </label>
//                                         </div>
//                                     </div>
//                                 ) : (
//                                     <>
//                                         <svg
//                                             className="mx-auto h-12 w-12 text-gray-400"
//                                             stroke="currentColor"
//                                             fill="none"
//                                             viewBox="0 0 48 48"
//                                             aria-hidden="true"
//                                         >
//                                             <path
//                                                 d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
//                                                 strokeWidth={2}
//                                                 strokeLinecap="round"
//                                                 strokeLinejoin="round"
//                                             />
//                                         </svg>
//                                         <div className="flex text-sm text-gray-600">
//                                             <label
//                                                 htmlFor="tinImage"
//                                                 className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
//                                             >
//                                                 <span>Upload TIN certificate</span>
//                                                 <input
//                                                     id="tinImage"
//                                                     name="tinImage"
//                                                     type="file"
//                                                     accept="image/*"
//                                                     className="sr-only"
//                                                     onChange={handleChange}
//                                                     disabled={loading}
//                                                     required
//                                                 />
//                                             </label>
//                                             <p className="pl-1">or drag and drop</p>
//                                         </div>
//                                         <p className="text-xs text-gray-500">
//                                             PNG, JPG, GIF up to 5MB
//                                         </p>
//                                     </>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     {/* Form Requirements */}
//                     <div className="bg-blue-50 p-4 rounded-md">
//                         <h4 className="text-sm font-medium text-blue-800 mb-2">Registration Requirements:</h4>
//                         <ul className="text-sm text-blue-700 space-y-1">
//                             <li className="flex items-center">
//                                 <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                 </svg>
//                                 Valid Ethiopian phone number (+251 format)
//                             </li>
//                             <li className="flex items-center">
//                                 <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                 </svg>
//                                 10-digit TIN number
//                             </li>
//                             <li className="flex items-center">
//                                 <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                 </svg>
//                                 Clear image of TIN certificate
//                             </li>
//                             <li className="flex items-center">
//                                 <svg className="w-4 h-4 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                                 </svg>
//                                 Password minimum 6 characters
//                             </li>
//                         </ul>
//                     </div>

//                     <div>
//                         <button
//                             type="submit"
//                             className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
//                             disabled={loading}
//                         >
//                             {loading ? (
//                                 <>
//                                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                     </svg>
//                                     Registering...
//                                 </>
//                             ) : (
//                                 'Create Account'
//                             )}
//                         </button>
//                     </div>
//                 </form>

//                 <div className="text-center text-sm">
//                     <p className="text-gray-600">
//                         Already have an account?{' '}
//                         <Link 
//                             to="/login" 
//                             className="font-medium text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out"
//                         >
//                             Sign In
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Register;

// // src/components/Auth/Register.jsx
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../../context/AuthContext';
// import { toast } from 'react-toastify';

// const Register = () => {
//     const [formData, setFormData] = useState({
//         fname: '',
//         lname: '',
//         email: '',
//         password: '',
//         phone: '',
//         city: '',
//         tinNumber: ''
//     });
//     const [tinImage, setTinImage] = useState(null);
//     const [imagePreview, setImagePreview] = useState(null);
//     const { register, loading } = useAuth();

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setTinImage(file);
            
//             // Create image preview
//             const reader = new FileReader();
//             reader.onloadend = () => {
//                 setImagePreview(reader.result);
//             };
//             reader.readAsDataURL(file);
//         }
//     };

//     const validateForm = () => {
//         const { fname, lname, email, password, phone, city, tinNumber } = formData;
        
//         if (!fname || !lname || !email || !password || !phone || !city || !tinNumber || !tinImage) {
//             toast.error("Please fill in all fields including TIN image.");
//             return false;
//         }

//         // Email validation
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailRegex.test(email)) {
//             toast.error("Please enter a valid email address.");
//             return false;
//         }

//         // Password validation
//         if (password.length < 6) {
//             toast.error("Password must be at least 6 characters long.");
//             return false;
//         }

//         // Ethiopian phone number validation
//         const phoneRegex = /^\+251\d{9}$/;
//         if (!phoneRegex.test(phone)) {
//             toast.error("Please enter a valid Ethiopian phone number (+251XXXXXXXXX).");
//             return false;
//         }

//         // TIN number validation (10 digits)
//         const tinRegex = /^\d{10}$/;
//         if (!tinRegex.test(tinNumber)) {
//             toast.error("TIN number must be a valid 10-digit number.");
//             return false;
//         }

//         // File validation
//         if (tinImage) {
//             const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
//             if (!validTypes.includes(tinImage.type)) {
//                 toast.error("Please upload a valid image file (JPEG, PNG, GIF, WebP).");
//                 return false;
//             }

//             if (tinImage.size > 5 * 1024 * 1024) { // 5MB limit
//                 toast.error("Image size must be less than 5MB.");
//                 return false;
//             }
//         }

//         return true;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         if (!validateForm()) {
//             return;
//         }

//         // Create FormData for file upload
//         const submitData = new FormData();
//         Object.keys(formData).forEach(key => {
//             submitData.append(key, formData[key]);
//         });
//         submitData.append('tinImage', tinImage); // Add the file

//         await register(submitData);
//     };

//     const removeImage = () => {
//         setTinImage(null);
//         setImagePreview(null);
//         // Reset file input
//         const fileInput = document.getElementById('tinImage');
//         if (fileInput) fileInput.value = '';
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
//             <div className="w-full max-w-2xl p-8 space-y-6 bg-white rounded-lg shadow-md">
//                 <h2 className="text-3xl font-bold text-center text-gray-900">Create an Account</h2>
//                 <form className="space-y-4" onSubmit={handleSubmit} encType="multipart/form-data">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label htmlFor="fname" className="block text-sm font-medium text-gray-700">
//                                 First Name *
//                             </label>
//                             <input
//                                 id="fname"
//                                 name="fname"
//                                 type="text"
//                                 required
//                                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                                 value={formData.fname}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                                 placeholder="Enter your first name"
//                             />
//                         </div>
//                         <div>
//                             <label htmlFor="lname" className="block text-sm font-medium text-gray-700">
//                                 Last Name *
//                             </label>
//                             <input
//                                 id="lname"
//                                 name="lname"
//                                 type="text"
//                                 required
//                                 className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                                 value={formData.lname}
//                                 onChange={handleChange}
//                                 disabled={loading}
//                                 placeholder="Enter your last name"
//                             />
//                         </div>
//                     </div>

//                     <div>
//                         <label htmlFor="email" className="block text-sm font-medium text-gray-700">
//                             Email Address *
//                         </label>
//                         <input
//                             id="email"
//                             name="email"
//                             type="email"
//                             autoComplete="email"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.email}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="your.email@example.com"
//                         />
//                     </div>

//                     <div>
//                         <label htmlFor="password" className="block text-sm font-medium text-gray-700">
//                             Password *
//                         </label>
//                         <input
//                             id="password"
//                             name="password"
//                             type="password"
//                             autoComplete="new-password"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.password}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="Minimum 6 characters"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Password must be at least 6 characters long
//                         </p>
//                     </div>

//                     <div>
//                         <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
//                             Phone Number *
//                         </label>
//                         <input
//                             id="phone"
//                             name="phone"
//                             type="tel"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.phone}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="+251XXXXXXXXX"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Format: +251 followed by 9 digits (e.g., +251911234567)
//                         </p>
//                     </div>

//                     <div>
//                         <label htmlFor="city" className="block text-sm font-medium text-gray-700">
//                             City *
//                         </label>
//                         <input
//                             id="city"
//                             name="city"
//                             type="text"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.city}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="Enter your city"
//                         />
//                     </div>

//                     <div>
//                         <label htmlFor="tinNumber" className="block text-sm font-medium text-gray-700">
//                             TIN Number *
//                         </label>
//                         <input
//                             id="tinNumber"
//                             name="tinNumber"
//                             type="text"
//                             required
//                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
//                             value={formData.tinNumber}
//                             onChange={handleChange}
//                             disabled={loading}
//                             placeholder="10-digit TIN number"
//                         />
//                         <p className="mt-1 text-xs text-gray-500">
//                             Must be a valid 10-digit Tax Identification Number
//                         </p>
//                     </div>

//                     {/* TIN Image Upload */}
//                     <div>
//                         <label htmlFor="tinImage" className="block text-sm font-medium text-gray-700">
//                             TIN Certificate Image *
//                         </label>
//                         <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
//                             <div className="space-y-1 text-center">
//                                 {imagePreview ? (
//                                     <div className="space-y-2">
//                                         <img 
//                                             src={imagePreview} 
//                                             alt="TIN preview" 
//                                             className="mx-auto h-32 object-contain"
//                                         />
//                                         <div className="flex space-x-2 justify-center">
//                                             <button
//                                                 type="button"
//                                                 onClick={removeImage}
//                                                 className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
//                                             >
//                                                 Remove Image
//                                             </button>
//                                             <label className="cursor-pointer inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
//                                                 Change Image
//                                                 <input
//                                                     id="tinImage"
//                                                     name="tinImage"
//                                                     type="file"
//                                                     accept="image/*"
//                                                     className="sr-only"
//                                                     onChange={handleFileChange}
//                                                     disabled={loading}
//                                                 />
//                                             </label>
//                                         </div>
//                                     </div>
//                                 ) : (
//                                     <>
//                                         <svg
//                                             className="mx-auto h-12 w-12 text-gray-400"
//                                             stroke="currentColor"
//                                             fill="none"
//                                             viewBox="0 0 48 48"
//                                             aria-hidden="true"
//                                         >
//                                             <path
//                                                 d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
//                                                 strokeWidth={2}
//                                                 strokeLinecap="round"
//                                                 strokeLinejoin="round"
//                                             />
//                                         </svg>
//                                         <div className="flex text-sm text-gray-600">
//                                             <label
//                                                 htmlFor="tinImage"
//                                                 className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
//                                             >
//                                                 <span>Upload TIN certificate</span>
//                                                 <input
//                                                     id="tinImage"
//                                                     name="tinImage"
//                                                     type="file"
//                                                     accept="image/*"
//                                                     className="sr-only"
//                                                     onChange={handleFileChange}
//                                                     disabled={loading}
//                                                     required
//                                                 />
//                                             </label>
//                                             <p className="pl-1">or drag and drop</p>
//                                         </div>
//                                         <p className="text-xs text-gray-500">
//                                             PNG, JPG, GIF up to 5MB
//                                         </p>
//                                     </>
//                                 )}
//                             </div>
//                         </div>
//                     </div>

//                     <div>
//                         <button
//                             type="submit"
//                             className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
//                             disabled={loading}
//                         >
//                             {loading ? (
//                                 <>
//                                     <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                                         <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                                         <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                                     </svg>
//                                     Registering...
//                                 </>
//                             ) : (
//                                 'Create Account'
//                             )}
//                         </button>
//                     </div>
//                 </form>

//                 <div className="text-center text-sm">
//                     <p className="text-gray-600">
//                         Already have an account?{' '}
//                         <Link 
//                             to="/login" 
//                             className="font-medium text-blue-600 hover:text-blue-500 transition duration-150 ease-in-out"
//                         >
//                             Sign In
//                         </Link>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Register;