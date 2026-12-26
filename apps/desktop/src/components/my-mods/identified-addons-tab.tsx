import { CheckCircle, Search } from "@deadlock-mods/ui/icons";
import type { LocalAddonInfo } from "@/types/mods";
import { AddonSummaryCard } from "./addon-summary-card";

interface IdentifiedAddonsTabProps {
  identifiedAddons: LocalAddonInfo[];
  onAddToLibrary: (addon: LocalAddonInfo) => void;
}

export const IdentifiedAddonsTab = ({
  identifiedAddons,
  onAddToLibrary,
}: IdentifiedAddonsTabProps) => {
  if (identifiedAddons.length === 0) {
    return (
      <div className='flex flex-col items-center justify-center py-12 text-center'>
        <Search className='w-12 h-12 text-muted-foreground/50 mb-4' />
        <p className='text-muted-foreground'>확인된 모드가 없습니다</p>
        <p className='text-sm text-muted-foreground/70 mt-1'>
          직접 만든 애드온이거나 데이터베이스에 없는 애드온일 수 있습니다
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-3'>
      <div className='rounded-md bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 p-3 mb-4'>
        <div className='flex items-start gap-2'>
          <CheckCircle className='w-4 h-4 text-green-600 dark:text-green-400 shrink-0 mt-0.5' />
          <div className='text-xs text-green-800 dark:text-green-200'>
            <p className='font-medium mb-1'>자동으로 추가됨</p>
            <p>
              데이터베이스에서 확인된 모드입니다. 올바른 정보와 함께 라이브러리에 자동으로 추가하고 설치됨으로 표시했습니다.
            </p>
          </div>
        </div>
      </div>
      {identifiedAddons.map((addon) => (
        <AddonSummaryCard
          key={addon.filePath}
          addon={addon}
          onAddToLibrary={onAddToLibrary}
        />
      ))}
    </div>
  );
};
