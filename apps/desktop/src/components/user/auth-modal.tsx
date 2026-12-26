import { Button } from "@deadlock-mods/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@deadlock-mods/ui/components/dialog";
import { Input } from "@deadlock-mods/ui/components/input";
import { Label } from "@deadlock-mods/ui/components/label";
import { toast } from "@deadlock-mods/ui/components/sonner";
import {
  ExternalLinkIcon,
  LoaderIcon,
  LogInIcon,
} from "@deadlock-mods/ui/icons";
import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuth, oidcListenerManager } from "@/hooks/use-auth";
import { initiateOIDCLogin } from "@/lib/auth/oidc";

type AuthStep = "idle" | "redirecting" | "code-entry";

const FALLBACK_TIMEOUT_MS = 5000;

// `prominent` renders a primary button for places where signing in is the main action.
const AuthModal = ({ prominent = false }: { prominent?: boolean }) => {
  const { t } = useTranslation();
  const { isAuthenticated, isLoading } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<AuthStep>("idle");
  const [code, setCode] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClose = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsOpen(false);
    setStep("idle");
    setCode("");
  };

  const exchangeCodeMutation = useMutation({
    mutationFn: (code: string) => oidcListenerManager.handleCodeExchange(code),
    meta: { skipGlobalErrorHandler: true },
  });

  useEffect(() => {
    if (isAuthenticated && isOpen) {
      handleClose();
    }
  }, [isAuthenticated, isOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  if (isAuthenticated) {
    return null;
  }

  const handleSignInClick = () => {
    setIsOpen(true);
    setStep("redirecting");

    initiateOIDCLogin();

    timeoutRef.current = setTimeout(() => {
      setStep("code-entry");
    }, FALLBACK_TIMEOUT_MS);
  };

  const handleCodeSubmit = () => {
    if (!code.trim()) {
      toast.error(t("auth.pleaseEnterCode"));
      return;
    }

    exchangeCodeMutation.mutate(code.trim());
  };

  return (
    <>
      <Button
        variant={prominent ? "default" : "ghost"}
        size='sm'
        className={
          prominent
            ? undefined
            : "h-7 gap-1.5 px-2.5 text-xs font-medium text-muted-foreground hover:text-foreground"
        }
        icon={<LogInIcon className='size-4' />}
        disabled={isLoading}
        onClick={handleSignInClick}>
        {t("auth.signIn")}
      </Button>

      <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
        <DialogContent className='sm:max-w-[425px]'>
          {step === "redirecting" && (
            <>
              <DialogHeader>
                <DialogTitle>로그인 중</DialogTitle>
                <DialogDescription>
                  로그인할 브라우저를 여는 중...
                </DialogDescription>
              </DialogHeader>
              <div className='flex flex-col items-center gap-4 py-8'>
                <div className='flex items-center gap-3 text-muted-foreground'>
                  <LoaderIcon className='size-5 animate-spin' />
                  <span>인증을 기다리는 중...</span>
                </div>
                <p className='text-center text-sm text-muted-foreground'>
                  브라우저에서 로그인을 마치세요. 이 창은 자동으로 바뀝니다.
                </p>
              </div>
              <DialogFooter>
                <Button variant='outline' onClick={handleClose}>
                  취소
                </Button>
                <Button
                  variant='ghost'
                  onClick={() => setStep("code-entry")}
                  icon={<ExternalLinkIcon className='size-4' />}>
                  코드 직접 입력
                </Button>
              </DialogFooter>
            </>
          )}

          {step === "code-entry" && (
            <>
              <DialogHeader>
                <DialogTitle>인증 코드 입력</DialogTitle>
                <DialogDescription>
                  로그인한 뒤 브라우저에 표시된 코드를 복사해 아래에 붙여넣으세요.
                </DialogDescription>
              </DialogHeader>
              <div className='grid gap-4 py-4'>
                <div className='grid gap-2'>
                  <Label htmlFor='auth-code'>
                    {t("auth.authorizationCodeLabel")}
                  </Label>
                  <Input
                    id='auth-code'
                    placeholder={t("auth.pasteCodePlaceholder")}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleCodeSubmit();
                      }
                    }}
                    autoFocus
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant='outline' onClick={handleClose}>
                  {t("common.cancel")}
                </Button>
                <Button
                  onClick={handleCodeSubmit}
                  disabled={exchangeCodeMutation.isPending}
                  icon={<LogInIcon className='size-4' />}
                  isLoading={exchangeCodeMutation.isPending}>
                  {exchangeCodeMutation.isPending
                    ? t("auth.signingIn")
                    : t("auth.signIn")}
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AuthModal;
