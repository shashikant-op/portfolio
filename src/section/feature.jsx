import Featurecard from "../component/featurecard"
import Heading from "../component/heading"
import {featureData} from "../data/index";

const mainfeaturedata=featureData[0];

export default function Feature(){
    return (
        <div className="pt-24 px-3 !mb-10 lg:px-8">
                <Heading number={"01"} title1="Featured" title2="Work" />
                <div className="">
                    <Featurecard
                active 
                title={mainfeaturedata.title}
                tag={mainfeaturedata.tag}
                video={mainfeaturedata.video}
                />
                </div>

                {/* mainfeaturecard */}
                
                
        </div>
    )
}