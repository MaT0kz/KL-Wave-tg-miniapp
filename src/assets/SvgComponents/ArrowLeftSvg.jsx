import SvgTemplate from "../../components/Svg/SvgTemplate";

const ArrowLeftSvg = ({ className = "" }) => {
    return (
        <SvgTemplate className={className}>
            <svg
                width="20"
                height="12"
                viewBox="0 0 20 12"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M1 6L6 11M1 6L6 1M1 6H19"
                    // stroke="#2D2E2E"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </SvgTemplate>
    );
};

export default ArrowLeftSvg;
