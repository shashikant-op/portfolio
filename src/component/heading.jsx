import HeadingAnimatedSvg from "../ui/headingsvganimation";
import SvgCurve from "../ui/svgcurve";

export default function Heading({ number, title1, title2 }) {
    return (
      <div className="relative px-3 mt-20  my-10 z-20">
        {/* number */}
        <div className="outline-none  flex flex-col justify-start shrink opacity-6 transform -top-32 2xl:-top-24 w-[71px] flex-none h-auto left-4 lg:left-12 absolute whitespace-pre">
          <h2 className="text-[100px]  sm:text-[130px] md:text-[180px] text-center text-white relative">
            <div className="pt-13 sm:0  sm:p-4  ">
              <span
                className=" dotfont  bg-gradient-to-t from-transparent  to-white bg-clip-text text-transparent"
              >
                {number}
              </span>
            </div>
          </h2>
        </div>
        {/* heading */}
        <div className="flex  items-center flex-nowrap min-h-min overflow-hidden p-0 w-full oswald-400">
        <p className="text-[10vw] md:text-[8vw] lg:text-[12vw] leading-[100%] text-white mr-0 md:mr-3">

            {title1}
            </p>
             {(title1 && title2)?(<HeadingAnimatedSvg text="know more about feature project and works"/>):("")}
            <p className="text-[10vw] md:text-[8vw] lg:text-[12vw] leading-[100%] text-white italic ">
            {title2}
            </p>
        </div>
       {(title1 && title2)?(<SvgCurve/>):("")}
       

      </div>
    );
  }