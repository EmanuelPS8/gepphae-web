import { FormPanel } from "../components/FormPanel";
import { InputText } from "../components/inputs/InputText";
import { useState } from "react";

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value);
    };
    
    return (
        <div>
            <FormPanel title="LOGIN">
                <div>
                    <InputText label="Email" type="email" onChange={handleEmailChange} value={email} />
                    <InputText label="Password" type="password" onChange={handlePasswordChange} value={password} />
                </div>
            </FormPanel>
        </div>
    )
}