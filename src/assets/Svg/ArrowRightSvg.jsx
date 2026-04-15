import SvgTemplate from "../../components/Svg/SvgTemplate";

const ArrowRightSvg = ({ className = "" }) => {
    return (
        <SvgTemplate className={className}>
            <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M19 6L14 1M19 6L14 11M19 6H1"
                    // stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </SvgTemplate>
    );
};

export default ArrowRightSvg;
