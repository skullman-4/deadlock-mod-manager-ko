import {
  MenubarContent,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "@deadlock-mods/ui/components/menubar";
import { LaptopIcon, MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useTheme } from "@/components/providers/theme";

export function MenuModeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <MenubarMenu>
      <MenubarTrigger>테마</MenubarTrigger>
      <MenubarContent forceMount>
        <MenubarRadioGroup value={theme}>
          <MenubarRadioItem onClick={() => setTheme("light")} value='light'>
            <SunIcon className='mr-2 h-4 w-4' />
            <span>밝게</span>
          </MenubarRadioItem>
          <MenubarRadioItem onClick={() => setTheme("dark")} value='dark'>
            <MoonIcon className='mr-2 h-4 w-4' />
            <span>어둡게</span>
          </MenubarRadioItem>
          <MenubarRadioItem onClick={() => setTheme("system")} value='system'>
            <LaptopIcon className='mr-2 h-4 w-4' />
            <span>시스템</span>
          </MenubarRadioItem>
        </MenubarRadioGroup>
      </MenubarContent>
    </MenubarMenu>
  );
}
