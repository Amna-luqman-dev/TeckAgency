import Image from "next/image"
export default function app(){
    return(
        <>
    <div className=" grid grid-cols-2 bg-gray-200  w-full min-h-[500px]">
       <div>
        <img src="/next1.jfif" alt="next" 
        width={500}
        height={500}
        className="p-3 my-20 rounded-2xl object-cover"
        />
</div>
<div>
    <h1 className="">Next Js</h1>
<p> Next.js is a React framework for building full-stack web applications. You use React Components to build user interfaces, and Next.js for additional features and optimizations.

It also automatically configures lower-level tools like bundlers and compilers. You can instead focus on building your product and shipping quickly.

Whether you're an individual developer or part of a larger team, Next.js can help you build interactive, dynamic, and fast React applications.
    
     </p>
</div>
        </div>
        </>
    )
}