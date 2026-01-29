import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
const App = () => {
  return (
    <>
      <div className="flex gap-10 m-4">
        <div className="w-200 flex flex-col gap-5">

          {/* lg */}
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input size="lg" placeholder="Input Text Label" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input aria-invalid size="lg" placeholder="Input Text Label" />
          </div>


          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input disabled size="lg" placeholder="Input Text Label" />
          </div>
        </div>

        {/* md */}
        <div className="w-200 flex flex-col gap-5">
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input placeholder="Input Text Label" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input aria-invalid placeholder="Input Text Label" />
          </div>


          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input disabled placeholder="Input Text Label" />
          </div>
        </div>


        {/* sm */}
        <div className="w-200 flex flex-col gap-5">
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input size="sm" placeholder="Input Text Label" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input aria-invalid size="sm" placeholder="Input Text Label" />
          </div>


          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter your text
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 8 8" fill="none">
                <circle cx="4" cy="4" r="3.5" fill="#E94E4E" stroke="white" />
              </svg>
            </Label>
            <Input disabled size="sm" placeholder="Input Text Label" />
          </div>
        </div>
      </div>
    </>
  );
};
export default App;