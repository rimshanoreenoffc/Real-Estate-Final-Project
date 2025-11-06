import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
const Form = ({ isLoggedIn }: { isLoggedIn: Boolean }) => {
    return (
        isLoggedIn ? <div className="flex flex-col justify-center">
            <Card className="p-8 lg:p-10 bg-white shadow-xl border-0">
                <div className="mb-8">
                    <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-2">Welcome Back 👋</h1>
                    <p className="text-slate-600 text-base">Access your account to manage your store and orders.</p>
                </div>




                <form className="space-y-6">
                    <div>
                        <Label htmlFor="userEmail" className="text-slate-700 font-semibold mb-2 block">
                            Email
                        </Label>
                        <Input
                            id="userEmail"
                            type="email"
                            placeholder="you@example.com"

                            className="h-11 bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white"

                        />
                    </div>

                    <div>
                        <Label htmlFor="userPassword" className="text-slate-700 font-semibold mb-2 block">
                            Password
                        </Label>
                        <Input
                            id="userPassword"
                            type="password"
                            placeholder="••••••••"
                            className="h-11 bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white"
                        />
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
                    >

                        "Sign In"
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-slate-600 text-sm">
                        Don't have an account?{" "}
                        <button
                            className="text-blue-600 hover:text-blue-700 font-semibold transition-colors duration-200"
                        >
                            Register now
                        </button>
                    </p>
                </div>
            </Card>
        </div> : <div>Please Log In</div>
    )
}

export default Form