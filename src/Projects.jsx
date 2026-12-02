import { useState } from "react"



export default function Projects(){

const [password, setPassword] = useState(false)



return(
<div className="bg-white mt-10 mx-auto max-w-2xs rounded-2xl p-5 shadow-lg">
    <div>
<h1 className="font-bold font-['poppins'] text-xl text-purple-900 text-center">Welcome to our page</h1>
</div>

<form action="">
<div className="mt-5">


<p className="mt-2 font-bold text-purple-900">FullName</p>


<input className="border-2 rounded mt-2 text-sm w-60" type="text"  placeholder="Enter Full name"/>


<p className="mt-2 font-bold  text-purple-900">Password</p>


<div className=" relative">
<input className="border-2 rounded mt-2 text-sm w-60 py-1" type={password ? "text" : "password"} placeholder="Enter Password"  />

 {/* <img src={eyelogo} alt="Toggle Password" className="w-8 h-auto object-contain absolute right-3 top-1/8" /> */}

<button type="button" onClick={() => setPassword(prev => !prev)} className="bg-purple-900 absolute right-3 top-1/3 px-2 text-white font-xs font-['poppins'] rounded-2xl">

   
{password ? "Hide" : "Show"}
</button>
</div>


<p className="mt-2 font-bold  text-purple-900">Email Address</p>



<input className="border-2 rounded mt-2 text-sm w-60" type="text"  placeholder="Enter Email Address"/>




<p className="mt-2 font-bold  text-purple-900">Phone Number</p>



<input className="border-2 rounded mt-2 text-sm w-60 " type="tel"  placeholder="Enter Email Address"/>



</div>




<button className="mt-4 bg-purple-900 px-4 text-white font-['poppins'] rounded"
    
    
    >Register




</button>

</form>
</div>
)
}