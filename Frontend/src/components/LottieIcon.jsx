import { useEffect, useRef } from "react";
import Lottie from "lottie-react";

const LottieIcon = ({ animationData, size = 80, className = 'default' }) => {
    const lottieRef = useRef();

    useEffect(() => {
        lottieRef.current?.play();
    }, []);

    const handleClick = () => {
        lottieRef.current?.stop();
        lottieRef.current?.play();
    };

    return (
        <div
            onClick={handleClick}
            style={{
                width: size,
                height: size,
                cursor: className
            }}
        >
            <Lottie
                lottieRef={lottieRef}
                animationData={animationData}
                autoplay={false}
                loop={false}
            />
        </div >
    );
};

export default LottieIcon;