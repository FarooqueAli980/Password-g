import { useState , useCallback ,useEffect, useRef} from 'react'


function App() {
 const [length, setLength]=useState(8)
 const [numberAllowed, setNumberAllowed]=useState(false);
 const [charAllowed,setCharAllowed]=useState(false)
 const [password, setPassword]=useState("")
  // useRef hook
 const passwordRef=useRef(null)

  const passwordGenerator=useCallback(()=>{
    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str+="0123456789"
    if(charAllowed) str+="!@#$%^&*-_+=[]{}`~"

    for(let i=1; i<=length; i++){
      const char=Math.floor(Math.random()*str.length)
      pass+=str.charAt(char)
    }
     setPassword(pass)
     
    
  },[length,numberAllowed,charAllowed, setPassword]);
    const copyPasswordToClipboard=useCallback(()=>{
      passwordRef.current?.select();
      passwordRef.current?.setSelectionRange(0,30); 
      window.navigator.clipboard.writeText(password)
    },[password])
  useEffect(()=>{
    passwordGenerator();
  },[length, numberAllowed, charAllowed, passwordGenerator])
  
return (
  <>
    <div className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto shadow-md rounded-lg px-4 py-8 mt-12 text-orange-500 bg-gray-400">
      <h1 className='text-black text-center my-3'>
        Password Generator
      </h1>
      {/* Password Display and Copy Button */}
      <div className="flex flex-col md:flex-row items-center gap-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full md:w-[85%] py-2.5 px-4 rounded-xl text-black"
          placeholder="password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPasswordToClipboard}
          className="outline-none bg-blue-700 text-white  hover:bg-blue-300 px-4 py-2 rounded-xl w-full md:w-auto"
          
        >
          Copy
        </button>
      </div>

      {/* Options */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm mt-6">
        {/* Length Slider */}
        <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(Number(e.target.value))}
          />
          <label className="text-black">Length: {length}</label>
        </div>

        {/* Numbers Checkbox */}
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label className="text-black">Numbers</label>
        </div>

        {/* Characters Checkbox */}
        <div className="flex items-center gap-x-2">
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label className="text-black">Characters</label>
        </div>
      </div>
    </div>
  </>
);

}

export default App
