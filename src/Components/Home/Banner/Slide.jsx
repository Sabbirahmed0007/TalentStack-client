import { Link } from "react-router"

const Slide = ({image, text}) => {
    return (
        <div
            className='w-full bg-center bg-cover h-152 rounded-lg'
            style={{
                backgroundImage: `url("${image}")`,
            }}
        >
            <div className='flex items-center justify-center w-full h-full bg-gray-900/70'>
                <div className='text-center'>
                    <h1 className='text-2xl font-semibold text-white lg:text-4xl max-w-sm lg:max-w-2xl'>
                        {text}
                    </h1>
                    <br />
                    <Link to={'/add-job'} className='w-full px-5 py-4 mt-4 text-sm font-medium text-white capitalize transition-colors duration-600 transform bg-transparent border broder-2 border-b-4 hover:border-b-2 rounded-md lg:w-auto '>
                        Post Job & Hire Expert
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Slide