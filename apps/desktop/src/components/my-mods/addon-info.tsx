import type { LocalAddonInfo } from "@/types/mods";
import { VpkEntriesDisplay } from "./vpk-entries-display";

interface AddonInfoProps {
  addon: LocalAddonInfo;
  isIdentified: boolean;
}

export const AddonInfo = ({ addon, isIdentified }: AddonInfoProps) => {
  if (isIdentified) {
    // Check if this is a prefixed VPK (has remoteId but no matchInfo)
    if (addon.remoteId && !addon.matchInfo) {
      return (
        <div className='space-y-1'>
          <p className='text-xs text-foreground font-medium'>
            다운로드한 모드 (ID: {addon.remoteId})
          </p>
          <p className='text-xs text-muted-foreground'>
            현재 비활성화됨 - 활성화할 수 있음
          </p>
        </div>
      );
    }

    return (
      <div className='space-y-1'>
        <p className='text-xs text-foreground font-medium'>
          {addon.matchInfo?.modName}
        </p>
        <p className='text-xs text-muted-foreground'>
          {addon.matchInfo?.modAuthor && `제작: ${addon.matchInfo.modAuthor} • `}
          {addon.matchInfo?.certainty}% 일치
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-2'>
      <p className='text-xs text-muted-foreground'>
        {(addon.vpkParsed.fingerprint.fileSize / 1024 / 1024).toFixed(1)} MB •{" "}
        파일 {addon.vpkParsed.fingerprint.fileCount}개
      </p>
      {addon.vpkParsed.entries && addon.vpkParsed.entries.length > 0 && (
        <VpkEntriesDisplay entries={addon.vpkParsed.entries} />
      )}
    </div>
  );
};
