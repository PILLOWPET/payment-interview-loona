import { useCotisationForm } from "@/components/custom/useCotisationForm";
import { Button } from "@/components/ui/button";
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input, VStack } from "@chakra-ui/react";

export const AjouterCotisationModal = ({
  open,
  setOpen,
  bulletinId,
}: {
  open: boolean;
  setOpen: (_new: boolean) => void;
  bulletinId: string;
}) => {
  const { register, handleSubmit, errors, onSubmit } = useCotisationForm({
    bulletinId,
    onClose: () => setOpen(false),
  });

  return (
    <DialogRoot lazyMount open={open} onOpenChange={(e) => setOpen(e.open)}>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Ajouter une cotisation</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <VStack>
              <Field
                label="Nom de la cotisation"
                errorText="Champ requis"
                invalid={!!errors.nom}
              >
                <Input
                  {...register("nom", { required: true })}
                  placeholder="Ex: CRDS"
                />
              </Field>
              <Field
                label="Taux de la cotisation (%)"
                errorText="Champ requis"
                invalid={!!errors.taux}
              >
                <Input
                  {...register("taux", { required: true })}
                  placeholder="Ex: 10"
                />
              </Field>
            </VStack>
          </DialogBody>
          <DialogFooter>
            <DialogActionTrigger asChild>
              <Button variant="outline" type="button">
                Annuler
              </Button>
            </DialogActionTrigger>
            <Button type="submit">Sauvegarder</Button>
          </DialogFooter>
          <DialogCloseTrigger />
        </form>
      </DialogContent>
    </DialogRoot>
  );
};
