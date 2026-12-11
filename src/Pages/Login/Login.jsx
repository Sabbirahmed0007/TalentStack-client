import React, { useContext, useState } from 'react';
import logo from '../../assets/TalentStack Neon Orbit Logo.png'
import logoOnly from '../../assets/Futuristic TalentStack Neon Emblem logo.png'
import { Eye, EyeClosed, EyeOff } from 'lucide-react';
import { AuthContext } from '../../Provider/AuthProvider';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';

const Login = () => {

    const { login, logInWithGoogle }= useContext(AuthContext)
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    // Login with google

    const handleLoginWithGoogle = async() => {
        try {
            await logInWithGoogle()
            toast.success('Signed in Successfully')
            navigate('/')
            
        } catch (err) {
            console.log(err);
            toast.error(err?.message);
        }
    }


    // Login with email and password
    const handleLogin = async(e) => {
        e.preventDefault();
        const target = e.target;
        const email = target.email.value.trim();
        const password = target.password.value;

       
        
        
        try {
            const result = await login(email, password);
            console.log(result);
            
            toast.success('Signed in Successfully')
            navigate('/')
        } catch (error) {
            console.log(err);
            toast.error(err?.message);
        }


    }

    return (
        <div>

            <div className="flex  max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-lg dark:bg-gray-800 lg:max-w-md">
                {/* <div
                    className="hidden bg-contain lg:block lg:w-1/2 bg-no-repeat "
                    style={{
                        backgroundImage: `url('${logoOnly}')`
                    }}
                ></div> */}

                <div className="w-full px-6 py-8 md:px-8 ">
                    <div className="flex justify-center mx-auto">
                        <img className="w-24 h-24 rounded-full" src={logoOnly} alt="" />
                    </div>

                    <p className="mt-3 text-xl text-center text-gray-600 dark:text-gray-200">
                        Welcome back!
                    </p>

                    <a href="#" className="flex items-center justify-center mt-4 text-gray-600 transition-colors duration-300 transform border rounded-lg dark:border-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
                        {/* Google */}
                        <button className="btn bg-white text-black border-[#e5e5e5] w-full" onClick={handleLoginWithGoogle}>
                            <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                            Login with Google
                        </button>
                    </a>

                    <div className="flex items-center justify-between mt-4">
                        <span className="w-1/5 border-b dark:border-gray-600 lg:w-1/4"></span>

                        <a href="#" className="text-xs text-center text-gray-500 uppercase dark:text-gray-400 hover:underline">or login
                            with email</a>

                        <span className="w-1/5 border-b dark:border-gray-400 lg:w-1/4"></span>
                    </div>

                    <form action="" onSubmit={handleLogin}>
                        <div>
                            <p className='text-red-500 my-3 text-center'>{ error}</p>
                        </div>

                        <div className="mt-4">
                            <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-200" htmlFor="LoggingEmailAddress">Email Address</label>
                            <input id="LoggingEmailAddress"
                            name='email'
                            className="block w-full px-4 py-2 text-gray-700 bg-white border rounded-lg dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-blue-300" type="email" />
                        </div>

                        <div className="mt-4 relative">
                            <div className="flex justify-between">
                                <label className="block mb-2 text-sm font-medium text-gray-600 dark:text-gray-200" htmlFor="loggingPassword">Password</label>
                                <a href="#" className="text-xs text-gray-500 dark:text-gray-300 hover:underline">Forget Password?</a>
                            </div>

                            <input id="loggingPassword"
                            name='password'    
                                className="block w-full px-4 py-2 text-gray-700 bg-white border rounded-lg dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-blue-300 " type={showPassword ? "text" : "password"} />
                            <span onClick={()=>setShowPassword(!showPassword)} className='absolute right-3 top-9'>
                                {showPassword?<EyeOff/>:<Eye /> }
                                
                             </span>
                        </div>

                        <div className="mt-6">
                            <button className="btn w-full px-6 py-3 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-gray-700 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring focus:ring-gray-300 focus:ring-opacity-50" type='submit'>
                                Sign In
                            </button>
                        </div>
                    </form>


                    <div className="flex items-center justify-between mt-4">
                        <span className="w-1/6 border-b dark:border-gray-600 md:w-1/4"></span>
                        
                        <div className='space-x-1'>
                            <span className='dark:text-gray-400 text-xs'>Don't have an Account?  </span>
                        <a href="/register" className="text-sm  uppercase hover:underline"> sign up</a>
                        </div>

                        <span className="w-1/6 border-b dark:border-gray-600 md:w-1/4"></span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;