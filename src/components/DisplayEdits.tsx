import type { EditableFieldType } from "../pages/Profile";
import ProfileEdit from "./ProfileEdit";

interface DisplayEditsProps {
  editableField: EditableFieldType;
} 

export default function DisplayEdits({ editableField}: DisplayEditsProps) {

  if (editableField === null) return null;

  if (editableField === "password") {
    return (
      <div>
        Password edit component
      </div>
    );   
  }

  if (editableField === "personalData") {
    return <ProfileEdit />;
  }

  return null;
}
