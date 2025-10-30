import React from 'react';

const LoginScreen: React.FC = () => {
    return (
        <div className="min-h-screen font-roboto flex flex-col items-center justify-around p-6 text-center text-brand-text-dark overflow-y-auto">
            <div className="flex flex-col items-center z-10 w-full max-w-sm">
                {/* Logo and Slogan */}
                <header className="mt-8 mb-4">
                    <img
                        src="https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/e645/69a4/483aade482a0308b971471f46de9feed?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=jUsGxe8FfI2GC7eE4LAjrRGb5gV5bj22iiiay3ibg4kBqdaHy2pP0bmNvjuyWazbasa6ZEr2LKsewzqpLkYb1YI4rQLzDPofwF7dYbtXxQ3RKSvG94gqR9Rmb4HIcpv1ap1we6EaOlTa45TVPPgtALEYeZTOeVu5brrynvENA30ByODuUHEbLJ~BN9ka~adJR99gLJ~ghZQVW~Ctlf8~DUfB8-H2zGq0PkrGN5Pd3YOS2EJM-RkLlM-g46d6k6eN1KeuoPfW93PmJ~DKp7URJ-O4-rUADRXb50OtAHkdHbJo7zL2fW68FFYQL7mhW9E6U5WltQPmtrIlcy8DCrkgHA__"
                        alt="Progresso Logo"
                        className="w-48 h-48 object-contain mx-auto -mb-8"
                    />
                     <p className="font-righteous text-xl mt-4">
                        “From Rejected,To Be Respected”
                    </p>
                    <h1 className="font-rubik font-bold text-3xl text-brand-secondary mt-6">
                        Welcome!
                    </h1>
                </header>

                {/* Login Form */}
                <main className="w-full mt-8">
                    <p className="font-rubik font-bold text-sm text-brand-text-alt tracking-widest-plus mb-4">
                        OR LOG IN WITH EMAIL
                    </p>
                    <form className="space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-left text-sm font-normal mb-1 ml-1">
                                Email
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="w-full px-4 py-3 bg-brand-input-bg border border-brand-text-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-left text-sm font-normal mb-1 ml-1">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="w-full px-4 py-3 bg-brand-input-bg border border-brand-text-dark rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-secondary"
                            />
                            <div className="text-right mt-2 mr-1">
                                <a href="#" className="font-bold text-sm text-brand-text-subtle hover:underline">
                                    Forgot Password ?
                                </a>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-[149px] h-[44px] mx-auto flex items-center justify-center bg-brand-primary text-brand-text-light font-bold text-lg py-2 rounded-2xl hover:bg-opacity-90 transition-colors mt-6"
                        >
                            LOG IN
                        </button>
                    </form>
                </main>
            </div>

            {/* Sign Up Link */}
            <footer className="z-10 pb-4 mt-4">
                <p className="font-rubik font-medium text-sm tracking-widest-plus">
                    DON’T HAVE AN ACCOUNT?{' '}
                    <a href="#" className="font-bold text-black hover:underline">
                        SIGN UP
                    </a>
                </p>
            </footer>
        </div>
    );
};

export default LoginScreen;
