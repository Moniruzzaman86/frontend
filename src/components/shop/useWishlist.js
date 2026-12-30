import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axo from "../../assets/axios/Axios";
import { useAuthContext } from "../../context/AuthContext";

export const useWishlist = () => {
    const { user } = useAuthContext();
    const navigate = useNavigate();

    return async (product) => {
        if (!user?.id) {
            toast.info("Sign in to save products to your wishlist");
            navigate("/user/login");
            return;
        }
        try {
            await axo.post(`customer/wishlist/add?product_id=${product.id}&user_id=${user.id}`, null, {
                headers: { Authorization: `Bearer ${user.token}` },
            });
            toast.success("Saved to your wishlist");
        } catch {
            toast.error("That could not be saved. Please try again.");
        }
    };
};
