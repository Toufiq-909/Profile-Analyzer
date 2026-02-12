import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { Highlighter } from "@/components/ui/highlighter"
import { FileUpload } from "@/components/ui/file-upload";
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { ArrowUpIcon } from "lucide-react"
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SpinningText } from "@/components/ui/spinning-text"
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
  Link
} from "react-router-dom";

import { ThirdPartyPreBuiltUI } from 'supertokens-auth-react/recipe/thirdparty/prebuiltui';
import SuperTokens, { SuperTokensWrapper } from "supertokens-auth-react";
import ThirdParty, {Github, Google, Facebook, Apple} from "supertokens-auth-react/recipe/thirdparty";
import Session from "supertokens-auth-react/recipe/session";

import { getSuperTokensRoutesForReactRouterDom } from "supertokens-auth-react/ui";
import * as reactRouterDom from "react-router-dom";


SuperTokens.init({
    appInfo: { 
        // learn more about this on https://supertokens.com/docs/references/frontend-sdks/reference#sdk-configuration
        appName: "Hello",
        apiDomain: "http://localhost:3000",
        websiteDomain: "http://localhost:5173",
        apiBasePath: "/auth",
        websiteBasePath: "/auth",
    },
    recipeList: [
        ThirdParty.init({
            signInAndUpFeature: {
                providers: [
                    Github.init(),
                    Google.init(),
                    Facebook.init(),
                    Apple.init(),
                ]
            }
        }),
        Session.init()
    ]
});
class App extends React.Component {
    render() {
        return (
            <SuperTokensWrapper>
                <BrowserRouter>
                    <Routes>
                        {/*This renders the login UI on the /auth route*/}
                        {getSuperTokensRoutesForReactRouterDom(reactRouterDom, [ThirdPartyPreBuiltUI])}
                        {/*Your app routes*/}
                        <Route path="/" element={<A/>}/>
                    </Routes>
                </BrowserRouter>
            </SuperTokensWrapper>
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
        className="dark:bg-black font-[geist_mono] cursor-pointer bg-white text-black dark:text-white flex items-center space-x-2"
      > My Account
        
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
    <p className={"pt-30 text-center font-[geist_mono] text-3xl"}>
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
  return (
    <div className={"flex justify-center items-center mt-10  "}>
   <div className={"w-[258px] bg-red900 "}>
    <FileUpload  />
   </div>
      <Textarea placeholder="Drop your Resume,GitHub, LeetCode, Codeforces, or any other coding platform links."  className={"w-[30%] h-[2%] ml-2 mr-6 mt-5"}/>
     
        <Button variant="outline" size="icon" aria-label="Submit" className={"mt-9"}>
        <ArrowUpIcon />
      </Button>
    </div>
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

