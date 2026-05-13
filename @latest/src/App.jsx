import React, { useState } from "react";

const App = () => {
  const [input, setInput] = useState("");
  
  function clearValue (){
    console.log("jeiii");
    
    setInput("");
  }

  function handleInput (value) {
    //  const Number=input.split()
      let firstNumber;
      let secondNumber;
      let result;
      // console.log("this is the firs,",firstNumber);
      // console.log("this is the firs,",secondNumber);

    if(value == "="){
        if( input.includes("+")) {
          console.log("check", input)
          const Number = input.split("+");
          console.log("Number :" ,Number);
          
          firstNumber = Number[0]
          secondNumber=Number[1]
          console.log("firstNumber from + ",firstNumber );
          console.log("seconndNumber from + ",secondNumber );
          result=(parseInt(firstNumber)+parseInt(secondNumber));
          console.log(result);
          setInput(result);
          // break;
        } 
        else if(input.includes('-')){
           console.log("check", input)
          const Number = input.split("-");
          console.log("Number :" ,Number);
          
          firstNumber = Number[0]
          secondNumber=Number[1]
          console.log("firstNumber from + ",firstNumber );
          console.log("seconndNumber from + ",secondNumber );
          result=(parseInt(firstNumber)-parseInt(secondNumber));
          console.log(result);
          setInput(result);
          // break;
        }
        else if(input.includes( '*')){
           console.log("check", input)
          const Number = input.split("*");
          console.log("Number :" ,Number);
          
          firstNumber = Number[0]
          secondNumber=Number[1]
          console.log("firstNumber from + ",firstNumber );
          console.log("seconndNumber from + ",secondNumber );
          result=(parseInt(firstNumber)*parseInt(secondNumber));
          console.log(result);
          setInput(result);
        }
        else if(input.includes('/')){
           console.log("check", input)
          const Number = input.split("/");
          console.log("Number :" ,Number);
          
          firstNumber = Number[0]
          secondNumber=Number[1]
          console.log("firstNumber from + ",firstNumber );
          console.log("seconndNumber from + ",secondNumber );
          result=(parseInt(firstNumber)/parseInt(secondNumber));
          console.log(result);
          setInput(result);
          // break;
        }
        else if(input.includes('%')){
          console.log("check", input)
          const Number = input.split("%");
          console.log("Number :" ,Number);
          
          firstNumber = Number[0]
          secondNumber=Number[1]
          console.log("firstNumber from + ",firstNumber );
          console.log("seconndNumber from + ",secondNumber );
          result=(parseInt(firstNumber)%parseInt(secondNumber));
          console.log(result);
          setInput(result);
          // break;
        }
      
     
      
    }else{
        
        setInput(input + value);
        console.log("firstNumber from else :",input);
        
    } 
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      
      <div className="w-[320px] bg-gray-800 p-5 rounded-3xl shadow-2xl">
        
        {/* Display */}
        <div className="bg-black text-white text-right text-4xl p-5 rounded-2xl mb-5 overflow-hidden"
        >
          {input}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          
          <button className="bg-red-500 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>clearValue()} >
            C
          </button>

          <button className="bg-orange-400 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition" 
           onClick={()=>handleInput('%')}>
            %
          </button>

          <button className="bg-orange-400 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>handleInput('/')}>
            /
          </button>

          <button className="bg-orange-400 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>handleInput('*')}>
            *
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('7')}>
            7
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('8')}>
            8
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('9')}>
            9
          </button>

          <button className="bg-orange-400 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>handleInput('-')}>
            -
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('4')}>
            4
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('5')}>
            5
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('6')}>
            6
          </button>

          <button className="bg-orange-400 text-white h-16 rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>handleInput('+')}>
            +
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('1')}>
            1
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('2')}>
            2
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('3')}>
            3
          </button>

          <button className="bg-green-500 text-white row-span-2 h-[140px] rounded-2xl text-2xl hover:scale-105 transition"
           onClick={()=>handleInput('=')}>
            =
          </button>

          <button className="col-span-2 bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('0')}>
            0
          </button>

          <button className="bg-gray-700 text-white h-16 rounded-2xl text-2xl hover:bg-gray-600"
           onClick={()=>handleInput('.')}>
            .
          </button>

        </div>
      </div>
    </div>
  );
};

export default App;