import { fetchApi } from "@/app/apiClient";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

export const useCotisationForm = ({
  bulletinId,
  onClose,
}: {
  bulletinId: string;
  onClose: () => void;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const router = useRouter();

  const onSubmit = async (data: unknown) => {
    try {
      await fetchApi("cotisation", "POST", {
        ...(data as { nom: string; taux: number }),
        bulletinId,
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      router.refresh();
    }
  };

  return { register, handleSubmit, errors, onSubmit };
};
