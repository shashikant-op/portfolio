export default function Header({title,tag}){
    return(
        <div className="flex flex-none flex-nowrap relative p-6 w-full items-center justify-between border border-border h-15 rounded-3xl ">
            <div>
                <p className="text-lg font-medium leading-3 text-white">{title}</p>
            </div>
            <div>
            <p className="text-lg font-medium leading-3 text-white">{tag}</p>
            </div>
        </div>
    )
}