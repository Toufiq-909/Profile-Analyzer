
import { useEffect,useState } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button"
export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 1.5
}) => {
  const [scope, animate] = useAnimate();
  const [roast,setroast]=useState(false);

  let wordsArray = words.split(" ");
  useEffect(() => {
    animate("span", {
      opacity: 1,
      filter: filter ? "blur(0px)" : "none",
    }, {
      duration: duration ? duration : 1,
      delay: stagger(0.2),
    });
  }, [scope.current]);

  const renderWords = () => {
    return (
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => {
          return (
           
             <motion.span
              key={word + idx}
              className="ml-4 opacity-0"
              style={{
                filter: filter ? "blur(10px)" : "none",
              }}>
                <Button variant="outline" size="" aria-label="Submit" className={"focus:!bg-pink-400"} onClick={()=>{
                  localStorage.setItem("style",word)

                }} >
              {word}
               </Button>
            </motion.span>
          
          );
        })}
      </motion.div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-4">
        <div
          className="  text-2xl leading-snug tracking-wide">
          {renderWords()}
        </div>
      </div>
    </div>
  );
};
