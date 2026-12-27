"use client";

import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Input,
  Checkbox,
  Button,
} from "@material-tailwind/react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { FormEvent, useState, useEffect } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { getSafeRedirectPath } from "@/helpers/redirect";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { data: session } = useSession();
  const router = useRouter();
  const params = useSearchParams();
  const query = params?.get("callbackUrl");

  useEffect(() => {
    if (session) {
      router.replace(
        getSafeRedirectPath(query, window.location.origin)
      );
    }
  }, [router, query, session]);

  const handleShowPass = () => setShowPass((prev) => !prev);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const destination = getSafeRedirectPath(query, window.location.origin);
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl: destination,
      });

      if (res?.error) {
        toast.error("Invalid email or password.", {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
        });
        return;
      }

      router.replace(destination);
    } catch {
      toast.error("Unable to sign in. Please try again.", {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  if (session) {
    return (
      <div className="flex flex-col justify-center items-center flex-1 text-2xl">
        Redirecting...
      </div>
    );
  } else {
    return (
      <Card color="white" className="px-4 pb-2 max-w-sm w-full shadow-blue-300">
        <CardHeader
          variant="gradient"
          color="blue"
          className="mb-4 grid h-28 place-items-center"
        >
          <Typography variant="h3" color="white">
            Sign In
          </Typography>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardBody className="flex flex-col gap-4">
            <Input
              crossOrigin={""}
              label="Email"
              size="lg"
              color="blue"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              crossOrigin={""}
              label="Password"
              type={`${showPass ? "text" : "password"}`}
              size="lg"
              color="blue"
              icon={
                showPass ? (
                  <EyeIcon
                    onClick={handleShowPass}
                    className="h-5 w-5 text-blue-500 cursor-pointer"
                  />
                ) : (
                  <EyeSlashIcon
                    onClick={handleShowPass}
                    className="h-5 w-5 cursor-pointer"
                  />
                )
              }
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="-ml-2.5">
              <Checkbox crossOrigin={""} label="Remember Me" color="blue" />
            </div>
          </CardBody>

          <CardFooter className="pt-0">
            <Button
              type="submit"
              variant="gradient"
              fullWidth
              color="blue"
              disabled={loading}
            >
              Sign In
            </Button>
            <Typography variant="small" className="mt-6 flex justify-center">
              Don&apos;t have an account?
              <Typography
                as={Link}
                href="/signup"
                variant="small"
                color="blue"
                className="ml-1 font-bold"
              >
                Sign up
              </Typography>
            </Typography>
          </CardFooter>
        </form>
      </Card>
    );
  }
};

export default LoginForm;
