import { loginUser } from "@/src/services/api";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      console.log("Login Sucess:", data);
      router.push("/users");
    },
    onError: (error) => {
      console.error("login error:", error);
    },
  });
  return mutation;
};
