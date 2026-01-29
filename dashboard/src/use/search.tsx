import { Label } from "@/components/ui/label"
import { SearchInput } from "./components/ui/search";
const App = () => {
  return (
    <>
      <div className="flex gap-10 m-4">
        <div className="w-200 flex flex-col gap-5">

          {/* lg */}
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput placeholder="Your Search Term" size="lg" />
          </div>

        
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput aria-invalid placeholder="Your Search Term" size="lg" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput disabled placeholder="Your Search Term" size="lg" />
          </div>


        </div>

        {/* md */}
        <div className="w-200 flex flex-col gap-5">

          {/* lg */}
          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput placeholder="Your Search Term" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput aria-invalid placeholder="Your Search Term" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput disabled placeholder="Your Search Term" />
          </div>
        </div>


        {/* sm */}
        <div className="w-200 flex flex-col gap-5">

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput placeholder="Your Search Term" size="sm" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput aria-invalid placeholder="Your Search Term" size="sm" />
          </div>

          <div className="flex flex-col gap-0.5">
            <Label htmlFor="email">Enter search query

            </Label>
            <SearchInput disabled placeholder="Your Search Term" size="sm" />
          </div>
        </div>
      </div>
    </>
  );
};
export default App;