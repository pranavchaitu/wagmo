import { AuthButton } from "./ui/auth-button";
import { ModeToggle } from "./ui/mode-toggle";

export default function () {
    
    return (
        <div className="flex justify-around items-center">
            <div>wagmo.</div>
            <div className="flex gap-3 items-center">
                <AuthButton />
                <ModeToggle />
            </div>
        </div>
    )
}