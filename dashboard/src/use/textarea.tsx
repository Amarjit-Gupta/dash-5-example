import { Textarea } from "@/components/ui/textarea"
import { Label } from "./components/ui/label";
const App = () => {
  return (
    <>
      <div className="border flex gap-10 m-4">

        <div className="border flex flex-col gap-5 w-300">

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea placeholder="Text area label" size="sm" />
          </div>


          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea aria-invalid placeholder="Text area label" size="sm" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea disabled placeholder="Text area label" size="sm" />
          </div>

        </div>


        <div className="border flex flex-col gap-5 w-300">

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea placeholder="Text area label" />
          </div>


          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea aria-invalid placeholder="Text area label" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea disabled placeholder="Text area label" />
          </div>



        </div>


        <div className="border flex flex-col gap-5 w-300">
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea placeholder="Text area label" size="lg" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea aria-invalid placeholder="Text area label" size="lg" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Textarea disabled placeholder="Text area label" size="lg" />
          </div>



        </div>



      </div>
    </>
  );
};
export default App;