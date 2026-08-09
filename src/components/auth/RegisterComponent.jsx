import { useNavigate } from "react-router";
import { useUserRegisterMutation } from "../../services/authApi"
import { z } from "zod";
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod";
import { toast, ToastContainer } from "react-toastify";
import { GoogleLoginComponent } from "../oauth/GoogleComponent";
import { GithubLoginComponent } from "../oauth/GitHubcomponent";

export default function RegisterComponent() {
    const [registerRequest] = useUserRegisterMutation();
    const navigate = useNavigate();

    // Validation schema
    const formSchema = z
        .object({
            username: z
                .string()
                .min(1, "Please input username")
                .min(3, "Username must be at least 3 characters"),
            email: z
                .string()
                .min(1, "Please input email")
                .email("Please enter a valid email"),
            password: z
                .string()
                .min(6, "Password must be at least 6 characters")
                .max(100, "Password must be at most 100 characters")
                .regex(/[A-Z]/, {
                    message: "Password must contain at least one uppercase letter",
                })
                .regex(/[a-z]/, {
                    message: "Password must contain at least one lowercase letter",
                })
                .regex(/[0-9]/, {
                    message: "Password must contain at least one number",
                })
                .regex(/[^A-Za-z0-9]/, {
                    message: "Password must contain at least one special character",
                }),
            confirmPassword: z
                .string()
                .min(1, "Please confirm your password"),
        })

        // check password == confirm password
        .refine((data) => data.password === data.confirmPassword, {
            message: "Password do not match",
            path: ["confirmPassword"],
        });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            phoneNumber: "0123456789",
            address: {
                addressLine1: "PP",
                addressLine2: "PP",
                road: "St.2",
                linkAddress: "PP"
            },
            profile: ""

        },
    });

    const handleRegisterSubmit = async (data) => {
        try {
            const registerData = {
                username: data.username,
                email: data.email,
                password: data.password,
                confirmPassword: data.confirmPassword,
                address: {
                    addressLine1: "PP",
                    addressLine2: "PP",
                    road: "St.2",
                    linkAddress: "PP"
                },
                profile: "https://i.pinimg.com/736x/aa/03/49/aa034996c51f9490986af5e99083f936.jpg"
            };

            console.log("Sending:", registerData);

            const result = await registerRequest({
                userRegisterRequest: registerData,
            });

            console.log("Register result:", result);

            if (result?.data) {
                toast.success("You have registered successfully!");

                setTimeout(() => {
                    navigate("/auth/login", { replace: true });
                }, 2000);
            } else {
                console.log("Backend error:", result?.error);
                toast.error("Registration failed!");
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong!");
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-white">
            <ToastContainer />
            <div className="w-full flex items-center justify-center">
                <div className="w-3/4 max-w-md p-8 bg-white shadow-lg rounded-lg">
                    <h2 className="text-2xl font-bold text-blue-600 mb-6">Register</h2>
                    <form onSubmit={handleSubmit(handleRegisterSubmit)}>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm mb-2">Username</label>
                            <input
                                type="text"
                                name="username"
                                placeholder="Enter your username"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("username")}
                            />

                            {errors.username && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.username.message}
                                </p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm mb-2">Email</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("email")}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm mb-2">Password</label>
                            <input
                                type="password"
                                name="password"
                                placeholder="Enter your password"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("password")}
                            />

                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm mb-2">
                                Confirm Password
                            </label>
                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm your password"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                {...register("confirmPassword")}
                            />
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                            Sign up
                        </button> */}
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                        >
                            Sign up
                        </button>
                    </form>


                    {/* btn google login */}
                    <GoogleLoginComponent/>
                    {/* btn github login */}
                    <GithubLoginComponent/>


                    {/* <button className="w-full mt-4 border border-gray-300 py-2 rounded-lg flex items-center justify-center hover:bg-gray-100 transition">
                        <img
                            src="https://www.svgrepo.com/show/355037/google.svg"
                            alt="Google"
                            className="w-5 h-5 mr-2"
                        />
                        Register with Google
                    </button> */}
                    <p className="mt-6 text-sm text-center text-gray-600">
                        Already have an account?
                        <a href="/auth/login" className="text-blue-600 hover:underline">
                            Login
                        </a>
                    </p>
                </div>
            </div>
        </div>

    )
}
