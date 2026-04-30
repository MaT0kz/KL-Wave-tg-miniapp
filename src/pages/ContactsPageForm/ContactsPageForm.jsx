import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useFormContext } from "@components/FormContext/FormContext";

const ContactsPageForm = () => {

    const { formState } = useFormContext();
    return (
        <UserContactsPage
            brief={formState.data}
        />
    )
};

export default ContactsPageForm;