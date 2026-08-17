import { ArrowRight } from "lucide-react";
import Button from "../../common/Button";

function HeroButtons() {
  return (
    <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">

      <Button>
        Book Your Wedding
      </Button>

      <Button variant="secondary">
        Explore Packages
        <ArrowRight
          size={18}
          className="inline ml-2"
        />
      </Button>

    </div>
  );
}

export default HeroButtons;