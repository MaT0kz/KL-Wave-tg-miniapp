import notifyStyles from "@constants/notifyToastStyles";
import { Toaster } from 'react-hot-toast';
import { FormProvider } from "@components/FormContext/FormContext";

function App() {
    /* const navigate = useNavigate();

    useEffect(() => {
        navigate(ROUTER.INDEX.path);
    }, []); */

    return (
        <Toaster toastOptions={notifyStyles}/>
    );
}

export default App;