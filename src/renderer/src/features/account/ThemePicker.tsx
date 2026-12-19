import { Section } from "~/components/ui/card";
import { AddTheme, ThemeCards } from "~/features/themes/ThemePicker";
import { themeFor, useThemeSettings } from "~/lib/themes";

export function ThemePicker({ id }: { id?: string }) {
  const settings = useThemeSettings();
  const light = themeFor(settings, "light").label;
  const dark = themeFor(settings, "dark").label;
  const modeWord = { system: "System", light: "Light", dark: "Dark" }[settings.mode];
  const description = `${modeWord} mode, ${light === dark ? light : `${light} light and ${dark} dark`}`;
  return (
    <Section id={id} title="Application theme" description={description} className="gap-[15px]" tools={<AddTheme />}>
      <ThemeCards />
    </Section>
  );
}
