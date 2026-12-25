import { DirectionProvider } from "@base-ui/react/direction-provider";
import { Slider } from "../../../slider";

export default function Brightness() {
  return (
    // dir turns the page around; the provider turns the keys and the pointer with it
    <DirectionProvider direction="rtl">
      <div dir="rtl" lang="ar">
        <Slider.Root defaultValue={30} locale="ar-EG">
          <Slider.Label>السطوع</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>
    </DirectionProvider>
  );
}
