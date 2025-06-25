import myimage from "../assets/images/myimages.png";
import Livetime from "../ui/live-clock";
import { TypeAnimation } from 'react-type-animation';

import GraphemeSplitter from 'grapheme-splitter'; // npm i grapheme-splitter
function Profile() {
  return (
<div className="flex flex-col-reverse  items-center gap-y-7 sm:gap-y-10 px-2 sm:px-4 transition-colors duration-75 text-white object-cover lg:flex-row">

      {/* Profile Image */}
      <div className="relative  flex w-[150px]  h-[150px] lg:w-[80px] lg:h-[80px] md:w-[100px] md:h-[100px] items-center justify-center bg-gradient-to-r rounded-full from-blue-700 to-green-500">
        <img 
          className="rounded-full overflow-hidden w-[145px] h-[145px] lg:w-[75px] lg:h-[75px] md:w-[95px] md:h-[95px] border-[0.2vw] border-blue-950 object-cover"
          src={myimage} alt="profile img" 
        />
        {/* Online Indicator */}
        <div className="w-4 h-4  sm:w-3 sm:h-3 rounded-full bg-green-500 absolute right-3 bottom-5 lg:bottom-4 lg:right-0"></div>
      </div>

      {/* Profile Name */}
      <div className="text-2xl lg:text-3xl md:text-3xl text-white font-medium lg:ml-3">
      <TypeAnimation
  sequence={[
    // Same substring at the start will only be typed once, initially
    ' SHASHI KANT SHARMA',
    10000,
    'MERN DEVLOPMENT',
    2000,
     'WEB SECURITY',
    2000,
    'DEVOPS',
    2000,
  ]}
  speed={50}
 className="text-2xl lg:text-3xl md:text-3xl text-white font-medium lg:ml-3"
  repeat={Infinity}
/>
       
      </div>
    </div>
  );
}

export default Profile;
