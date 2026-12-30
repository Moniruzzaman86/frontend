import { useQuery } from "@tanstack/react-query";
import axo from "../../assets/axios/Axios";

// One place to read public shop data. `path` is the API address after /api/v1/.
export const useShopData = (path, enabled = true) =>
    useQuery({
        queryKey: ["shop", path],
        queryFn: async () => (await axo.get(path)).data,
        enabled,
        retry: 1,
        staleTime: 5 * 60 * 1000,
    });
