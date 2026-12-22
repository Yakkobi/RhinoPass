Var HadDesktopShortcut

; Leaves "Create desktop shortcut" unticked on the last page of setup.
!macro NSIS_HOOK_PREFINISHPAGE
  !define MUI_FINISHPAGE_SHOWREADME_NOTCHECKED
!macroend

!macro NSIS_HOOK_PREINSTALL
  StrCpy $HadDesktopShortcut 0
  ${If} ${FileExists} "$DESKTOP\${PRODUCTNAME}.lnk"
    StrCpy $HadDesktopShortcut 1
  ${EndIf}
!macroend

; Silent (/S) and passive (/P) installs skip the last page and always add a desktop shortcut.
; This removes it again, unless there already was one.
!macro NSIS_HOOK_POSTINSTALL
  ${If} $HadDesktopShortcut = 0
    ${If} ${Silent}
    ${OrIf} $PassiveMode = 1
      Delete "$DESKTOP\${PRODUCTNAME}.lnk"
    ${EndIf}
  ${EndIf}
!macroend
