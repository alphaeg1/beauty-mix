Unicode true
SetCompressor /SOLID lzma
SetCompressorDictSize 64
!include MUI2.nsh
Name "beauty mix"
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
VIAddVersionKey /LANG=${LANG_ARABIC} ProductName "beauty mix"
VIAddVersionKey /LANG=${LANG_ARABIC} FileDescription "تثبيت beauty mix"
VIAddVersionKey /LANG=${LANG_ARABIC} FileVersion "1.0.0"
VIAddVersionKey /LANG=${LANG_ARABIC} LegalCopyright "beauty mix"
Section
  nsExec::Exec 'taskkill /F /IM BeautyMix.exe'
  Pop $0
  Sleep 700
  RMDir /r "$INSTDIR\resources"
  SetOutPath "$INSTDIR"
  File /r "dist/win-unpacked/*"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortCut "$DESKTOP\beauty mix.lnk" "$INSTDIR\BeautyMix.exe"
  CreateShortCut "$SMPROGRAMS\beauty mix.lnk" "$INSTDIR\BeautyMix.exe"
  WriteRegStr HKCU "${K}" DisplayName "beauty mix"
  WriteRegStr HKCU "${K}" DisplayIcon "$INSTDIR\BeautyMix.exe"
  WriteRegStr HKCU "${K}" DisplayVersion "1.0.0"
  WriteRegStr HKCU "${K}" UninstallString '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section Uninstall
  nsExec::Exec 'taskkill /F /IM BeautyMix.exe'
  Pop $0
  Delete "$DESKTOP\beauty mix.lnk"
  Delete "$SMPROGRAMS\beauty mix.lnk"
  RMDir /r "$INSTDIR"
  DeleteRegKey HKCU "${K}"
SectionEnd
