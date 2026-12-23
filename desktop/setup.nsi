Unicode true
SetCompressor /SOLID lzma
SetCompressorDictSize 64
!include MUI2.nsh
Name "Mix Beauty"
OutFile "dist/BeautyMix-Setup.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\BeautyMix"
!define MUI_ICON icon.ico
!define MUI_UNICON icon.ico
!define MUI_FINISHPAGE_RUN "$INSTDIR\BeautyMix.exe"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE Arabic
!define K "Software\Microsoft\Windows\CurrentVersion\Uninstall\BeautyMix"
VIProductVersion 1.0.0.0
VIAddVersionKey /LANG=${LANG_ARABIC} ProductName "Mix Beauty"
VIAddVersionKey /LANG=${LANG_ARABIC} FileDescription "تثبيت Mix Beauty"
VIAddVersionKey /LANG=${LANG_ARABIC} FileVersion "1.0.0"
VIAddVersionKey /LANG=${LANG_ARABIC} LegalCopyright "Mix Beauty"
Section
  nsExec::Exec 'taskkill /F /IM BeautyMix.exe'
  Pop $0
  Sleep 700
  RMDir /r "$INSTDIR\resources"
  SetOutPath "$INSTDIR"
  File /r "dist/win-unpacked/*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  Delete "$DESKTOP\beauty mix.lnk"
  Delete "$SMPROGRAMS\beauty mix.lnk"
  CreateShortCut "$DESKTOP\Mix Beauty.lnk" "$INSTDIR\BeautyMix.exe"
  CreateShortCut "$SMPROGRAMS\Mix Beauty.lnk" "$INSTDIR\BeautyMix.exe"
  WriteRegStr HKCU "${K}" DisplayName "Mix Beauty"
  WriteRegStr HKCU "${K}" DisplayIcon "$INSTDIR\BeautyMix.exe"
  WriteRegStr HKCU "${K}" DisplayVersion "1.0.0"
  WriteRegStr HKCU "${K}" UninstallString '"$INSTDIR\Uninstall.exe"'
  IfSilent 0 +2
  Exec '"$INSTDIR\BeautyMix.exe"'
SectionEnd
Section Uninstall
  nsExec::Exec 'taskkill /F /IM BeautyMix.exe'
  Pop $0
  Delete "$DESKTOP\Mix Beauty.lnk"
  Delete "$SMPROGRAMS\Mix Beauty.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${K}"
SectionEnd
