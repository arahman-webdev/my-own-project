import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, X } from "lucide-react";


export default function TopBar() {

    return (
        <div>
            <div className="w-full mx-auto">
                <div className="flex justify-between items-center bg-[#0a0524] p-4 py-4">
                    <div className="flex gap-2 items-center">
                        <span className="flex gap-1.5"><Clock /> Mon - Frd : 8:00 -12:30</span>
                        <span className="flex gap-1.5"><Mail /> email:ar@gmail.com</span>
                        <span className="flex gap-1.5"><MapPin />24 Street, New York, USA</span>
                    </div>
                    <div className="flex gap-3">
                        <i><Facebook size={16} /></i>
                        <i><X size={16}/></i>
                        <i><Instagram size={16}/> </i>
                        <i><Linkedin size={16}/></i>
                    </div>
                </div>
            </div>
        </div>
    )
}
