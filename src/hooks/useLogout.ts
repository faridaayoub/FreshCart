import { deleteToken } from "@/features/auth/server/auth.actions";
import { setAuthinfo } from "@/features/auth/store/auth.slice";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export default function useLogout() {
  const dispatch = useDispatch();
  const router = useRouter();

  const logout = async () => {
    await deleteToken();

    dispatch(setAuthinfo({ isAuthenticated: false, userInfo: null }));

    toast.success("User logged out Successfully");

    router.push("/login");
    router.refresh();
  };

  return { logout };
}