import { Employe } from "@/app/types";
import {
  NativeSelectField,
  NativeSelectRoot,
} from "@/components/ui/native-select";

export const SelectEmploye = ({
  employes,
  onSelect,
}: {
  employes: Employe[];
  onSelect: (employeId: string) => void;
}) => {
  return (
    <NativeSelectRoot>
      <NativeSelectField onChange={(e) => onSelect(e.target.value)}>
        {employes.map((employe) => (
          <option value={employe.id} key={employe.id}>
            {employe.prenom} {employe.nom}
          </option>
        ))}
      </NativeSelectField>
    </NativeSelectRoot>
  );
};
