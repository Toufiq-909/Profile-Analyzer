import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Highlighter } from "@/components/ui/highlighter"
import { FileUpload } from "@/components/ui/file-upload";
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { ArrowUpIcon } from "lucide-react"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SpinningText } from "@/components/ui/spinning-text"
  import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState } from "react";
import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate


} from "react-router-dom";



import { analyze } from "../../api/analyze";


class App extends React.Component {
    render() {
        return (
            
                <BrowserRouter>
                    <Routes>
                        
                       
                        <Route path="/" element={<A/>}/>
                        <Route path="/auth" element={<Auth/>}/>
                        
                    </Routes>
                </BrowserRouter>
          
        );
    }
}


function A()
{
  return(
   <>
<NavbarDemo />
      <Heading/>
      <Text/>
      <Input/>
     
    
   </>
  )
}
export default App;

 function NavbarDemo() {
  let nav=useNavigate();  
 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative w-full">
      <Navbar>
        {/* Desktop Navigation */}
        <NavBody>
          <NavbarLogo />
          <NavItems  />
          <div className="flex items-center gap-4 ">
            <AnimatedThemeToggler  className={"z-40 cursor-pointer"}/>
             <HoverBorderGradient
        containerClassName="rounded-full"
        as="button"
        className="z-40 dark:bg-black font-[geist_mono] cursor-pointer bg-white text-black dark:text-white flex items-center space-x-2"
      onClick={()=>{
        nav("/auth")
      }}> My Account
        
      </HoverBorderGradient>

            
          </div>
        </NavBody>

        {/* Mobile Navigation */}

         <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>
 <p className={"mt-4 font-[geist_mono]"}>AI-powered profile insights for secure, fast, reliable</p>
          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            
            <div className="flex items-center gap-4">
            <AnimatedThemeToggler  className={"z-40"}/>
             <HoverBorderGradient
        containerClassName="rounded-full"
        as="button"
        className="dark:bg-black font-[geist_mono] bg-white text-black dark:text-white flex items-center space-x-2"
      > My Account
        
      </HoverBorderGradient>

            
          </div>
            
            
          </MobileNavMenu>
        </MobileNav>
       
      </Navbar>
     
      {/* Navbar */}
    </div>
  );
}
function Heading()
{
  return(
    <p className={"pt-19 text-center font-[geist_mono] text-3xl"}>
  Getting your{" "}
  <Highlighter action="underline" color="#228B22">
   resume rejected?
  </Highlighter>{" "}
  <br/>
  <br/>
  {" "}
  <Highlighter action="highlight" color="#FF69B4">
    We’ll tell you why
  </Highlighter>
  
</p>
  )
}
function Input()
{
  let [input,setinput]=useState("");
  let [msg,setmsg]=useState("");
  return (
   <div className="flex flex-col bgred-900 h-[300px] justify-around">
     <div className={"flex justify-center items-center mt-10  "}>
   <div className={"w-[258px] bg-red900 "}>
    <FileUpload  />
   </div>
      <Textarea placeholder="Drop your Resume,GitHub, LeetCode, Codeforces, or any other coding platform links."  className={"w-[30%] h-[2%] ml-2 mr-6 mt-5"}
      onChange={(event)=>{
        setinput(event.target.value);
      }}/>
     
        <Button variant="outline" size="icon" aria-label="Submit" className={"mt-9"} onClick={async()=>{
          let res=await analyze(input);
          setmsg(res);
        }}>
        <ArrowUpIcon />
      </Button>
      
    </div>
    <p className="text-center">{msg}</p>
   </div>
  )

}
function Auth()
{
  return(


  
    <Card className="relative mx-auto w-full max-w-sm mt-12 pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src="..\public\p2.jpg"
        alt="Event cover"
        className="relative z-20 aspect-video w-full object-cover mb-2"
      />
      <CardHeader>
        <CardAction>
          <Badge variant="secondary">OAuth</Badge>
        </CardAction>
        <CardTitle>Login or Sign Up</CardTitle>
        <CardDescription>
          Sign in to unlock all app features.
        </CardDescription>
      </CardHeader>
      <CardFooter>
        <Button className="w-full" onClick={()=>{
          window.location.href="http://localhost:3000/google"
        }}>
          <div className="flex bg-red900 w-[80%] justify-center items-center">
            <img className="mr-4" width="24" height="24" src="https://img.icons8.com/color/48/google-logo.png" alt="google-logo"/>
            <p className="ml-4">Login with google</p>
          </div>
          </Button>
      </CardFooter>
    </Card>
  )


  
}


 function Text() {
  const words="Roast Funny Honest Gen-z"
  return (
    <div className={"font-[geist_mono] flex flex-col items-center"}>
      <p className={"text-3xl mt-12"}>Pick the mood</p>
      <TextGenerateEffect words={words} />
    </div>
  );
}
function Footer()
{
  return(
    <div className={"flex justify-center mt-20"}>
       <SpinningText>Bulit By Toufiq</SpinningText>

    </div>
  )
}

