import Form from "@/components/auth/Form"

const Login = () => {
    return (
        <div className=" h-screen w-screen flex flex-row">
            <div className="hidden lg:flex flex-col justify-center items-center  w-[45%] h-full">
                <div className="relative w-full h-96 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700  shadow-2xl overflow-hidden flex items-center justify-center h-screen">
                    <div className="absolute inset-0 opacity-20">
                        <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                                </pattern>
                            </defs>
                            <rect width="100" height="100" fill="url(#grid)" />
                        </svg>
                    </div>
                    <div className="relative z-10 text-center">
                        <div className="text-6xl mb-4 animate-bounce">👋</div>
                        <h2 className="text-white text-3xl font-bold mb-2">Welcome Back</h2>
                        <p className="text-blue-100 text-sm">Access your store in seconds</p>
                    </div>
                </div>

            </div>

            <div className="h-screen w-[50%]  flex items-center justify-center">
                <Form isLoggedIn={true} />
            </div>
        </div>
    )
}

export default Login