import UserContactsPage from "@pages/UserContactsPage/UserContactsPage";
import { useForm } from "@components/FormContext/FormContext";

const ContactsPageForm = () => {

    const { formState } = useForm();
    console.log(formState.step)
    return (
        <UserContactsPage
            brief={formState.data}
        />
    )
};

export default ContactsPageForm;
