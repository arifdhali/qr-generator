import {  useLayoutEffect, useRef, useState } from "react";
import demoimage from "../assets/demo.png";

interface QRReceive {
    qrpath?: string;
    isLoading: boolean;
}

const QR = ({ qrpath, isLoading }: QRReceive) => {
    const qrData = useRef<HTMLDivElement>(null);
    const [frameHeight, setFrameHeight] = useState(0);

    useLayoutEffect(() => {
        if (qrData.current) {
            setFrameHeight(qrData.current.clientWidth + 48);
        }
    }, []);

    return (
        <div
            style={{ height: frameHeight + "px", width: frameHeight + "px" }}
            className="position-relative bg-dark p-4 rounded-3 w-fit mt-4 qr-image"
        >
            <div ref={qrData} className="overflow-hidden rounded-3">
                {isLoading ? (
                    <div className="position-absolute top-50 start-50 translate-middle">
                        <div className="loader"></div>
                    </div>
                ) : (
                    <img className="rounded-3 img-fluid" src={qrpath ? `${import.meta.env.VITE_BASE_URL}${qrpath}` : demoimage} alt="QR Code" />
                )}
            </div>
        </div>
    );
};

export default QR;
